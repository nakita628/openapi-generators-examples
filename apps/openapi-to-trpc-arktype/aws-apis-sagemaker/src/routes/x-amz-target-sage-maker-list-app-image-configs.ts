import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  ListAppImageConfigsResponseSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAppImageConfigsRouter = t.router({
  postXAmzTargetSageMakerListAppImageConfigs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'NameContains?': type(AppImageConfigNameSchema).and(
          type('unknown').describe(
            'A filter that returns only AppImageConfigs whose name contains the specified string.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only AppImageConfigs created on or before the specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only AppImageConfigs created on or after the specified time.',
          ),
        ),
        'ModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only AppImageConfigs modified on or before the specified time.',
          ),
        ),
        'ModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only AppImageConfigs modified on or after the specified time.',
          ),
        ),
        'SortBy?': type(AppImageConfigSortKeySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
        ),
      }),
    )
    .output(ListAppImageConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
