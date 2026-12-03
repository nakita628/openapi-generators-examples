import { t, type UnwrapSchema } from 'elysia'

export const ActionUntagmfadeviceModel = {
  GET_UntagMFADeviceQuery: t.Object({
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    TagKeys: t.Array(
      t.String({ pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+', minLength: 1, maxLength: 128 }),
      { maxItems: 50 },
    ),
    Action: t.Literal('UntagMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UntagMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagMFADeviceQuery: t.Object({
    Action: t.Literal('UntagMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UntagMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntagmfadeviceModel = {
  [k in keyof typeof ActionUntagmfadeviceModel]: UnwrapSchema<(typeof ActionUntagmfadeviceModel)[k]>
}
