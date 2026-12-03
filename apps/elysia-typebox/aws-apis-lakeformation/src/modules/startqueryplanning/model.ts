import { t, type UnwrapSchema } from 'elysia'
import {
  CatalogIdStringSchema,
  QueryParameterMapSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  TimestampSchema,
  TransactionIdStringSchema,
} from '../../components/schemas'

export const StartqueryplanningModel = {
  StartQueryPlanningHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartQueryPlanningBody: t.Object({
    QueryPlanningContext: t.Object(
      {
        CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
        DatabaseName: t.Optional(
          t.Intersect([QueryPlanningContextDatabaseNameStringSchema, t.Unknown()]),
        ),
        QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        QueryParameters: t.Optional(t.Intersect([QueryParameterMapSchema, t.Unknown()])),
        TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
      },
      { description: 'A structure containing information about the query plan.' },
    ),
    QueryString: t.String({
      minLength: 1,
      description: 'A PartiQL query statement used as an input to the planner service.',
    }),
  }),
} as const

export type StartqueryplanningModel = {
  [k in keyof typeof StartqueryplanningModel]: UnwrapSchema<(typeof StartqueryplanningModel)[k]>
}
