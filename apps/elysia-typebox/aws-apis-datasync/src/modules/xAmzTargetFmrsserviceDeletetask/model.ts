import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetFmrsserviceDeletetaskModel = {
  DeleteTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('FmrsService.DeleteTask'),
  }),
} as const

export type XAmzTargetFmrsserviceDeletetaskModel = {
  [k in keyof typeof XAmzTargetFmrsserviceDeletetaskModel]: UnwrapSchema<
    (typeof XAmzTargetFmrsserviceDeletetaskModel)[k]
  >
}
