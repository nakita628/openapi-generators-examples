import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityNameSchema,
  ListModelCardsResponseSchema,
  ModelCardSortBySchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelCardsRouter = t.router({
  postXAmzTargetSageMakerListModelCards: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model cards that were created after the time specified.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model cards that were created before the time specified.',
          ),
        ),
        'NameContains?': type(EntityNameSchema).and(
          type('unknown').describe(
            'Only list model cards with names that contain the specified string.',
          ),
        ),
        'ModelCardStatus?': type(ModelCardStatusSchema).and(
          type('unknown').describe('Only list model cards with the specified approval status.'),
        ),
        'SortBy?': type(ModelCardSortBySchema).and(
          type('unknown').describe(
            'Sort model cards by either name or creation time. Sorts by creation time by default.',
          ),
        ),
        'SortOrder?': type(ModelCardSortOrderSchema).and(
          type('unknown').describe('Sort model cards by ascending or descending order.'),
        ),
      }),
    )
    .output(ListModelCardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
