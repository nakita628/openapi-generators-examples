import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetCrossListings200ResponseSchema } from '../components'

const t = initTRPC.create()

export const crossListingsRouter = t.router({
  getCrossListings: t.procedure
    .input(
      type({
        symbol: 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetCrossListings200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
