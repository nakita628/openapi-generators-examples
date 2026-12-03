import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const supportHandler = new Hono().get(
  '/support',
  describeRoute({
    deprecated: false,
    operationId: 'GetSupportInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.object({})) } },
        description: '',
      },
    },
    summary: 'Get-Support-Info',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
