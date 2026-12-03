import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListDatabasesRouter = t.router({
  postXAmzTargetAmazonAthenaListDatabases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        CatalogName: type(CatalogNameStringSchema).and(
          type('unknown').describe(
            'The name of the data catalog that contains the databases to return.',
          ),
        ),
      }),
    )
    .output(ListDatabasesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
