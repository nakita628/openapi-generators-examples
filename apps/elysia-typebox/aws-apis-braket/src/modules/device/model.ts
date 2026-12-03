import { t, type UnwrapSchema } from 'elysia'

export const DeviceModel = {
  GetDeviceParams: t.Object({ deviceArn: t.String({ minLength: 1, maxLength: 256 }) }),
  GetDeviceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeviceModel = { [k in keyof typeof DeviceModel]: UnwrapSchema<(typeof DeviceModel)[k]> }
