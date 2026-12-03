import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalytics: t.procedure
    .input(
      type({
        'start?': 'string',
        'end?': 'string',
        'label?': 'string',
        'subaccounts?': 'string',
        'group_by?': "'date' | 'label' | 'subaccount' | 'country'",
      }),
    )
    .output(
      type({
        'date?': 'string',
        'direct?': 'number.integer',
        'economy?': 'number.integer',
        'hlr?': 'number.integer',
        'inbound?': 'number.integer',
        'mnp?': 'number.integer',
        'usage_eur?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'voice?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
