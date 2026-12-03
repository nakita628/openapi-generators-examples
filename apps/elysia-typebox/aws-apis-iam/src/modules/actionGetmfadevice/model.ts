import { t, type UnwrapSchema } from 'elysia'

export const ActionGetmfadeviceModel = {
  GET_GetMFADeviceQuery: t.Object({
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    UserName: t.Optional(t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 64 })),
    Action: t.Literal('GetMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetMFADeviceQuery: t.Object({
    Action: t.Literal('GetMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmfadeviceModel = {
  [k in keyof typeof ActionGetmfadeviceModel]: UnwrapSchema<(typeof ActionGetmfadeviceModel)[k]>
}
