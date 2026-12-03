import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceCreatekeyModel = {
  CreateKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.CreateKey'),
  }),
} as const

export type XAmzTargetTrentserviceCreatekeyModel = {
  [k in keyof typeof XAmzTargetTrentserviceCreatekeyModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceCreatekeyModel)[k]
  >
}
