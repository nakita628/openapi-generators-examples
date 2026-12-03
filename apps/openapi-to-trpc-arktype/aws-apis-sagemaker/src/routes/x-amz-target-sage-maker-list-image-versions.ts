import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ImageNameSchema,
  ImageVersionSortBySchema,
  ImageVersionSortOrderSchema,
  ListImageVersionsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListImageVersionsRouter = t.router({
  postXAmzTargetSageMakerListImageVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only versions created on or after the specified time.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only versions created on or before the specified time.',
          ),
        ),
        ImageName: type(ImageNameSchema).and(
          type('unknown').describe('The name of the image to list the versions of.'),
        ),
        'LastModifiedTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only versions modified on or after the specified time.',
          ),
        ),
        'LastModifiedTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only versions modified on or before the specified time.',
          ),
        ),
        'SortBy?': type(ImageVersionSortBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CREATION_TIME</code>.',
          ),
        ),
        'SortOrder?': type(ImageVersionSortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>DESCENDING</code>.'),
        ),
      }),
    )
    .output(ListImageVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
