import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListWorkteamsResponseSchema,
  ListWorkteamsSortByOptionsSchema,
  SortOrderSchema,
  WorkteamNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListWorkteamsRouter = t.router({
  postXAmzTargetSageMakerListWorkteams: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortBy?': type(ListWorkteamsSortByOptionsSchema).and(
          type('unknown').describe(
            'The field to sort results by. The default is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for results. The default is <code>Ascending</code>.',
          ),
        ),
        'NameContains?': type(WorkteamNameSchema).and(
          type('unknown').describe(
            "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
          ),
        ),
      }),
    )
    .output(ListWorkteamsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
