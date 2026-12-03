import { t, type UnwrapSchema } from 'elysia'

export const ScadevicesModel = {
  deleteScaDevicesDeviceIdParams: t.Object({
    deviceId: t.String({ minLength: 30, maxLength: 30 }),
  }),
  patchScaDevicesDeviceIdParams: t.Object({ deviceId: t.String({ minLength: 30, maxLength: 30 }) }),
  postScaDevicesDeviceIdScaAssociationsParams: t.Object({
    deviceId: t.String({ minLength: 30, maxLength: 30 }),
  }),
} as const

export type ScadevicesModel = {
  [k in keyof typeof ScadevicesModel]: UnwrapSchema<(typeof ScadevicesModel)[k]>
}
