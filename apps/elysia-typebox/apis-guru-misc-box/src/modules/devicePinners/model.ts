import { t, type UnwrapSchema } from 'elysia'

export const DevicePinnersModel = {
  get_device_pinners_idParams: t.Object({ device_pinner_id: t.String() }),
  delete_device_pinners_idParams: t.Object({ device_pinner_id: t.String() }),
} as const

export type DevicePinnersModel = {
  [k in keyof typeof DevicePinnersModel]: UnwrapSchema<(typeof DevicePinnersModel)[k]>
}
