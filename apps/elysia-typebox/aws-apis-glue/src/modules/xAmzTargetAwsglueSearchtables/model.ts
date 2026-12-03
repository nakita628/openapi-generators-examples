import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueSearchtablesModel = {
  SearchTablesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchTablesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.SearchTables'),
  }),
} as const

export type XAmzTargetAwsglueSearchtablesModel = {
  [k in keyof typeof XAmzTargetAwsglueSearchtablesModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueSearchtablesModel)[k]
  >
}
