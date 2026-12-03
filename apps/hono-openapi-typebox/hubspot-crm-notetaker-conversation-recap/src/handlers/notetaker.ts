import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConversationRecapResponseSchema, ErrorResponse } from '../components'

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

export const notetakerHandler = new Hono().get(
  '/notetaker/2026-09/conversation/recap/:objectTypeId/:objectId',
  describeRoute({
    tags: ['Basic'],
    summary: 'Retrieve conversation recap data',
    description:
      'Retrieve a recap of a conversation based on the specified object type and object ID. This endpoint provides a variety of insights related to the conversation, including summary, action items, questions asked, call stats, participants, and recording URL.',
    operationId: 'get-/notetaker/2026-09/conversation/recap/{objectTypeId}/{objectId}',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConversationRecapResponseSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [
      { oauth2: ['crm.objects.contacts.highly_sensitive.read.v2'] },
      { oauth2: ['crm.objects.contacts.sensitive.read.v2'] },
      { oauth2: ['crm.schemas.contacts.read'] },
      { oauth2: ['crm.objects.contacts.read'] },
    ],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        objectId: Type.String({ examples: [null] }),
        objectTypeId: Type.String({ examples: [null] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
