import { t, type UnwrapSchema } from 'elysia'

export const SantaDevicesModel = {
  PortalAPISantaDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPISantaDeviceControllerShowParams: t.Object({ id: t.String() }),
} as const

export type SantaDevicesModel = {
  [k in keyof typeof SantaDevicesModel]: UnwrapSchema<(typeof SantaDevicesModel)[k]>
}
