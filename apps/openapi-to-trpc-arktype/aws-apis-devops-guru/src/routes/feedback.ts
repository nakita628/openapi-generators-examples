import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeFeedbackResponseSchema,
  InsightFeedbackOptionSchema,
  InsightIdSchema,
  PutFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const feedbackRouter = t.router({
  putFeedback: t.procedure
    .input(
      type({
        'InsightFeedback?': type({
          'Id?': type(InsightIdSchema).and(type('unknown').describe(' The insight feedback ID. ')),
          'Feedback?': type(InsightFeedbackOptionSchema).and(
            type('unknown').describe(' The feedback provided by the customer. '),
          ),
        }).describe(' Information about insight feedback received from a customer. '),
      }),
    )
    .output(PutFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedback: t.procedure
    .input(
      type({
        'InsightId?': type('string')
          .and(/^[\w-]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(' The ID of the insight for which the feedback was provided. '),
      }),
    )
    .output(DescribeFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
