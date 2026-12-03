import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevirtualmfadeviceModel = {
  GET_DeleteVirtualMFADeviceQuery: t.Object({
    SerialNumber: t.String({ pattern: '[\\w+=/:,.@-]+', minLength: 9, maxLength: 256 }),
    Action: t.Literal('DeleteVirtualMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_DeleteVirtualMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVirtualMFADeviceQuery: t.Object({
    Action: t.Literal('DeleteVirtualMFADevice'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_DeleteVirtualMFADeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevirtualmfadeviceModel = {
  [k in keyof typeof ActionDeletevirtualmfadeviceModel]: UnwrapSchema<
    (typeof ActionDeletevirtualmfadeviceModel)[k]
  >
}
