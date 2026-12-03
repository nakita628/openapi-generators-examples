import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CatalogIdStringSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  TimestampSchema,
  QueryParameterMapSchema,
  TransactionIdStringSchema,
} from '../components'

export const startQueryPlanningHandler = new Hono().post(
  '/StartQueryPlanning',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      QueryPlanningContext: Type.Object(
        {
          CatalogId: Type.Optional(
            Type.Intersect([
              CatalogIdStringSchema,
              Type.Any({
                description:
                  'The ID of the Data Catalog where the partition in question resides. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
            ]),
          ),
          DatabaseName: Type.Optional(
            Type.Intersect([
              QueryPlanningContextDatabaseNameStringSchema,
              Type.Any({ description: 'The database containing the table.' }),
            ]),
          ),
          QueryAsOfTime: Type.Optional(
            Type.Intersect([
              TimestampSchema,
              Type.Any({
                description:
                  'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
              }),
            ]),
          ),
          QueryParameters: Type.Optional(
            Type.Intersect([
              QueryParameterMapSchema,
              Type.Any({ description: 'A map consisting of key-value pairs.' }),
            ]),
          ),
          TransactionId: Type.Optional(
            Type.Intersect([
              TransactionIdStringSchema,
              Type.Any({
                description:
                  'The transaction ID at which to read the table contents. If this transaction is not committed, the read will be treated as part of that transaction and will see its writes. If this transaction has aborted, an error will be returned. If not set, defaults to the most recent committed transaction. Cannot be specified along with <code>QueryAsOfTime</code>.',
              }),
            ]),
          ),
        },
        { description: 'A structure containing information about the query plan.' },
      ),
      QueryString: Type.String({
        minLength: 1,
        description: 'A PartiQL query statement used as an input to the planner service.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
