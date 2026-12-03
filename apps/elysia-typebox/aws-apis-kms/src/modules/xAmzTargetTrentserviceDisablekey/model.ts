import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceDisablekeyModel = {
  DisableKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.DisableKey'),
  }),
} as const

export type XAmzTargetTrentserviceDisablekeyModel = {
  [k in keyof typeof XAmzTargetTrentserviceDisablekeyModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceDisablekeyModel)[k]
  >
}
