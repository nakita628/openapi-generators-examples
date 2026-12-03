import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSagemakerListlabelingjobsModel = {
  ListLabelingJobsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLabelingJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SageMaker.ListLabelingJobs'),
  }),
} as const

export type XAmzTargetSagemakerListlabelingjobsModel = {
  [k in keyof typeof XAmzTargetSagemakerListlabelingjobsModel]: UnwrapSchema<
    (typeof XAmzTargetSagemakerListlabelingjobsModel)[k]
  >
}
