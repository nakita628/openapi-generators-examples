import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListNotebookInstanceLifecycleConfigsOutputSchema,
  NotebookInstanceLifecycleConfigNameContainsSchema,
  NotebookInstanceLifecycleConfigSortKeySchema,
  NotebookInstanceLifecycleConfigSortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListNotebookInstanceLifecycleConfigsRouter = t.router({
  postXAmzTargetSageMakerListNotebookInstanceLifecycleConfigs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortBy?': type(NotebookInstanceLifecycleConfigSortKeySchema).and(
          type('unknown').describe(
            'Sorts the list of results. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(NotebookInstanceLifecycleConfigSortOrderSchema).and(
          type('unknown').describe('The sort order for results.'),
        ),
        'NameContains?': type(NotebookInstanceLifecycleConfigNameContainsSchema).and(
          type('unknown').describe(
            'A string in the lifecycle configuration name. This filter returns only lifecycle configurations whose name contains the specified string.',
          ),
        ),
        'CreationTimeBefore?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only lifecycle configurations that were created before the specified time (timestamp).',
          ),
        ),
        'CreationTimeAfter?': type(CreationTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only lifecycle configurations that were created after the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeBefore?': type(LastModifiedTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only lifecycle configurations that were modified before the specified time (timestamp).',
          ),
        ),
        'LastModifiedTimeAfter?': type(LastModifiedTimeSchema).and(
          type('unknown').describe(
            'A filter that returns only lifecycle configurations that were modified after the specified time (timestamp).',
          ),
        ),
      }),
    )
    .output(ListNotebookInstanceLifecycleConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
