import { t, type UnwrapSchema } from 'elysia'

export const ActionDeactivatemfadeviceModel = {
  GET_DeactivateMFADeviceQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    Action: t.Literal('DeactivateMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeactivateMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeactivateMFADeviceQuery: t.Object({
    Action: t.Literal('DeactivateMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeactivateMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeactivatemfadeviceModel = {
  [k in keyof typeof ActionDeactivatemfadeviceModel]: UnwrapSchema<
    (typeof ActionDeactivatemfadeviceModel)[k]
  >
}
