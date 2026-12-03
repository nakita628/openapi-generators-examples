import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignPrivateIpAddressesRouter = t.router({
  getActionUnassignPrivateIpAddresses: t.procedure
    .input(
      type({
        NetworkInterfaceId: 'string',
        'PrivateIpAddress?': type(type(StringSchema).and('unknown')).array(),
        'Ipv4Prefix?': type(type(StringSchema).and('unknown')).array(),
        Action: "'UnassignPrivateIpAddresses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignPrivateIpAddresses: t.procedure
    .input(type({ Action: "'UnassignPrivateIpAddresses'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
