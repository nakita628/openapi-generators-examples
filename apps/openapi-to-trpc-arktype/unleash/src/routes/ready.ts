import { initTRPC, TRPCError } from '@trpc/server'
import { ReadyCheckSchemaSchema } from '../components'

const t = initTRPC.create()

export const readyRouter = t.router({
  getReady: t.procedure.output(ReadyCheckSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
