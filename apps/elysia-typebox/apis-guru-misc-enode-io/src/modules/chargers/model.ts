import { t, type UnwrapSchema } from 'elysia'

export const ChargersModel = {
  getChargersQuery: t.Object({
    'field[]': t.Optional(
      t.Array(t.UnionEnum(['chargeState', 'location'], { default: undefined })),
    ),
  }),
  getChargersResponse200: t.Array(t.Unknown()),
  getChargerParams: t.Object({ chargerId: t.String({ minLength: 1 }) }),
  getChargerResponse200: t.Object({
    chargeState: t.Optional(
      t.Object({
        chargeRate: t.Optional(
          t.Number({
            minimum: 0,
            example: 40.1,
            description:
              'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
          }),
        ),
        isCharging: t.Optional(
          t.Boolean({ example: false, description: 'Current charging status' }),
        ),
        isPluggedIn: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'Charger ID' })),
    information: t.Optional(
      t.Object(
        {
          brand: t.Optional(t.String({ example: 'Easee', description: 'Charger brand' })),
          id: t.Optional(
            t.String({
              example: '8d90101b-3f2f-462a-bbb4-1ed320d33bbe',
              description: 'Charger ID',
            }),
          ),
          model: t.Optional(t.String({ example: 'Home', description: 'Charger model' })),
          year: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 2020,
              description: 'Charger production year',
            }),
          ),
        },
        { description: 'Descriptive information about the Charger' },
      ),
    ),
    isReachable: t.Optional(t.Boolean({ description: 'Is the charger currently reachable?' })),
    lastSeen: t.Optional(
      t.Date({ description: 'The last time the charger was successfully communicated with' }),
    ),
  }),
  controlChargerChargingParams: t.Object({ chargerId: t.String({ minLength: 1 }) }),
  controlChargerChargingBody: t.Object({
    action: t.UnionEnum(['START', 'STOP'], {
      example: 'START',
      description: 'Charging action to perform',
      default: undefined,
    }),
  }),
} as const

export type ChargersModel = {
  [k in keyof typeof ChargersModel]: UnwrapSchema<(typeof ChargersModel)[k]>
}
