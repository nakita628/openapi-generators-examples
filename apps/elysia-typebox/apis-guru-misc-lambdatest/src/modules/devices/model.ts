import { t, type UnwrapSchema } from 'elysia'

export const DevicesModel = { devicesQuery: t.Object({ os: t.Optional(t.String()) }) } as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
