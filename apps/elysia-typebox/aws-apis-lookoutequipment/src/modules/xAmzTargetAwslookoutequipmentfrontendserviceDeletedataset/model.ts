import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel = {
  DeleteDatasetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSLookoutEquipmentFrontendService.DeleteDataset'),
  }),
} as const

export type XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel = {
  [k in keyof typeof XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel]: UnwrapSchema<
    (typeof XAmzTargetAwslookoutequipmentfrontendserviceDeletedatasetModel)[k]
  >
}
