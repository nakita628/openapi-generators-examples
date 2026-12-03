import { initTRPC, TRPCError } from '@trpc/server'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const FileToStringRouter = t.router({
  postFileToString: t.procedure.output(OutputStringSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
