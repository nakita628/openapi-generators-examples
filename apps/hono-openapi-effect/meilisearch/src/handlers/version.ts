import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ResponseErrorSchema, VersionResponseSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(VersionResponseSchema)),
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
            schema: resolver(Schema.toStandardSchemaV1(ResponseErrorSchema)),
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
