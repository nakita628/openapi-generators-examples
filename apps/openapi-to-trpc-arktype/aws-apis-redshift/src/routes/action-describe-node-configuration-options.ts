import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NodeConfigurationOptionsFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNodeConfigurationOptionsRouter = t.router({
  getActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      type({
        ActionType: "'restore-cluster' | 'recommend-node-config' | 'resize-cluster'",
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'OwnerAccount?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Filter?': type(type(NodeConfigurationOptionsFilterSchema).and('unknown')).array(),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': 'number.integer',
        Action: "'DescribeNodeConfigurationOptions'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNodeConfigurationOptions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeNodeConfigurationOptions'",
        Version: "'2012-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
