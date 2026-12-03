import { t, type UnwrapSchema } from 'elysia'

export const RegistereddevicesModel = {
  getRegisteredDevicesQuery: t.Object({
    paymentInstrumentId: t.String(),
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postRegisteredDevicesDeviceIdAssociationsParams: t.Object({ deviceId: t.String() }),
  patchRegisteredDevicesDeviceIdAssociationsParams: t.Object({ deviceId: t.String() }),
  deleteRegisteredDevicesIdParams: t.Object({ deviceId: t.String() }),
  deleteRegisteredDevicesIdQuery: t.Object({ paymentInstrumentId: t.String() }),
  patchRegisteredDevicesIdParams: t.Object({ deviceId: t.String() }),
} as const

export type RegistereddevicesModel = {
  [k in keyof typeof RegistereddevicesModel]: UnwrapSchema<(typeof RegistereddevicesModel)[k]>
}
