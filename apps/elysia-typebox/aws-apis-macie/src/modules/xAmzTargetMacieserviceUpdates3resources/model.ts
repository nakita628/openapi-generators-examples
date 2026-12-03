import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMacieserviceUpdates3resourcesModel = {
  UpdateS3ResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MacieService.UpdateS3Resources'),
  }),
} as const

export type XAmzTargetMacieserviceUpdates3resourcesModel = {
  [k in keyof typeof XAmzTargetMacieserviceUpdates3resourcesModel]: UnwrapSchema<
    (typeof XAmzTargetMacieserviceUpdates3resourcesModel)[k]
  >
}
