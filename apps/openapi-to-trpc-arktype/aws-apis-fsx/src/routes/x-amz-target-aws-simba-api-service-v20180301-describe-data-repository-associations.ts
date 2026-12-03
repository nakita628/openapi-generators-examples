import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataRepositoryAssociationIdsSchema,
  DescribeDataRepositoryAssociationsResponseSchema,
  FiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsRouter =
  t.router({
    postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociations: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'AssociationIds?': type(DataRepositoryAssociationIdsSchema).and(
            type('unknown').describe(
              'IDs of the data repository associations whose descriptions you want to retrieve (String).',
            ),
          ),
          'Filters?': FiltersSchema,
        }),
      )
      .output(DescribeDataRepositoryAssociationsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
