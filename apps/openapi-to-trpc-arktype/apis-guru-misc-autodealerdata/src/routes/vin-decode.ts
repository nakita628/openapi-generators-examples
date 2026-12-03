import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const vinDecodeRouter = t.router({
  getVinDecode: t.procedure
    .input(
      type({ jwt: 'string', vin: 'string', 'passEmpty?': 'boolean', 'includeRecall?': 'boolean' }),
    )
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
