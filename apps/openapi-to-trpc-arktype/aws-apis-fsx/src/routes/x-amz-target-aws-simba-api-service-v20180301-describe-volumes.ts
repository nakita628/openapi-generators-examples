import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeVolumesResponseSchema, VolumeFiltersSchema, VolumeIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'VolumeIds?': type(VolumeIdsSchema).and(
          type('unknown').describe(
            'The IDs of the volumes whose descriptions you want to retrieve.',
          ),
        ),
        'Filters?': type(VolumeFiltersSchema).and(
          type('unknown').describe(
            'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
          ),
        ),
      }),
    )
    .output(DescribeVolumesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
