import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceUpdateexperienceModel = {
  UpdateExperienceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.UpdateExperience'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceUpdateexperienceModel = {
  [k in keyof typeof XAmzTargetAwskendrafrontendserviceUpdateexperienceModel]: UnwrapSchema<
    (typeof XAmzTargetAwskendrafrontendserviceUpdateexperienceModel)[k]
  >
}
