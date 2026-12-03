import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  QueryParameterMapSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  StartQueryPlanningResponseSchema,
  TimestampSchema,
  TransactionIdStringSchema,
} from '../components'

const t = initTRPC.create()

export const StartQueryPlanningRouter = t.router({
  postStartQueryPlanning: t.procedure
    .input(
      type({
        QueryPlanningContext: type({
          'CatalogId?': type(CatalogIdStringSchema).and(
            type('unknown').describe(
              'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
          'DatabaseName?': type(QueryPlanningContextDatabaseNameStringSchema).and(
            type('unknown').describe('The database containing the table.'),
          ),
          'QueryAsOfTime?': type(TimestampSchema).and(
            type('unknown').describe(
              'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
            ),
          ),
          'QueryParameters?': type(QueryParameterMapSchema).and(
            type('unknown').describe('A map consisting of key-value pairs.'),
          ),
          'TransactionId?': type(TransactionIdStringSchema).and(
            type('unknown').describe(
              'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
            ),
          ),
        }).describe('A structure containing information about the query plan.'),
        QueryString: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('A PartiQL query statement used as an input to the planner service.'),
      }),
    )
    .output(StartQueryPlanningResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
