import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const callsAddHandler = new Hono().post(
  '/calls.add',
  describeRoute({
    description: 'Registers a new Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.add',
    },
    operationId: 'calls_add',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['calls:write'] }],
    tags: ['calls'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        created_by: Type.Optional(
          Type.String({
            description:
              'The valid Slack user ID of the user who created this Call. When this method is called with a user token, the `created_by` field is optional and defaults to the authed user of the token. Otherwise, the field is required.',
          }),
        ),
        date_start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        desktop_app_join_url: Type.Optional(
          Type.String({
            description:
              'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          }),
        ),
        external_display_id: Type.Optional(
          Type.String({
            description:
              'An optional, human-readable ID supplied by the 3rd-party Call provider. If supplied, this ID will be displayed in the Call object.',
          }),
        ),
        external_unique_id: Type.String({
          description:
            'An ID supplied by the 3rd-party Call provider. It must be unique across all Calls from that service.',
        }),
        join_url: Type.String({ description: 'The URL required for a client to join the Call.' }),
        title: Type.Optional(Type.String({ description: 'The name of the Call.' })),
        users: Type.Optional(
          Type.String({
            description:
              'The list of users to register as participants in the Call. [Read more on how to specify users here](/apis/calls#users).',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
