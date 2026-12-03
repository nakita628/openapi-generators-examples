import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const describeNotificationRuleRouter = t.router({
  postDescribeNotificationRule: t.procedure
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule.'),
      }),
    )
    .output(DescribeNotificationRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
