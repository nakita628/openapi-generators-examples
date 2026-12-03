import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ShareRecipientsResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  describeRoute({
    description:
      'Resend invitations to one or all recipients attached to specified share. The most recent message that was sent for the share will be re-used for this email.\n\nYou can use [GET /shares/{id}](#operation/getShareById) to view the recipient list and message history for a share. Use [PATCH /shares/{id}](#operation/updateShareById) to add or remove recipients.',
    operationId: 'resendInvitationsForShare',
    responses: {
      '201': {
        content: {
          'application/json': {
            example: {
              data: ['test+3@example.com', 'test+4@example.com', 'test+5@example.com'],
              responseStatus: 201,
            },
            schema: resolver(toStandardSchemaV1(ShareRecipientsResponseSchema)),
          },
        },
        description: 'Successful operation',
      },
    },
    summary: 'Resend invitations to share recipients',
    tags: ['Recipients'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        shareId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({ 'ev-api-key': Type.String(), 'ev-access-token': Type.String() }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        recipientId: Type.Optional(
          Type.Integer({ description: 'ID number of recipient to send a new invitation to.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
