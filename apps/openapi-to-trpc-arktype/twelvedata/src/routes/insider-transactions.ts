import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetInsiderTransactions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const insiderTransactionsRouter = t.router({
  getInsiderTransactions: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'figi?': 'string',
        'isin?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetInsiderTransactions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
