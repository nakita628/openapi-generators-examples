import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityNameSchema,
  ListModelCardVersionsResponseSchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelCardVersionsRouter = t.router({
  postXAmzTargetSageMakerListModelCardVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model card versions that were created after the time specified.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model card versions that were created before the time specified.',
          ),
        ),
        ModelCardName: type(EntityNameSchema).and(
          type('unknown').describe(
            'List model card versions for the model card with the specified name.',
          ),
        ),
        'ModelCardStatus?': type(ModelCardStatusSchema).and(
          type('unknown').describe(
            'Only list model card versions with the specified approval status.',
          ),
        ),
        'SortBy?': type(ModelCardVersionSortBySchema).and(
          type('unknown').describe(
            'Sort listed model card versions by version. Sorts by version by default.',
          ),
        ),
        'SortOrder?': type(ModelCardSortOrderSchema).and(
          type('unknown').describe('Sort model card versions by ascending or descending order.'),
        ),
      }),
    )
    .output(ListModelCardVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
