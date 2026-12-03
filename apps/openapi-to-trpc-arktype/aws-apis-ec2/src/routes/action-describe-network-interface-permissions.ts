import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, NetworkInterfacePermissionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfacePermissionsRouter = t.router({
  getActionDescribeNetworkInterfacePermissions: t.procedure
    .input(
      type({
        'NetworkInterfacePermissionId?': type(NetworkInterfacePermissionIdSchema).array(),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 255',
        Action: "'DescribeNetworkInterfacePermissions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfacePermissions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNetworkInterfacePermissions'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
