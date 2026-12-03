import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointConnectionNotificationRouter = t.router({
  getActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        ConnectionNotificationId: 'string',
        'ConnectionNotificationArn?': 'string',
        'ConnectionEvents?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyVpcEndpointConnectionNotification'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(type({ Action: "'ModifyVpcEndpointConnectionNotification'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
