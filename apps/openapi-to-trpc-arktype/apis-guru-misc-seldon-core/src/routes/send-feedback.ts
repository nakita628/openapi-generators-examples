import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeedbackSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const sendFeedbackRouter = t.router({
  getSendFeedback: t.procedure
    .input(type({ json: FeedbackSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendFeedback: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
