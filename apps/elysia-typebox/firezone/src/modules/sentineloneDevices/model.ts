import { t, type UnwrapSchema } from 'elysia'

export const SentineloneDevicesModel = {
  PortalAPISentinelOneDeviceControllerIndexQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    page_cursor: t.Optional(t.String()),
  }),
  PortalAPISentinelOneDeviceControllerShowParams: t.Object({ sentinelone_agent: t.String() }),
} as const

export type SentineloneDevicesModel = {
  [k in keyof typeof SentineloneDevicesModel]: UnwrapSchema<(typeof SentineloneDevicesModel)[k]>
}
