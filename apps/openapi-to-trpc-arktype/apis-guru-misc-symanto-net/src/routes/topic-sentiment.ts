import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PostRequestSchema, TopicSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const topicSentimentRouter = t.router({
  postTopicSentiment: t.procedure
    .input(
      type({ 'domain?': "'Ecom' | 'Employee' | 'Hotel' | 'Restaurant'", body: PostRequestSchema }),
    )
    .output(TopicSentimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
