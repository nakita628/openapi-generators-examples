import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetLogo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const logoRouter = t.router({
  getLogo: t.procedure
    .input(
      type({
        symbol: 'string',
        'exchange?': 'string',
        'mic_code?': 'string',
        'country?': 'string',
      }),
    )
    .output(GetLogo200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
