import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const coreVersionsHandler = new Hono().get(
  '/core_versions',
  describeRoute({
    tags: ['その他'],
    summary: 'Core Versions',
    description: '利用可能なコアのバージョン一覧を取得します。',
    operationId: 'core_versions',
    responses: {
      '200': {
        description: 'Successful Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
