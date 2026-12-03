import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel = {
  DisassociateEntitiesFromExperienceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.DisassociateEntitiesFromExperience'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel = {
  [
    k in keyof typeof XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwskendrafrontendserviceDisassociateentitiesfromexperienceModel)[k]
  >
}
