import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueListschemaversionsModel = {
  ListSchemaVersionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListSchemaVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.ListSchemaVersions'),
  }),
} as const

export type XAmzTargetAwsglueListschemaversionsModel = {
  [k in keyof typeof XAmzTargetAwsglueListschemaversionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueListschemaversionsModel)[k]
  >
}
