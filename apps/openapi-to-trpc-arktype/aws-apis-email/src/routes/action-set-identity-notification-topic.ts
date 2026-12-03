import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIdentityNotificationTopicRouter = t.router({
  getActionSetIdentityNotificationTopic: t.procedure
    .input(
      type({
        Identity: 'string',
        NotificationType: "'Bounce' | 'Complaint' | 'Delivery'",
        'SnsTopic?': 'string',
        Action: "'SetIdentityNotificationTopic'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityNotificationTopic: t.procedure
    .input(type({ Action: "'SetIdentityNotificationTopic'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
