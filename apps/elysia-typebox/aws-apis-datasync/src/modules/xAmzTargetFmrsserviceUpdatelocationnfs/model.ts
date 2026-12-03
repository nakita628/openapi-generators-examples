import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetFmrsserviceUpdatelocationnfsModel = {
  UpdateLocationNfsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('FmrsService.UpdateLocationNfs'),
  }),
} as const

export type XAmzTargetFmrsserviceUpdatelocationnfsModel = {
  [k in keyof typeof XAmzTargetFmrsserviceUpdatelocationnfsModel]: UnwrapSchema<
    (typeof XAmzTargetFmrsserviceUpdatelocationnfsModel)[k]
  >
}
