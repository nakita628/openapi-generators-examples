import { t, type UnwrapSchema } from 'elysia'

export const ChargingLocationsModel = {
  getCharginglocationsResponse200: t.Array(t.Unknown()),
  postCharginglocationsBody: t.Object({
    id: t.Readonly(
      t.String({
        format: 'uuid',
        example: '8d90101b-3f2f-462a-bbb4-1ed320d33bbe',
        description: 'Charging Location ID',
        readOnly: true,
      }),
    ),
    latitude: t.Optional(t.Number({ example: 59.911491, description: 'Latitude in degrees' })),
    longitude: t.Optional(t.Number({ example: 10.757933, description: 'Longitude in degrees' })),
    name: t.Optional(
      t.String({ example: 'Home', description: 'User-supplied name for the Charging Location' }),
    ),
  }),
  postCharginglocationsResponse201: t.Unknown(),
  getCharginglocationsCharginglocationidParams: t.Object({ chargingLocationId: t.String() }),
  getCharginglocationsCharginglocationidResponse200: t.Unknown(),
  putCharginglocationsCharginglocationidParams: t.Object({ chargingLocationId: t.String() }),
  putCharginglocationsCharginglocationidBody: t.Unknown(),
  putCharginglocationsCharginglocationidResponse200: t.Unknown(),
  deleteCharginglocationsCharginglocationidParams: t.Object({ chargingLocationId: t.String() }),
} as const

export type ChargingLocationsModel = {
  [k in keyof typeof ChargingLocationsModel]: UnwrapSchema<(typeof ChargingLocationsModel)[k]>
}
