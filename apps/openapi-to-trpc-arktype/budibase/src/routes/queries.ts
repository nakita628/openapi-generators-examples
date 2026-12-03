import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExecuteQueryOutputSchema, NameSearchSchema, QuerySearchSchema } from '../components'

const t = initTRPC.create()

export const queriesRouter = t.router({
  postQueriesQueryId: t.procedure
    .input(
      type({
        queryId: 'string',
        'parameters?': type({
          '[string]': type('unknown').describe(
            'Key value properties of any type, depending on the query output schema.',
          ),
        }).describe(
          'This contains the required parameters for the query, this depends on query type, setup and bindings.',
        ),
        'pagination?': type({
          'page?': type('string').describe(
            'The page which has been returned from a previous query.',
          ),
          'limit?': type('number').describe('The number of rows to return per page.'),
        }).describe(
          'For supported query types (currently on REST) pagination can be performed using these properties.',
        ),
      }),
    )
    .output(ExecuteQueryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueriesSearch: t.procedure
    .input(NameSearchSchema)
    .output(QuerySearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
