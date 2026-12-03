import { initTRPC, TRPCError } from '@trpc/server'
import { NodeListResponseSchema } from '../components'

const t = initTRPC.create()

export const dbRouter = t.router({
  getDbNodes: t.procedure.output(NodeListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
