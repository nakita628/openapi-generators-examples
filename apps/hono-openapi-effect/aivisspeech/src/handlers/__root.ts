import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['その他'],
    summary: 'Get Portal Page',
    description: 'ポータルページを返します。',
    operationId: 'get_portal_page',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
