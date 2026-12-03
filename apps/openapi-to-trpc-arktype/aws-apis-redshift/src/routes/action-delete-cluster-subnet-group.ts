import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteClusterSubnetGroupRouter = t.router({
  getActionDeleteClusterSubnetGroup: t.procedure
    .input(
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteClusterSubnetGroup'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSubnetGroup: t.procedure
    .input(type({ Action: "'DeleteClusterSubnetGroup'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
