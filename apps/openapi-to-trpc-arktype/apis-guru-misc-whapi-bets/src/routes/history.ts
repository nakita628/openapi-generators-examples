import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BetHistoryResponseSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      type({
        dateFrom: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        dateTo: type('string').and(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
        'fields?': 'string[]',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?': 'number',
        'pageSize?': 'number',
        'sort?': 'string',
        'settled?': 'boolean',
      }),
    )
    .output(BetHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
