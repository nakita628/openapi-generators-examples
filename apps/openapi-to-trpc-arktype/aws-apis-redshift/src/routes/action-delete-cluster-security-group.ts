import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteClusterSecurityGroupRouter = t.router({
  getActionDeleteClusterSecurityGroup: t.procedure
    .input(
      type({
        ClusterSecurityGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteClusterSecurityGroup'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSecurityGroup: t.procedure
    .input(type({ Action: "'DeleteClusterSecurityGroup'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
