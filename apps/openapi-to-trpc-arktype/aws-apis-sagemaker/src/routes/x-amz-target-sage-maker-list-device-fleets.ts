import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDeviceFleetsRouter = t.router({
  postXAmzTargetSageMakerListDeviceFleets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'Filter fleets where packaging job was created after specified time.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'Filter fleets where the edge packaging job was created before specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe('Select fleets where the job was updated after X'),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe('Select fleets where the job was updated before X'),
        ),
        'NameContains?': type(NameContainsSchema).and(
          type('unknown').describe(
            'Filter for fleets containing this name in their fleet device name.',
          ),
        ),
        'SortBy?': type(ListDeviceFleetsSortBySchema).and(
          type('unknown').describe('The column to sort by.'),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('What direction to sort in.'),
        ),
      }),
    )
    .output(ListDeviceFleetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
