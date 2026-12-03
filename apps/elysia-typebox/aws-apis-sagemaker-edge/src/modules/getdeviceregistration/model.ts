import { t, type UnwrapSchema } from 'elysia'

export const GetdeviceregistrationModel = {
  GetDeviceRegistrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetDeviceRegistrationBody: t.Object({
    DeviceName: t.String({
      pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The unique name of the device you want to get the registration status from.',
    }),
    DeviceFleetName: t.String({
      pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the fleet that the device belongs to.',
    }),
  }),
} as const

export type GetdeviceregistrationModel = {
  [k in keyof typeof GetdeviceregistrationModel]: UnwrapSchema<
    (typeof GetdeviceregistrationModel)[k]
  >
}
