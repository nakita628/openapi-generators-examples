import { t, type UnwrapSchema } from 'elysia'

export const VehicleseenModel = {
  getVehicleSeen_vehicleSeen_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    vin: t.String({ title: 'Vin' }),
    afterDate: t.Date({ title: 'Afterdate' }),
  }),
} as const

export type VehicleseenModel = {
  [k in keyof typeof VehicleseenModel]: UnwrapSchema<(typeof VehicleseenModel)[k]>
}
