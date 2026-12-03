import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PartitionInstanceTypeSchema, UIntValueSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateScalingParametersRouter = t.router({
  getActionUpdateScalingParameters: t.procedure
    .input(
      type({
        DomainName: type('string')
          .and(/[a-z][a-z0-9\-]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
          .describe(
            'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          ),
        ScalingParameters: type({
          'DesiredInstanceType?': type(PartitionInstanceTypeSchema).and(
            type('unknown').describe(
              'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
            ),
          ),
          'DesiredReplicationCount?': type(UIntValueSchema).and(
            type('unknown').describe(
              'The number of replicas you want to preconfigure for each index partition.',
            ),
          ),
          'DesiredPartitionCount?': type(UIntValueSchema).and(
            type('unknown').describe(
              'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
            ),
          ),
        }).describe(
          'The desired instance type and desired number of replicas of each index partition.',
        ),
        Action: "'UpdateScalingParameters'",
        Version: "'2013-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateScalingParameters: t.procedure
    .input(type({ Action: "'UpdateScalingParameters'", Version: "'2013-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
