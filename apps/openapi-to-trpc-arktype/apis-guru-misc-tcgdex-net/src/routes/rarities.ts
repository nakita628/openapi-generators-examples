import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const raritiesRouter = t.router({
  getRarities: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRaritiesRarity: t.procedure
    .input(type({ rarity: 'string' }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
