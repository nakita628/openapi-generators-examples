import { t, type UnwrapSchema } from 'elysia'

export const IruDevicesModel = {
  PortalAPIIruDeviceControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIIruDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type IruDevicesModel = {
  [k in keyof typeof IruDevicesModel]: UnwrapSchema<(typeof IruDevicesModel)[k]>
}
