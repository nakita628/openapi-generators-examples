import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
        content: { 'application/json': { schema: resolver(v.string()) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
