import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogNameStringSchema,
  ExpressionStringSchema,
  ListTableMetadataOutputSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListTableMetadataRouter = t.router({
  postXAmzTargetAmazonAthenaListTableMetadata: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        CatalogName: type(CatalogNameStringSchema).and(
          type('unknown').describe(
            'The name of the data catalog for which table metadata should be returned.',
          ),
        ),
        DatabaseName: type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the database for which table metadata should be returned.',
          ),
        ),
        'Expression?': type(ExpressionStringSchema).and(
          type('unknown').describe(
            'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
          ),
        ),
      }),
    )
    .output(ListTableMetadataOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
