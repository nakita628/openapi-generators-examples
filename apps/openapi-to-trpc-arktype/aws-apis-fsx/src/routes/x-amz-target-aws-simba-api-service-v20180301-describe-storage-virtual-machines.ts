import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeStorageVirtualMachinesResponseSchema,
  StorageVirtualMachineFiltersSchema,
  StorageVirtualMachineIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachines: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StorageVirtualMachineIds?': type(StorageVirtualMachineIdsSchema).and(
          type('unknown').describe('Enter the ID of one or more SVMs that you want to view.'),
        ),
        'Filters?': type(StorageVirtualMachineFiltersSchema).and(
          type('unknown').describe('Enter a filter name:value pair to view a select set of SVMs.'),
        ),
      }),
    )
    .output(DescribeStorageVirtualMachinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
