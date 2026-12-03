import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const retreatsRouter = t.router({
  getRetreats: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRetreatsRetreat: t.procedure
    .input(type({ retreat: 'string' }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
