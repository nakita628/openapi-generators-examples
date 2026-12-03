import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterSubnetGroupRouter = t.router({
  getActionModifyClusterSubnetGroup: t.procedure
    .input(
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Description?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyClusterSubnetGroup'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterSubnetGroup: t.procedure
    .input(type({ Action: "'ModifyClusterSubnetGroup'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
