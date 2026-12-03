import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    describeRoute({
      operationId: 'getVehicles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:odometer'] },
        { UserAccessToken: ['vehicle:information'] },
        { UserAccessToken: ['vehicle:charge_state'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
      summary: 'List Vehicles',
      tags: ['Vehicles'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId',
    describeRoute({
      operationId: 'getVehiclesVehicleid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  chargeState: v.optional(
                    Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
                  ),
                  chargingLocationId: v.pipe(
                    v.string(),
                    v.description(
                      'Id of the charging location the vehicle is currently positioned at (if any)',
                    ),
                    v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
                  ),
                  id: v.pipe(v.string(), v.description('Vehicle ID')),
                  information: v.optional(
                    Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
                  ),
                  isReachable: v.pipe(
                    v.boolean(),
                    v.description('Is the vehicle currently reachable?'),
                  ),
                  lastSeen: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.description('The last time vehicle was successfully communicated with'),
                  ),
                  location: v.optional(
                    Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
                  ),
                  odometer: v.optional(
                    Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
                  ),
                  smartChargingPolicy: v.optional(
                    Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
                  ),
                }),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:odometer'] },
        { UserAccessToken: ['vehicle:information'] },
        { UserAccessToken: ['vehicle:charge_state'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
      summary: 'Get Vehicle',
      tags: ['Vehicles'],
    }),
    validator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    validator(
      'query',
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'smartChargingPolicy',
                'chargeState',
                'location',
                'information',
                'odometer',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId/charge-state',
    describeRoute({
      operationId: 'getVehicleChargestate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    batteryCapacity: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description(
                        "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
                      ),
                      v.metadata({ examples: [73.21] }),
                    ),
                    batteryLevel: v.pipe(
                      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                      v.description('Remaining battery in percent'),
                      v.metadata({ examples: ['38'] }),
                    ),
                    chargeLimit: v.pipe(
                      v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                      v.description('Charge limit, as a percent of `batteryCapacity`.'),
                      v.metadata({ examples: [80] }),
                    ),
                    chargeRate: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description(
                        'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                      ),
                      v.metadata({ examples: [40.1] }),
                    ),
                    chargeTimeRemaining: v.pipe(
                      v.number(),
                      v.description(
                        'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                      ),
                      v.metadata({ examples: [319] }),
                    ),
                    isCharging: v.pipe(
                      v.boolean(),
                      v.description('Current charging status of the vehicle'),
                      v.metadata({ examples: [false] }),
                    ),
                    isChargingReasons: v.pipe(
                      v.array(
                        v.union([
                          v.custom<{ override: true }>(
                            (input) =>
                              typeof input === 'object' &&
                              input !== null &&
                              !Array.isArray(input) &&
                              Object.keys(input).length === 1 &&
                              Object.hasOwn(input, 'override') &&
                              Reflect.get(input, 'override') === true,
                          ),
                          v.literal('DEFAULT'),
                        ]),
                      ),
                      v.description(
                        'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
                      ),
                      v.metadata({ examples: [['SMART_CHARGING_DELAY']] }),
                    ),
                    isPluggedIn: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    range: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.description('Estimated remaining kilometers'),
                      v.metadata({ examples: ['127.5'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:charge_state'] }],
      summary: 'Get Vehicle Charge State',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/charging',
    describeRoute({
      description:
        'Instruct the vehicle to start or stop charging. \n\n#### Precedence over smart charging\nIf the vehicle is at a charging location where smart charging is activated:\n- a request to `start` charging will override smart charging and charging will stay on until fully charged. \n- a request to `stop` charging will override smart charging and charging will be kept off for the duration of the current smart charging cycle.\n\nThe smart charging settings are not altered by these actions.',
      operationId: 'postVehiclesVehicleidCharging',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['control:vehicle:charging'] }],
      summary: 'Start / Stop Charging',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId/information',
    describeRoute({
      operationId: 'getVehiclesVehicleidInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      brand: v.pipe(
                        v.string(),
                        v.description('Vehicle brand'),
                        v.metadata({ examples: ['Tesla'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Vehicle ID'),
                        v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
                      ),
                      model: v.pipe(
                        v.string(),
                        v.description('Vehicle model'),
                        v.metadata({ examples: ['Model S P85'] }),
                      ),
                      year: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Vehicle production year'),
                        v.metadata({ examples: [2020] }),
                      ),
                    }),
                  ),
                  v.description('Descriptive information about the Vehicle'),
                ),
              ),
            },
          },
          description: 'Descriptive information about the Vehicle',
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:information'] }],
      summary: 'Get Vehicle Information',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId/location',
    describeRoute({
      operationId: 'getVehiclesVehicleidLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      lastUpdated: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('ISO8601 UTC timestamp of last received location'),
                        v.metadata({ examples: ['2020-04-07T17:04:26Z'] }),
                      ),
                      latitude: v.pipe(
                        v.number(),
                        v.description('Latitude in degrees'),
                        v.metadata({ examples: [59.911491] }),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.description('Longitude in degrees'),
                        v.metadata({ examples: [10.757933] }),
                      ),
                    }),
                  ),
                  v.description("Vehicle's GPS coordinates with timestamp"),
                ),
              ),
            },
          },
          description: "Vehicle's GPS coordinates with timestamp",
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:location'] }],
      summary: 'Get Vehicle Location',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId/odometer',
    describeRoute({
      operationId: 'getVehiclesVehicleidOdometer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      distance: v.pipe(
                        v.number(),
                        v.description('Odometer in kilometers'),
                        v.metadata({ examples: [24650] }),
                      ),
                      lastUpdated: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ),
                        v.description('ISO8601 UTC timestamp of last received odometer update'),
                        v.metadata({ examples: ['2020-01-07T16:21:76Z'] }),
                      ),
                    }),
                  ),
                  v.description("Vehicle's odometer with timestamp"),
                ),
              ),
            },
          },
          description: "Vehicle's odometer with timestamp",
        },
      },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['vehicle:odometer'] }],
      summary: 'Get Vehicle Odometer',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vehicles/:vehicleId/smart-charging-policy',
    describeRoute({
      operationId: 'getVehiclesVehicleidSmartchargingpolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1vehicles~1{vehicleId}~1smart-charging-policy/put/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
      summary: 'Get Vehicle Smart Charging Policy',
      tags: ['Vehicles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vehicles/:vehicleId/smart-charging-policy',
    describeRoute({
      description: 'Updates the Smart Charging settings for a vehicle',
      operationId: 'putVehiclesVehicleidSmartchargingpolicy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1vehicles~1{vehicleId}~1smart-charging-policy/put/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:smart_charging_policy'] },
      ],
      summary: 'Update Vehicle Smart Charging Policy',
      tags: ['Vehicles'],
    }),
    validator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    validator(
      'json',
      v.partial(
        v.object({
          deadline: v.pipe(
            v.pipe(v.string(), v.regex(/\d{2}:\d{2}/)),
            v.description(
              'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
            ),
            v.metadata({ examples: ['08:00'] }),
          ),
          isEnabled: v.pipe(
            v.boolean(),
            v.description(
              "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vehicles/:vehicleId/watch',
    describeRoute({
      description:
        "Temporarily triggers high-rate updates of the vehicle's properties, and this state expires automatically. This gives you a way to tell us that user may be interacting with your application and are expecting as-fast-as-possible updates on the status of their vehicle in your UI.\n\nAny data changes resulting from this high-rate updating are reflected everywhere, whether you pull data from the `Vehicles` endpoint, or recieve it via the [Firehose Webhook](#tag/Webhooks)\n\nThe specifics of the expiration times, watch behaviors, and change thresholds are tuned by us to make sure that they work as expected, without causing undue interruption to the vehicle. For many vendors, it is not appropriate to let the high-rate monitoring last indefinitely, as it will keep systems within the car awake that should be allowed to fall into low-power/standby modes.\n",
      operationId: 'postVehiclesVehicleidWatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1vehicles~1{vehicleId}~1watch/post/requestBody/content/application~1json/schema',
              },
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['vehicle:location'] },
        { UserAccessToken: ['vehicle:charge_state'] },
      ],
      summary: 'Start Watching Vehicle',
      tags: ['Vehicles'],
    }),
    validator('param', v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) })),
    validator(
      'json',
      v.partial(
        v.object({
          properties: v.pipe(
            v.picklist([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]),
            v.description('Array of vehicle properties to watch'),
            v.metadata({ examples: [['LOCATION', 'BATTERY_LEVEL']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
