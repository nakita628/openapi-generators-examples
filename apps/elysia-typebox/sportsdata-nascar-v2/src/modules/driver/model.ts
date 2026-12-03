import { t, type UnwrapSchema } from 'elysia'

export const DriverModel = {
  DriverDetailsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    driverid: t.String(),
  }),
} as const

export type DriverModel = { [k in keyof typeof DriverModel]: UnwrapSchema<(typeof DriverModel)[k]> }
