import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetworkSchema, ResponseErrorSchema } from '../components'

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

export const networkHandler = new Hono()
  .get(
    '/network',
    describeRoute({
      tags: ['Network'],
      summary: 'Get network topology',
      description: 'Get a list of all Meilisearch instances currently known to this instance.',
      operationId: 'get_network',
      responses: {
        '200': {
          description: 'Known nodes are returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NetworkSchema)),
              example: {
                self: 'ms-0',
                remotes: {
                  'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
                  'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
                  'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
                },
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['network.get', 'network.*', '*'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network',
    describeRoute({
      tags: ['Network'],
      summary: 'Configure Network',
      description: 'Add or remove nodes from network.',
      operationId: 'patch_network',
      responses: {
        '200': {
          description: 'New network state is returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NetworkSchema)),
              example: {
                self: 'ms-0',
                remotes: {
                  'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
                  'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
                  'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
                },
              },
            },
          },
        },
        '401': {
          description: 'The authorization header is missing',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseErrorSchema)),
              example: {
                message:
                  'The Authorization header is missing. It must use the bearer authorization method.',
                code: 'missing_authorization_header',
                type: 'auth',
                link: 'https://docs.meilisearch.com/errors#missing_authorization_header',
              },
            },
          },
        },
      },
      security: [{ Bearer: ['network.update', 'network.*', '*'] }],
    }),
    validator('json', toStandardSchemaV1(NetworkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
