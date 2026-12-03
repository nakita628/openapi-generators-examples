import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateRequestSchema } from '../components'

const t = initTRPC.create()

export const generateStreamRouter = t.router({
  postGenerateStream: t.procedure.input(GenerateRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
