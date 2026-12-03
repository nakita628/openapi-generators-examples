import { t, type UnwrapSchema } from 'elysia'
import { DeviceOptionsDtoSchema } from '../../components/schemas'

export const DevicesModel = {
  GetDevicesQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  DeleteDeviceQuery: t.Object({ id: t.Optional(t.Array(t.String())) }),
  GetDeviceInfoQuery: t.Object({ id: t.String() }),
  GetDeviceOptionsQuery: t.Object({ id: t.String() }),
  UpdateDeviceOptionsQuery: t.Object({ id: t.String() }),
  UpdateDeviceOptionsBody: DeviceOptionsDtoSchema,
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
