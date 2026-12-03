import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSetIdentityHeadersInNotificationsEnabledRouter = t.router({
  getActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(
      type({
        Identity: 'string',
        NotificationType: "'Bounce' | 'Complaint' | 'Delivery'",
        Enabled: 'boolean',
        Action: "'SetIdentityHeadersInNotificationsEnabled'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityHeadersInNotificationsEnabled: t.procedure
    .input(type({ Action: "'SetIdentityHeadersInNotificationsEnabled'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
