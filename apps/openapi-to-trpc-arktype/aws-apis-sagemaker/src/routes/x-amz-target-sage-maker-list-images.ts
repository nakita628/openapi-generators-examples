import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ImageNameContainsSchema,
  ImageSortBySchema,
  ImageSortOrderSchema,
  ListImagesResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListImagesRouter = t.router({
  postXAmzTargetSageMakerListImages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only images created on or after the specified time.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only images created on or before the specified time.',
          ),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only images modified on or after the specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only images modified on or before the specified time.',
          ),
        ),
        'NameContains?': type(ImageNameContainsSchema).and(
          type('unknown').describe(
            'A filter that returns only images whose name contains the specified string.',
          ),
        ),
        'SortBy?': type(ImageSortBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
          ),
        ),
        'SortOrder?': type(ImageSortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>DESCENDING</code>.'),
        ),
      }),
    )
    .output(ListImagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
