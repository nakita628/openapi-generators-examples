import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceleratorIdSchema,
  DescribeAcceleratorsResponseSchema,
  FilterSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorsRouter = t.router({
  postDescribeAccelerators: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'acceleratorIds?': type(type(AcceleratorIdSchema).array())
          .and(type('0 <= unknown[] <= 1000'))
          .describe(' The IDs of the accelerators to describe. '),
        'filters?': type(type(FilterSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
          ),
      }),
    )
    .output(DescribeAcceleratorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
