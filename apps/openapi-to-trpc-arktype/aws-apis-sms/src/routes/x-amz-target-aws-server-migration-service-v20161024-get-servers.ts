import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetServersResponseSchema, VmServerAddressListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetServersRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetServers: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'vmServerAddressList?': type(VmServerAddressListSchema).and(
          type('unknown').describe('The server addresses.'),
        ),
      }),
    )
    .output(GetServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
