import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListArtifactsResponseSchema,
  SortArtifactsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListArtifactsRouter = t.router({
  postXAmzTargetSageMakerListArtifacts: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SourceUri?': type(SourceUriSchema).and(
          type('unknown').describe(
            'A filter that returns only artifacts with the specified source URI.',
          ),
        ),
        'ArtifactType?': type(String256Schema).and(
          type('unknown').describe('A filter that returns only artifacts of the specified type.'),
        ),
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only artifacts created on or after the specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only artifacts created on or before the specified time.',
          ),
        ),
        'SortBy?': type(SortArtifactsBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
        ),
      }),
    )
    .output(ListArtifactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
