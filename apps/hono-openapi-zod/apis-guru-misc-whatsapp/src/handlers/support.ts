import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const supportHandler = new Hono().get(
  '/support',
  describeRoute({
    deprecated: false,
    operationId: 'GetSupportInfo',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({})) } },
        description: '',
      },
    },
    summary: 'Get-Support-Info',
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
