import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DomainIdSchema,
  ListSpacesResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  SpaceSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListSpacesRouter = t.router({
  postXAmzTargetSageMakerListSpaces: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The sort order for the results. The default is <code>Ascending</code>.',
          ),
        ),
        'SortBy?': type(SpaceSortKeySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
          ),
        ),
        'DomainIdEquals?': type(DomainIdSchema).and(
          type('unknown').describe('A parameter to search for the Domain ID.'),
        ),
        'SpaceNameContains?': type(SpaceNameSchema).and(
          type('unknown').describe('A parameter by which to filter the results.'),
        ),
      }),
    )
    .output(ListSpacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
