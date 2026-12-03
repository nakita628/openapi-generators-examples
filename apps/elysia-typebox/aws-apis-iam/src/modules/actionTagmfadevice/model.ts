import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionTagmfadeviceModel = {
  GET_TagMFADeviceQuery: t.Object({
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    Tags: t.Array(TagSchema, { maxItems: 50 }),
    Action: t.Literal('TagMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_TagMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TagMFADeviceQuery: t.Object({
    Action: t.Literal('TagMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_TagMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTagmfadeviceModel = {
  [k in keyof typeof ActionTagmfadeviceModel]: UnwrapSchema<(typeof ActionTagmfadeviceModel)[k]>
}
