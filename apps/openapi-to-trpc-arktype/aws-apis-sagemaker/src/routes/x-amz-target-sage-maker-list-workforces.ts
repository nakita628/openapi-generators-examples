import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  SortOrderSchema,
  WorkforceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListWorkforcesRouter = t.router({
  postXAmzTargetSageMakerListWorkforces: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortBy?': type(ListWorkforcesSortByOptionsSchema).and(
          type('unknown').describe('Sort workforces using the workforce name or creation date.'),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('Sort workforces in ascending or descending order.'),
        ),
        'NameContains?': type(WorkforceNameSchema).and(
          type('unknown').describe(
            'A filter you can use to search for workforces using part of the workforce name.',
          ),
        ),
      }),
    )
    .output(ListWorkforcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
