import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EndpointSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(type({ 'openapi?': 'boolean' }))
    .output(EndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
