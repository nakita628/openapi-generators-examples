import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CatalogIdStringSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  TimestampSchema,
  QueryParameterMapSchema,
  TransactionIdStringSchema,
} from '../components'

export const startQueryPlanningHandler = new Hono().post(
  '/StartQueryPlanning',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      QueryPlanningContext: v.pipe(
        v.partial(
          v.object({
            CatalogId: v.intersect([
              CatalogIdStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
                ),
              ),
            ]),
            DatabaseName: v.intersect([
              QueryPlanningContextDatabaseNameStringSchema,
              v.pipe(v.any(), v.description('The database containing the table.')),
            ]),
            QueryAsOfTime: v.intersect([
              TimestampSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
                ),
              ),
            ]),
            QueryParameters: v.intersect([
              QueryParameterMapSchema,
              v.pipe(v.any(), v.description('A map consisting of key-value pairs.')),
            ]),
            TransactionId: v.intersect([
              TransactionIdStringSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('A structure containing information about the query plan.'),
      ),
      QueryString: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('A PartiQL query statement used as an input to the planner service.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
