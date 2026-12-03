import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueGetjobsModel = {
  GetJobsQuery: t.Object({ MaxResults: t.Optional(t.String()), NextToken: t.Optional(t.String()) }),
  GetJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.GetJobs'),
  }),
} as const

export type XAmzTargetAwsglueGetjobsModel = {
  [k in keyof typeof XAmzTargetAwsglueGetjobsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueGetjobsModel)[k]
  >
}
