import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cacheHandler = new Hono().delete(
  '/cache/:source_id',
  describeRoute({
    operationId: 'purge_source',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(v.string()) } },
        description: "The source's cached tiles are gone, or tile cacheing is disabled.",
      },
      '404': { description: 'No such source' },
    },
    tags: ['crate::srv'],
  }),
  validator('param', v.object({ source_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
