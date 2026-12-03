import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    tags: ['その他'],
    summary: 'Version',
    description: 'エンジンのバージョンを取得します。',
    operationId: 'version',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
