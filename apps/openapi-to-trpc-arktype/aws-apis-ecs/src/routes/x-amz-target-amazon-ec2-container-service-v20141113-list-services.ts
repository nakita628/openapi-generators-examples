import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LaunchTypeSchema,
  ListServicesResponseSchema,
  SchedulingStrategySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServices: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'cluster?': type(StringSchema).and(
          type('unknown').describe(
            'The short name or full Amazon Resource Name (ARN) of the cluster to use when filtering the <code>ListServices</code> results. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
        'launchType?': type(LaunchTypeSchema).and(
          type('unknown').describe(
            'The launch type to use when filtering the <code>ListServices</code> results.',
          ),
        ),
        'schedulingStrategy?': type(SchedulingStrategySchema).and(
          type('unknown').describe(
            'The scheduling strategy to use when filtering the <code>ListServices</code> results.',
          ),
        ),
      }),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
