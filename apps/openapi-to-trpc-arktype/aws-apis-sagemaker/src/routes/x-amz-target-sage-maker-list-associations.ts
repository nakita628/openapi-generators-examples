import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationEdgeTypeSchema,
  AssociationEntityArnSchema,
  ListAssociationsResponseSchema,
  SortAssociationsBySchema,
  SortOrderSchema,
  String256Schema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAssociationsRouter = t.router({
  postXAmzTargetSageMakerListAssociations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'SourceArn?': type(AssociationEntityArnSchema).and(
          type('unknown').describe(
            'A filter that returns only associations with the specified source ARN.',
          ),
        ),
        'DestinationArn?': type(AssociationEntityArnSchema).and(
          type('unknown').describe(
            'A filter that returns only associations with the specified destination Amazon Resource Name (ARN).',
          ),
        ),
        'SourceType?': type(String256Schema).and(
          type('unknown').describe(
            'A filter that returns only associations with the specified source type.',
          ),
        ),
        'DestinationType?': type(String256Schema).and(
          type('unknown').describe(
            'A filter that returns only associations with the specified destination type.',
          ),
        ),
        'AssociationType?': type(AssociationEdgeTypeSchema).and(
          type('unknown').describe(
            'A filter that returns only associations of the specified type.',
          ),
        ),
        'CreatedAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only associations created on or after the specified time.',
          ),
        ),
        'CreatedBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'A filter that returns only associations created on or before the specified time.',
          ),
        ),
        'SortBy?': type(SortAssociationsBySchema).and(
          type('unknown').describe(
            'The property used to sort results. The default value is <code>CreationTime</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe('The sort order. The default value is <code>Descending</code>.'),
        ),
      }),
    )
    .output(ListAssociationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
