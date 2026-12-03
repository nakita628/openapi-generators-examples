import { t, type UnwrapSchema } from 'elysia'

export const IntuneDevicesModel = {
  PortalAPIIntuneDeviceControllerShowParams: t.Object({ id: t.String() }),
  PortalAPIIntuneDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type IntuneDevicesModel = {
  [k in keyof typeof IntuneDevicesModel]: UnwrapSchema<(typeof IntuneDevicesModel)[k]>
}
