import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
        content: { 'application/json': { schema: resolver(z.array(z.string())) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
