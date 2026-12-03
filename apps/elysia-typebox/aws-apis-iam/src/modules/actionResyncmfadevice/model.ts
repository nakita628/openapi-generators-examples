import { t, type UnwrapSchema } from 'elysia'

export const ActionResyncmfadeviceModel = {
  GET_ResyncMFADeviceQuery: t.Object({
    UserName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    AuthenticationCode1: t.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
    AuthenticationCode2: t.String({ pattern: '[\\d]+', minLength: 6, maxLength: 6 }),
    Action: t.Literal('ResyncMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ResyncMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResyncMFADeviceQuery: t.Object({
    Action: t.Literal('ResyncMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ResyncMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResyncmfadeviceModel = {
  [k in keyof typeof ActionResyncmfadeviceModel]: UnwrapSchema<
    (typeof ActionResyncmfadeviceModel)[k]
  >
}
