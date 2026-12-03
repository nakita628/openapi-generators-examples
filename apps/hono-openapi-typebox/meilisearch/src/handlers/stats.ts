import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResponseErrorSchema, StatsSchema } from '../components'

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

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    tags: ['Stats'],
    summary: 'Get stats of all indexes.',
    description: 'Get stats of all indexes.',
    operationId: 'get_stats',
    responses: {
      '200': {
        description: 'The stats of the instance',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(StatsSchema)),
            example: {
              databaseSize: 567,
              usedDatabaseSize: 456,
              lastUpdate: '2019-11-20T09:40:33.711324Z',
              indexes: {
                movies: {
                  numberOfDocuments: 10,
                  rawDocumentDbSize: 100,
                  maxDocumentSize: 16,
                  avgDocumentSize: 10,
                  isIndexing: true,
                  fieldDistribution: { genre: 10, author: 9 },
                },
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
    security: [{ Bearer: ['stats.get', 'stats.*', '*'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
