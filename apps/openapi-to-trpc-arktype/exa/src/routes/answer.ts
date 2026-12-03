import { initTRPC, TRPCError } from '@trpc/server'
import { AnswerRequestSchema, AnswerResponseSchema } from '../components'

const t = initTRPC.create()

export const answerRouter = t.router({
  postAnswer: t.procedure
    .input(AnswerRequestSchema)
    .output(AnswerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
