import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UnsubscribeResultSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeRouter = t.router({
  postUnsubscribe: t.procedure
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule.'),
        TargetAddress: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'))
          .describe('The ARN of the Chatbot topic to unsubscribe from the notification rule.'),
      }),
    )
    .output(UnsubscribeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
