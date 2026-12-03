import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteNotificationRuleResultSchema } from '../components'

const t = initTRPC.create()

export const deleteNotificationRuleRouter = t.router({
  postDeleteNotificationRule: t.procedure
    .input(
      type({
        Arn: type('string')
          .and(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .describe('The Amazon Resource Name (ARN) of the notification rule you want to delete.'),
      }),
    )
    .output(DeleteNotificationRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
