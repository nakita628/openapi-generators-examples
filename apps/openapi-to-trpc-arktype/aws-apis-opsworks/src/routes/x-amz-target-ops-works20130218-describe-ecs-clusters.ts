import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEcsClustersResultSchema, StringSchema, StringsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeEcsClustersRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeEcsClusters: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'EcsClusterArns?': type(StringsSchema).and(
          type('unknown').describe('A list of ARNs, one for each cluster to be described.'),
        ),
        'StackId?': type(StringSchema).and(
          type('unknown').describe(
            'A stack ID. <code>DescribeEcsClusters</code> returns a description of the cluster that is registered with the stack.',
          ),
        ),
      }),
    )
    .output(DescribeEcsClustersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
