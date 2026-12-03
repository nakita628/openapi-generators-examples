import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TrelloIDSchema,
  MemberFieldsSchema,
  MemberSchema,
  TokenFieldsSchema,
  TokenSchema,
  WebhookSchema,
} from '../components'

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

export const tokensHandler = new Hono()
  .get(
    '/tokens/:token',
    describeRoute({
      tags: [],
      summary: 'Get a Token',
      description: 'Retrieve information about a token.',
      operationId: 'get-tokens-token',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([TokenFieldsSchema], { default: 'all' })),
          webhooks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/member',
    describeRoute({
      tags: [],
      summary: "Get Token's Member",
      description: "Retrieve information about a token's owner by token.",
      operationId: 'get-tokens-token-member',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MemberSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Intersect([MemberFieldsSchema], { default: 'all' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks',
    describeRoute({
      tags: [],
      summary: 'Get Webhooks for Token',
      description: 'Retrieve all webhooks created with a Token.',
      operationId: 'get-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(WebhookSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/:token/webhooks',
    describeRoute({
      tags: [],
      summary: 'Create Webhooks for Token',
      description: 'Create a new webhook for a Token.',
      operationId: 'post-tokens-token-webhooks',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          callbackURL: Type.String(),
          idModel: TrelloIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Get a Webhook belonging to a Token',
      description: 'Retrieve a webhook created with a Token.',
      operationId: 'get-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Update a Webhook created by Token',
      description: 'Update a Webhook created by Token',
      operationId: 'tokenstokenwebhooks-1',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          callbackURL: Type.Optional(Type.String()),
          idModel: Type.Optional(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/webhooks/:idWebhook',
    describeRoute({
      tags: [],
      summary: 'Delete a Webhook created by Token',
      description: 'Delete a webhook created with given token.',
      operationId: 'delete-tokens-token-webhooks-idwebhook',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ token: Type.String(), idWebhook: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tokens/:token/',
    describeRoute({
      tags: [],
      summary: 'Delete a Token',
      description: 'Delete a token.',
      operationId: 'delete-token',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
