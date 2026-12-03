import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetDatabasesResponseSchema,
  ResourceShareTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDatabasesRouter = t.router({
  postXAmzTargetAWSGlueGetDatabases: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        'ResourceShareType?': type(ResourceShareTypeSchema).and(
          type('unknown').describe(
            '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(GetDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
