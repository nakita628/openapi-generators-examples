import { t, type UnwrapSchema } from 'elysia'
import { DeviceSchema } from '../../components/schemas'

export const DevicesModel = {
  getDevicesQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uniqueId: t.Optional(t.String()),
  }),
  getDevicesResponse200: t.Array(DeviceSchema),
  putDevicesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDevicesByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putDevicesByIdAccumulatorsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
