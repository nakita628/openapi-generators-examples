import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenAIProbeBodySchema } from '../components'

const t = initTRPC.create()

export const genaiRouter = t.router({
  getGenaiModels: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenaiRoles: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGenaiProbe: t.procedure
    .input(GenAIProbeBodySchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
