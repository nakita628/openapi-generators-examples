import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetTableVersionsResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTableVersionsRouter = t.router({
  postXAmzTargetAWSGlueGetTableVersions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        DatabaseName: type(NameStringSchema).and(
          type('unknown').describe(
            'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
          ),
        ),
        TableName: type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the table. For Hive compatibility, this name is entirely lowercase.',
          ),
        ),
      }),
    )
    .output(GetTableVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
