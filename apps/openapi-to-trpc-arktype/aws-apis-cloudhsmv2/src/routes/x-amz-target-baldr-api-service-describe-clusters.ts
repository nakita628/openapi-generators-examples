import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeClustersResponseSchema, FiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceDescribeClustersRouter = t.router({
  postXAmzTargetBaldrApiServiceDescribeClusters: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(FiltersSchema).and(
          type('unknown').describe(
            '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
          ),
        ),
      }),
    )
    .output(DescribeClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
