import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel = {
  DeleteAccessControlConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSKendraFrontendService.DeleteAccessControlConfiguration'),
  }),
} as const

export type XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel = {
  [
    k in keyof typeof XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel
  ]: UnwrapSchema<
    (typeof XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel)[k]
  >
}
