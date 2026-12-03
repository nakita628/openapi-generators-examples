import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RouteResponseSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  postMatch: t.procedure
    .input(type({ 'gps_accuracy?': 'number.integer', 'vehicle?': 'string' }))
    .output(RouteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
