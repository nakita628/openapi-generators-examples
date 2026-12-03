import { t, type UnwrapSchema } from 'elysia'

export const RemoveClientDeviceModel = {
  removeClientDeviceBody: t.Object({
    device_id: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The ID of the device to remove.\n',
    }),
  }),
} as const

export type RemoveClientDeviceModel = {
  [k in keyof typeof RemoveClientDeviceModel]: UnwrapSchema<(typeof RemoveClientDeviceModel)[k]>
}
