import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel = {
  CreateLabelGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSLookoutEquipmentFrontendService.CreateLabelGroup'),
  }),
} as const

export type XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel = {
  [
    k in keyof typeof XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel
  ]: UnwrapSchema<(typeof XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel)[k]>
}
