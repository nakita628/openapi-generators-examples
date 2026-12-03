import { initTRPC, TRPCError } from '@trpc/server'
import { ClassifyInputSchema, ClassifyResultSchema } from '../components'

const t = initTRPC.create()

export const classifyRouter = t.router({
  postClassify: t.procedure
    .input(ClassifyInputSchema)
    .output(ClassifyResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
