import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const accountsHandler = new Hono().get(
  '/accounts',
  describeRoute({
    operationId: 'get_lob_credits_balance',
    summary: 'Get Lob Credits Balance',
    description: "Returns the account's current balance of Lob Credits.",
    tags: ['Accounts', 'Lob Credits'],
    responses: {
      '200': {
        description: 'Returns a lob_credits_balance object.',
        content: { $ref: '#/components/mediaTypes/lob_credits_balance' },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
