import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetUserDefinedFunctionsResponseSchema,
  NameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetUserDefinedFunctionsRouter = t.router({
  postXAmzTargetAWSGlueGetUserDefinedFunctions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CatalogId?': type(CatalogIdStringSchema).and(
          type('unknown').describe(
            'The ID of the Data Catalog where the functions to be retrieved are located. If none is provided, the Amazon Web Services account ID is used by default.',
          ),
        ),
        'DatabaseName?': type(NameStringSchema).and(
          type('unknown').describe(
            'The name of the catalog database where the functions are located. If none is provided, functions from all the databases across the catalog will be returned.',
          ),
        ),
        Pattern: type(NameStringSchema).and(
          type('unknown').describe(
            'An optional function-name pattern string that filters the function definitions returned.',
          ),
        ),
      }),
    )
    .output(GetUserDefinedFunctionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
