import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDirectHolders200ResponseSchema } from '../components'

const t = initTRPC.create()

export const directHoldersRouter = t.router({
  getDirectHolders: t.procedure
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
    .output(GetDirectHolders200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
