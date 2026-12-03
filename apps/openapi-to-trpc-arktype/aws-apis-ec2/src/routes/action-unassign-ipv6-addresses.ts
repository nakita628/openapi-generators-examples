import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionUnassignIpv6AddressesRouter = t.router({
  getActionUnassignIpv6Addresses: t.procedure
    .input(
      type({
        'Ipv6Addresses?': type(type(StringSchema).and('unknown')).array(),
        'Ipv6Prefix?': type(type(StringSchema).and('unknown')).array(),
        NetworkInterfaceId: 'string',
        Action: "'UnassignIpv6Addresses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUnassignIpv6Addresses: t.procedure
    .input(type({ Action: "'UnassignIpv6Addresses'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
