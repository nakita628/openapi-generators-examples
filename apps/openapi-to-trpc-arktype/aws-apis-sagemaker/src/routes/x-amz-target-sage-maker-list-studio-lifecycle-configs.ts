import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListStudioLifecycleConfigsResponseSchema,
  SortOrderSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigNameSchema,
  StudioLifecycleConfigSortKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListStudioLifecycleConfigsRouter = t.router({
  postXAmzTargetSageMakerListStudioLifecycleConfigs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'NameContains?': type(StudioLifecycleConfigNameSchema).and(
          type('unknown').describe(
            'A string in the Lifecycle Configuration name. This filter returns only Lifecycle Configurations whose name contains the specified string.',
          ),
        ),
        'AppTypeEquals?': type(StudioLifecycleConfigAppTypeSchema).and(
          type('unknown').describe(
            'A parameter to search for the App Type to which the Lifecycle Configuration is attached.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Lifecycle Configurations created on or before the specified time.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Lifecycle Configurations created on or after the specified time.',
          ),
        ),
        'ModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Lifecycle Configurations modified before the specified time.',
          ),
        ),
        'ModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only Lifecycle Configurations modified after the specified time.',
          ),
        ),
        'SortBy?': type(StudioLifecycleConfigSortKeySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is CreationTime.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is Descending.'),
        ),
      }),
    )
    .output(ListStudioLifecycleConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
