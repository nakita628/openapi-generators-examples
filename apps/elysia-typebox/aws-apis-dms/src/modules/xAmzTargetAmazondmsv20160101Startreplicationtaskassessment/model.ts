import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel = {
  StartReplicationTaskAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDMSv20160101.StartReplicationTaskAssessment'),
  }),
} as const

export type XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel = {
  [k in keyof typeof XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondmsv20160101StartreplicationtaskassessmentModel)[k]
  >
}
