import { initTRPC, TRPCError } from '@trpc/server'
import { ImplementationResponseSchema } from '../components'

const t = initTRPC.create()

export const implementationRouter = t.router({
  getImplementation: t.procedure.output(ImplementationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
