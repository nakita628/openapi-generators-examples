import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAssignPrivateIpAddressesRouter = t.router({
  getActionAssignPrivateIpAddresses: t.procedure
    .input(
      type({
        'AllowReassignment?': 'boolean',
        NetworkInterfaceId: 'string',
        'PrivateIpAddress?': type(type(StringSchema).and('unknown')).array(),
        'SecondaryPrivateIpAddressCount?': 'number.integer',
        'Ipv4Prefix?': type(type(StringSchema).and('unknown')).array(),
        'Ipv4PrefixCount?': 'number.integer',
        Action: "'AssignPrivateIpAddresses'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssignPrivateIpAddresses: t.procedure
    .input(type({ Action: "'AssignPrivateIpAddresses'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
