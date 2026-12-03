import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTimestream20181101ListtablesModel = {
  ListTablesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListTablesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Timestream_20181101.ListTables'),
  }),
} as const

export type XAmzTargetTimestream20181101ListtablesModel = {
  [k in keyof typeof XAmzTargetTimestream20181101ListtablesModel]: UnwrapSchema<
    (typeof XAmzTargetTimestream20181101ListtablesModel)[k]
  >
}
