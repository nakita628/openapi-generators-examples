import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ResponseErrorSchema, VersionResponseSchema } from '../components'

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

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    tags: ['Version'],
    summary: 'Get version',
    description: 'Current version of Meilisearch.',
    operationId: 'get_version',
    responses: {
      '200': {
        description: 'Instance is healthy',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VersionResponseSchema)),
            example: {
              commitSha: 'b46889b5f0f2f8b91438a08a358ba8f05fc09fc1',
              commitDate: '2021-07-08',
              pkgVersion: '0.23.0',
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
    security: [{ Bearer: ['version', '*'] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
