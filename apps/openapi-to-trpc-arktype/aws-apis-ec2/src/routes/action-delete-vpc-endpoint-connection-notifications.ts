import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectionNotificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointConnectionNotificationsRouter = t.router({
  getActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ConnectionNotificationId: type(type(ConnectionNotificationIdSchema).and('unknown')).array(),
        Action: "'DeleteVpcEndpointConnectionNotifications'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(type({ Action: "'DeleteVpcEndpointConnectionNotifications'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
