import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeNetworkInterfaceAttributeRouter = t.router({
  getActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(
      type({
        'Attribute?': "'description' | 'groupSet' | 'sourceDestCheck' | 'attachment'",
        'DryRun?': 'boolean',
        NetworkInterfaceId: 'string',
        Action: "'DescribeNetworkInterfaceAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNetworkInterfaceAttribute: t.procedure
    .input(type({ Action: "'DescribeNetworkInterfaceAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
