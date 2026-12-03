import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatevirtualmfadeviceModel = {
  GET_CreateVirtualMFADeviceQuery: t.Object({
    Path: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    VirtualMFADeviceName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1 }),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    Action: t.Literal('CreateVirtualMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_CreateVirtualMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVirtualMFADeviceQuery: t.Object({
    Action: t.Literal('CreateVirtualMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_CreateVirtualMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevirtualmfadeviceModel = {
  [k in keyof typeof ActionCreatevirtualmfadeviceModel]: UnwrapSchema<
    (typeof ActionCreatevirtualmfadeviceModel)[k]
  >
}
