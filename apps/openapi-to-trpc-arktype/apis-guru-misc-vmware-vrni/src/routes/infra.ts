import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NodeListResultSchema, NodeSchema } from '../components'

const t = initTRPC.create()

export const infraRouter = t.router({
  getInfraNodes: t.procedure.output(NodeListResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfraNodesId: t.procedure
    .input(type({ id: 'string' }))
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
