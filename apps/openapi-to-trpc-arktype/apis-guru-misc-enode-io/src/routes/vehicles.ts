import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const vehiclesRouter = t.router({
  getVehicles: t.procedure
    .input(type({ 'field[]?': type(Paths1vehicles1VehicleIdGetParameters1).array() }))
    .output(type(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleId: t.procedure
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'field[]?': type(
          "'smartChargingPolicy' | 'chargeState' | 'location' | 'information' | 'odometer'",
        ).array(),
      }),
    )
    .output(
      type({
        'chargeState?':
          Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
        chargingLocationId: type('string').describe(
          'Id of the charging location the vehicle is currently positioned at (if any)',
        ),
        id: type('string').describe('Vehicle ID'),
        'information?':
          Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
        isReachable: type('boolean').describe('Is the vehicle currently reachable?'),
        lastSeen: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The last time vehicle was successfully communicated with'),
        'location?': Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
        'odometer?': Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
        'smartChargingPolicy?':
          Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdChargeState: t.procedure
    .output(
      type({
        'batteryCapacity?': type('number >= 0').describe(
          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
        ),
        'batteryLevel?': type('number >= 0 & number <= 100').describe(
          'Remaining battery in percent',
        ),
        'chargeLimit?': type('number >= 0 & number <= 100').describe(
          'Charge limit, as a percent of `batteryCapacity`.',
        ),
        'chargeRate?': type('number >= 0').describe(
          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        'chargeTimeRemaining?': type('number').describe(
          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        'isCharging?': type('boolean').describe('Current charging status of the vehicle'),
        'isChargingReasons?': type('unknown[]').describe(
          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
        ),
        'isPluggedIn?': type('boolean').describe(
          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
        ),
        'range?': type('number >= 0').describe('Estimated remaining kilometers'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdCharging: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVehiclesVehicleIdInformation: t.procedure
    .output(
      type({
        'brand?': type('string').describe('Vehicle brand'),
        'id?': type('string').describe('Vehicle ID'),
        'model?': type('string').describe('Vehicle model'),
        'year?': type('number.integer').describe('Vehicle production year'),
      }).describe('Descriptive information about the Vehicle'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdLocation: t.procedure
    .output(
      type({
        'lastUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('ISO8601 UTC timestamp of last received location'),
        'latitude?': type('number').describe('Latitude in degrees'),
        'longitude?': type('number').describe('Longitude in degrees'),
      }).describe("Vehicle's GPS coordinates with timestamp"),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdOdometer: t.procedure
    .output(
      type({
        'distance?': type('number').describe('Odometer in kilometers'),
        'lastUpdated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('ISO8601 UTC timestamp of last received odometer update'),
      }).describe("Vehicle's odometer with timestamp"),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .output(Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVehiclesVehicleIdSmartChargingPolicy: t.procedure
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deadline?': type('string')
          .and(/\d{2}:\d{2}/)
          .describe(
            'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
          ),
        'isEnabled?': type('boolean').describe(
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
        ),
      }),
    )
    .output(Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVehiclesVehicleIdWatch: t.procedure
    .input(
      type({
        vehicleId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'properties?': type(
          "'BATTERY_LEVEL' | 'RANGE' | 'IS_PLUGGED_IN' | 'IS_CHARGING' | 'IS_CHARGING_REASONS' | 'LOCATION'",
        ).describe('Array of vehicle properties to watch'),
      }),
    )
    .output(Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
