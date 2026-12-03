import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetStoragegateway20130630NotifywhenuploadedModel = {
  NotifyWhenUploadedHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('StorageGateway_20130630.NotifyWhenUploaded'),
  }),
} as const

export type XAmzTargetStoragegateway20130630NotifywhenuploadedModel = {
  [k in keyof typeof XAmzTargetStoragegateway20130630NotifywhenuploadedModel]: UnwrapSchema<
    (typeof XAmzTargetStoragegateway20130630NotifywhenuploadedModel)[k]
  >
}
