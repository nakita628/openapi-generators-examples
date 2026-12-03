import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetPartitionIndexesResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPartitionIndexesRouter = t.router({
  postXAmzTargetAWSGlueGetPartitionIndexes: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe('The catalog ID where the table resides.'),
        ),
        DatabaseName: type(NameStringSchema).and(
          type('unknown').describe(
            'Specifies the name of a database from which you want to retrieve partition indexes.',
          ),
        ),
        TableName: type(NameStringSchema).and(
          type('unknown').describe(
            'Specifies the name of a table for which you want to retrieve the partition indexes.',
          ),
        ),
      }),
    )
    .output(GetPartitionIndexesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
