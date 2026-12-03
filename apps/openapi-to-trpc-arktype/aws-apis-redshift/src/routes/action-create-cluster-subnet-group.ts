import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSubnetGroupRouter = t.router({
  getActionCreateClusterSubnetGroup: t.procedure
    .input(
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateClusterSubnetGroup'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSubnetGroup: t.procedure
    .input(type({ Action: "'CreateClusterSubnetGroup'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
