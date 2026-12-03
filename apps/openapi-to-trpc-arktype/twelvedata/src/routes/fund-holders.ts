import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetFundHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const fundHoldersRouter = t.router({
  getFundHolders: t.procedure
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
    .output(GetFundHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
