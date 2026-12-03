import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueGetjobrunsModel = {
  GetJobRunsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetJobRunsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.GetJobRuns'),
  }),
} as const

export type XAmzTargetAwsglueGetjobrunsModel = {
  [k in keyof typeof XAmzTargetAwsglueGetjobrunsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueGetjobrunsModel)[k]
  >
}
