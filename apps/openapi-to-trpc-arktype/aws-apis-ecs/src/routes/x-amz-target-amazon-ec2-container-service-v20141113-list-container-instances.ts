import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ContainerInstanceStatusSchema,
  ListContainerInstancesResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstances: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'cluster?': type(StringSchema).and(
          type('unknown').describe(
            'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
          ),
        ),
        'filter?': type(StringSchema).and(
          type('unknown').describe(
            'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
          ),
        ),
        'status?': type(ContainerInstanceStatusSchema).and(
          type('unknown').describe(
            "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
          ),
        ),
      }),
    )
    .output(ListContainerInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
