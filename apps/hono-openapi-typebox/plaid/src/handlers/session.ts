import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SessionTokenCreateRequestSchema,
  SessionTokenCreateResponseSchema,
  PlaidErrorSchema,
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

export const sessionHandler = new Hono().post(
  '/session/token/create',
  describeRoute({
    tags: ['plaid'],
    summary: 'Create a Link token for Layer',
    externalDocs: { url: '/api/products/layer/#sessiontokencreate' },
    operationId: 'sessionTokenCreate',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SessionTokenCreateResponseSchema)),
            examples: {
              'example-1': {
                value: {
                  link: {
                    link_token: 'link-sandbox-af1a0311-da53-4636-b754-dd15cc058176',
                    expiration: '2020-03-27T12:56:34Z',
                  },
                  request_id: 'XQVgFigpGHXkb0b',
                },
              },
            },
          },
        },
      },
      default: {
        description: 'Error response',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
    description:
      '`/session/token/create` is used to create a Link token for Layer. The returned Link token is used as a parameter when initializing the Link SDK. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).',
  }),
  validator('json', toStandardSchemaV1(SessionTokenCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
