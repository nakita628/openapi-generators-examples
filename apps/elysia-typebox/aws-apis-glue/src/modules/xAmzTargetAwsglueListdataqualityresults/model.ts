import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueListdataqualityresultsModel = {
  ListDataQualityResultsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDataQualityResultsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.ListDataQualityResults'),
  }),
} as const

export type XAmzTargetAwsglueListdataqualityresultsModel = {
  [k in keyof typeof XAmzTargetAwsglueListdataqualityresultsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueListdataqualityresultsModel)[k]
  >
}
