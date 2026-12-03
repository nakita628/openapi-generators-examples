import { t, type UnwrapSchema } from 'elysia'

export const DefenderDevicesModel = {
  PortalAPIDefenderDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPIDefenderDeviceControllerShowParams: t.Object({ defender_device: t.String() }),
} as const

export type DefenderDevicesModel = {
  [k in keyof typeof DefenderDevicesModel]: UnwrapSchema<(typeof DefenderDevicesModel)[k]>
}
