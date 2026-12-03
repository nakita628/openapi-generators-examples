import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointConnectionNotificationRouter = t.router({
  getActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ServiceId?': 'string',
        'VpcEndpointId?': 'string',
        ConnectionNotificationArn: 'string',
        ConnectionEvents: type(type(StringSchema).and('unknown')).array(),
        'ClientToken?': 'string',
        Action: "'CreateVpcEndpointConnectionNotification'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(type({ Action: "'CreateVpcEndpointConnectionNotification'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
