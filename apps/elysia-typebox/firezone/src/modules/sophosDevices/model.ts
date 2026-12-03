import { t, type UnwrapSchema } from 'elysia'

export const SophosDevicesModel = {
  PortalAPISophosDeviceControllerShowParams: t.Object({ id: t.String() }),
  PortalAPISophosDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
} as const

export type SophosDevicesModel = {
  [k in keyof typeof SophosDevicesModel]: UnwrapSchema<(typeof SophosDevicesModel)[k]>
}
