import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CatalogIdStringSchema,
  GetConnectionsFilterSchema,
  GetConnectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetConnectionsRouter = t.router({
  postXAmzTargetAWSGlueGetConnections: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        'Filter?': type(GetConnectionsFilterSchema).and(
          type('unknown').describe('A filter that controls which connections are returned.'),
        ),
        'HidePassword?': type(BooleanSchema).and(
          type('unknown').describe(
            'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
          ),
        ),
      }),
    )
    .output(GetConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
