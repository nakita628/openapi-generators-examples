import { t, type UnwrapSchema } from 'elysia'

export const VehiclesModel = {
  getVehiclesQuery: t.Object({ 'field[]': t.Optional(t.Array(t.Unknown())) }),
  getVehiclesResponse200: t.Array(t.Unknown()),
  getVehiclesVehicleidParams: t.Object({ vehicleId: t.String({ minLength: 1 }) }),
  getVehiclesVehicleidQuery: t.Object({
    'field[]': t.Optional(
      t.Array(
        t.UnionEnum(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getVehiclesVehicleidResponse200: t.Object({
    chargeState: t.Optional(t.Unknown()),
    chargingLocationId: t.String({
      example: '8d90101b-3f2f-462a-bbb4-1ed320d33bbe',
      description: 'Id of the charging location the vehicle is currently positioned at (if any)',
    }),
    id: t.String({ description: 'Vehicle ID' }),
    information: t.Optional(t.Unknown()),
    isReachable: t.Boolean({ description: 'Is the vehicle currently reachable?' }),
    lastSeen: t.Date({ description: 'The last time vehicle was successfully communicated with' }),
    location: t.Optional(t.Unknown()),
    odometer: t.Optional(t.Unknown()),
    smartChargingPolicy: t.Optional(t.Unknown()),
  }),
  getVehicleChargestateResponse200: t.Object({
    batteryCapacity: t.Optional(
      t.Number({
        minimum: 0,
        example: 73.21,
        description:
          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
      }),
    ),
    batteryLevel: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        example: '38',
        description: 'Remaining battery in percent',
      }),
    ),
    chargeLimit: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        example: 80,
        description: 'Charge limit, as a percent of `batteryCapacity`.',
      }),
    ),
    chargeRate: t.Optional(
      t.Number({
        minimum: 0,
        example: 40.1,
        description:
          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
      }),
    ),
    chargeTimeRemaining: t.Optional(
      t.Number({
        example: 319,
        description:
          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
      }),
    ),
    isCharging: t.Optional(
      t.Boolean({ example: false, description: 'Current charging status of the vehicle' }),
    ),
    isChargingReasons: t.Optional(
      t.Array(t.Union([t.Object({ override: t.Literal(true) }), t.Literal('DEFAULT')]), {
        example: ['SMART_CHARGING_DELAY'],
        description:
          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
      }),
    ),
    isPluggedIn: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
      }),
    ),
    range: t.Optional(
      t.Number({ minimum: 0, example: '127.5', description: 'Estimated remaining kilometers' }),
    ),
  }),
  getVehiclesVehicleidInformationResponse200: t.Object(
    {
      brand: t.Optional(t.String({ example: 'Tesla', description: 'Vehicle brand' })),
      id: t.Optional(
        t.String({ example: '8d90101b-3f2f-462a-bbb4-1ed320d33bbe', description: 'Vehicle ID' }),
      ),
      model: t.Optional(t.String({ example: 'Model S P85', description: 'Vehicle model' })),
      year: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2020,
          description: 'Vehicle production year',
        }),
      ),
    },
    { description: 'Descriptive information about the Vehicle' },
  ),
  getVehiclesVehicleidLocationResponse200: t.Object(
    {
      lastUpdated: t.Optional(
        t.Date({
          example: '2020-04-07T17:04:26Z',
          description: 'ISO8601 UTC timestamp of last received location',
        }),
      ),
      latitude: t.Optional(t.Number({ example: 59.911491, description: 'Latitude in degrees' })),
      longitude: t.Optional(t.Number({ example: 10.757933, description: 'Longitude in degrees' })),
    },
    { description: "Vehicle's GPS coordinates with timestamp" },
  ),
  getVehiclesVehicleidOdometerResponse200: t.Object(
    {
      distance: t.Optional(t.Number({ example: 24650, description: 'Odometer in kilometers' })),
      lastUpdated: t.Optional(
        t.Date({
          example: '2020-01-07T16:21:76Z',
          description: 'ISO8601 UTC timestamp of last received odometer update',
        }),
      ),
    },
    { description: "Vehicle's odometer with timestamp" },
  ),
  getVehiclesVehicleidSmartchargingpolicyResponse200: t.Unknown(),
  putVehiclesVehicleidSmartchargingpolicyParams: t.Object({
    vehicleId: t.String({ minLength: 1 }),
  }),
  putVehiclesVehicleidSmartchargingpolicyBody: t.Object({
    deadline: t.Optional(
      t.String({
        pattern: '\\d{2}:\\d{2}',
        example: '08:00',
        description:
          'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
      }),
    ),
    isEnabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
      }),
    ),
  }),
  putVehiclesVehicleidSmartchargingpolicyResponse200: t.Unknown(),
  postVehiclesVehicleidWatchParams: t.Object({ vehicleId: t.String({ minLength: 1 }) }),
  postVehiclesVehicleidWatchBody: t.Object({
    properties: t.Optional(
      t.UnionEnum(
        [
          'BATTERY_LEVEL',
          'RANGE',
          'IS_PLUGGED_IN',
          'IS_CHARGING',
          'IS_CHARGING_REASONS',
          'LOCATION',
        ],
        {
          example: ['LOCATION', 'BATTERY_LEVEL'],
          description: 'Array of vehicle properties to watch',
          default: undefined,
        },
      ),
    ),
  }),
  postVehiclesVehicleidWatchResponse200: t.Unknown(),
} as const

export type VehiclesModel = {
  [k in keyof typeof VehiclesModel]: UnwrapSchema<(typeof VehiclesModel)[k]>
}
