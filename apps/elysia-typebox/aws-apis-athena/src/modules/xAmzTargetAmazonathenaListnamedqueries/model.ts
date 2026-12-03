import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaListnamedqueriesModel = {
  ListNamedQueriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNamedQueriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.ListNamedQueries'),
  }),
} as const

export type XAmzTargetAmazonathenaListnamedqueriesModel = {
  [k in keyof typeof XAmzTargetAmazonathenaListnamedqueriesModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaListnamedqueriesModel)[k]
  >
}
