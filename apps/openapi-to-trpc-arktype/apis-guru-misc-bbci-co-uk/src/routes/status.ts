import { initTRPC, TRPCError } from '@trpc/server'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure.output(IblSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
