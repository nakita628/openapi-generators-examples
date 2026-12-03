import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaGetqueryresultsModel = {
  GetQueryResultsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetQueryResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.GetQueryResults'),
  }),
} as const

export type XAmzTargetAmazonathenaGetqueryresultsModel = {
  [k in keyof typeof XAmzTargetAmazonathenaGetqueryresultsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaGetqueryresultsModel)[k]
  >
}
