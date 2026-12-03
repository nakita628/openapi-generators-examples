import { initTRPC, TRPCError } from '@trpc/server'
import { ServerLogRequestSchema } from '../components'

const t = initTRPC.create()

export const debugRouter = t.router({
  postDebugLog: t.procedure.input(ServerLogRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
