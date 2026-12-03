import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTrentserviceVerifyModel = {
  VerifyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TrentService.Verify'),
  }),
} as const

export type XAmzTargetTrentserviceVerifyModel = {
  [k in keyof typeof XAmzTargetTrentserviceVerifyModel]: UnwrapSchema<
    (typeof XAmzTargetTrentserviceVerifyModel)[k]
  >
}
