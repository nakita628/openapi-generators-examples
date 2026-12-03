import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    deprecated: false,
    description: 'Check account balance',
    operationId: 'BalanceGet',
    responses: {
      '200': { description: '', headers: {} },
      '500': {
        content: { 'application/json': { schema: {} } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Balance',
  }),
  (c) => { throw new Error('Not implemented') },
)
