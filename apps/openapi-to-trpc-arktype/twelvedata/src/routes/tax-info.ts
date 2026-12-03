import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetTaxInfo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const taxInfoRouter = t.router({
  getTaxInfo: t.procedure
    .input(
      type({
        'symbol?': 'string',
        'isin?': 'string',
        'figi?': 'string',
        'cusip?': 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
      }),
    )
    .output(GetTaxInfo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
