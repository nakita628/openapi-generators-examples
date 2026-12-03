import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          'field[]': Type.Optional(Type.Array(Paths1vehicles1VehicleIdGetParameters1)),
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
                toStandardSchemaV1(
                  Type.Object({
                    chargeState: Type.Optional(
                      Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
                    ),
                    chargingLocationId: Type.String({
                      description:
                        'Id of the charging location the vehicle is currently positioned at (if any)',
                      examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                    }),
                    id: Type.String({ description: 'Vehicle ID' }),
                    information: Type.Optional(
                      Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
                    ),
                    isReachable: Type.Boolean({
                      description: 'Is the vehicle currently reachable?',
                    }),
                    lastSeen: Type.String({
                      format: 'date',
                      description: 'The last time vehicle was successfully communicated with',
                    }),
                    location: Type.Optional(
                      Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
                    ),
                    odometer: Type.Optional(
                      Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
                    ),
                    smartChargingPolicy: Type.Optional(
                      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'field[]': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('smartChargingPolicy'),
                Type.Literal('chargeState'),
                Type.Literal('location'),
                Type.Literal('information'),
                Type.Literal('odometer'),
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
                toStandardSchemaV1(
                  Type.Object({
                    batteryCapacity: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
                        examples: [73.21],
                      }),
                    ),
                    batteryLevel: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        maximum: 100,
                        description: 'Remaining battery in percent',
                        examples: ['38'],
                      }),
                    ),
                    chargeLimit: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        maximum: 100,
                        description: 'Charge limit, as a percent of `batteryCapacity`.',
                        examples: [80],
                      }),
                    ),
                    chargeRate: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description:
                          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                        examples: [40.1],
                      }),
                    ),
                    chargeTimeRemaining: Type.Optional(
                      Type.Number({
                        description:
                          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                        examples: [319],
                      }),
                    ),
                    isCharging: Type.Optional(
                      Type.Boolean({
                        description: 'Current charging status of the vehicle',
                        examples: [false],
                      }),
                    ),
                    isChargingReasons: Type.Optional(
                      Type.Array(Type.Any(), {
                        description:
                          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
                        examples: [['SMART_CHARGING_DELAY']],
                      }),
                    ),
                    isPluggedIn: Type.Optional(
                      Type.Boolean({
                        description:
                          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
                        examples: [true],
                      }),
                    ),
                    range: Type.Optional(
                      Type.Number({
                        minimum: 0,
                        description: 'Estimated remaining kilometers',
                        examples: ['127.5'],
                      }),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      brand: Type.Optional(
                        Type.String({ description: 'Vehicle brand', examples: ['Tesla'] }),
                      ),
                      id: Type.Optional(
                        Type.String({
                          description: 'Vehicle ID',
                          examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                        }),
                      ),
                      model: Type.Optional(
                        Type.String({ description: 'Vehicle model', examples: ['Model S P85'] }),
                      ),
                      year: Type.Optional(
                        Type.Integer({ description: 'Vehicle production year', examples: [2020] }),
                      ),
                    },
                    { description: 'Descriptive information about the Vehicle' },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      lastUpdated: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: 'ISO8601 UTC timestamp of last received location',
                          examples: ['2020-04-07T17:04:26Z'],
                        }),
                      ),
                      latitude: Type.Optional(
                        Type.Number({ description: 'Latitude in degrees', examples: [59.911491] }),
                      ),
                      longitude: Type.Optional(
                        Type.Number({ description: 'Longitude in degrees', examples: [10.757933] }),
                      ),
                    },
                    { description: "Vehicle's GPS coordinates with timestamp" },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      distance: Type.Optional(
                        Type.Number({ description: 'Odometer in kilometers', examples: [24650] }),
                      ),
                      lastUpdated: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: 'ISO8601 UTC timestamp of last received odometer update',
                          examples: ['2020-01-07T16:21:76Z'],
                        }),
                      ),
                    },
                    { description: "Vehicle's odometer with timestamp" },
                  ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deadline: Type.Optional(
            Type.String({
              pattern: '\\d{2}:\\d{2}',
              description:
                'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
              examples: ['08:00'],
            }),
          ),
          isEnabled: Type.Optional(
            Type.Boolean({
              description:
                "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
              examples: [true],
            }),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ vehicleId: Type.String({ minLength: 1 }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          properties: Type.Optional(
            Type.Union(
              [
                Type.Literal('BATTERY_LEVEL'),
                Type.Literal('RANGE'),
                Type.Literal('IS_PLUGGED_IN'),
                Type.Literal('IS_CHARGING'),
                Type.Literal('IS_CHARGING_REASONS'),
                Type.Literal('LOCATION'),
              ],
              {
                description: 'Array of vehicle properties to watch',
                examples: [['LOCATION', 'BATTERY_LEVEL']],
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
