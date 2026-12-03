import { t, type UnwrapSchema } from 'elysia'

export const VehiclehistoryModel = {
  getHistory2_vehicleHistory_getQuery: t.Object({
    jwt: t.String({ title: 'Jwt' }),
    vin: t.String({ title: 'Vin' }),
  }),
} as const

export type VehiclehistoryModel = {
  [k in keyof typeof VehiclehistoryModel]: UnwrapSchema<(typeof VehiclehistoryModel)[k]>
}
