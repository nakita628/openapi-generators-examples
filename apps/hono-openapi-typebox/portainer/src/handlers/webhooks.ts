import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PortainerWebhookSchema,
  WebhooksWebhookCreatePayloadSchema,
  WebhooksWebhookUpdatePayloadSchema,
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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PortainerWebhookSchema))),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'List webhooks',
      tags: ['webhooks'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ filters: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerWebhookSchema)) },
          },
        },
        '400': { description: 'Invalid request' },
        '409': { description: 'A webhook for this resource already exists' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create a webhook',
      tags: ['webhooks'],
    }),
    validator('json', toStandardSchemaV1(WebhooksWebhookCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:id',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerWebhookSchema)) },
          },
        },
        '400': { description: 'Bad Request' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Update a webhook',
      tags: ['webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    validator('json', toStandardSchemaV1(WebhooksWebhookUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:id',
    describeRoute({
      description:
        'Acts on a passed in token UUID to restart the docker service\n**Access policy**: public',
      responses: {
        '202': { description: 'Webhook executed' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Execute a webhook',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      description: '**Access policy**: authenticated',
      responses: {
        '202': { description: 'Webhook deleted' },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Delete a webhook',
      tags: ['webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
