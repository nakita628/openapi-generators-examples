import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceUpdatekeydescriptionModel = {
  UpdateKeyDescriptionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.UpdateKeyDescription'),
  }),
} as const

export type XAmzTargetTrentserviceUpdatekeydescriptionModel = {
  [k in keyof typeof XAmzTargetTrentserviceUpdatekeydescriptionModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceUpdatekeydescriptionModel)[k]
  >
}
