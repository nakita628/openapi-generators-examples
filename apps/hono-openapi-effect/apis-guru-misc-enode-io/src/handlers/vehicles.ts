import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema,
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.suspend(() => Paths1vehicles1VehicleIdGetParameters1)),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    chargeState: Schema.optionalKey(
                      Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
                    ),
                    chargingLocationId: Schema.String.annotate({
                      description:
                        'Id of the charging location the vehicle is currently positioned at (if any)',
                      jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                    }),
                    id: Schema.String.annotate({ description: 'Vehicle ID' }),
                    information: Schema.optionalKey(
                      Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
                    ),
                    isReachable: Schema.Boolean.annotate({
                      description: 'Is the vehicle currently reachable?',
                    }),
                    lastSeen: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ).annotate({
                      description: 'The last time vehicle was successfully communicated with',
                    }),
                    location: Schema.optionalKey(
                      Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
                    ),
                    odometer: Schema.optionalKey(
                      Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
                    ),
                    smartChargingPolicy: Schema.optionalKey(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'smartChargingPolicy',
                    'chargeState',
                    'location',
                    'information',
                    'odometer',
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batteryCapacity: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
                        jsonSchemaExamples: [73.21],
                      }),
                    ),
                    batteryLevel: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({
                        description: 'Remaining battery in percent',
                        jsonSchemaExamples: ['38'],
                      }),
                    ),
                    chargeLimit: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(100),
                      ).annotate({
                        description: 'Charge limit, as a percent of `batteryCapacity`.',
                        jsonSchemaExamples: [80],
                      }),
                    ),
                    chargeRate: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description:
                          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                        jsonSchemaExamples: [40.1],
                      }),
                    ),
                    chargeTimeRemaining: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
                        jsonSchemaExamples: [319],
                      }),
                    ),
                    isCharging: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Current charging status of the vehicle',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    isChargingReasons: Schema.optionalKey(
                      Schema.Array(
                        Schema.declare(
                          (input: unknown): input is { override: true } | 'DEFAULT' =>
                            (typeof input === 'object' &&
                              input !== null &&
                              !Array.isArray(input) &&
                              Object.keys(input).length === 1 &&
                              Object.hasOwn(input, 'override') &&
                              Reflect.get(input, 'override') === true) ||
                            input === 'DEFAULT',
                        ),
                      ).annotate({
                        description:
                          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
                        jsonSchemaExamples: [['SMART_CHARGING_DELAY']],
                      }),
                    ),
                    isPluggedIn: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    range: Schema.optionalKey(
                      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                        description: 'Estimated remaining kilometers',
                        jsonSchemaExamples: ['127.5'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    brand: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Vehicle brand',
                        jsonSchemaExamples: ['Tesla'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Vehicle ID',
                        jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                      }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Vehicle model',
                        jsonSchemaExamples: ['Model S P85'],
                      }),
                    ),
                    year: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Vehicle production year',
                        jsonSchemaExamples: [2020],
                      }),
                    ),
                  }).annotate({ description: 'Descriptive information about the Vehicle' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    lastUpdated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: 'ISO8601 UTC timestamp of last received location',
                        jsonSchemaExamples: ['2020-04-07T17:04:26Z'],
                      }),
                    ),
                    latitude: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Latitude in degrees',
                        jsonSchemaExamples: [59.911491],
                      }),
                    ),
                    longitude: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Longitude in degrees',
                        jsonSchemaExamples: [10.757933],
                      }),
                    ),
                  }).annotate({ description: "Vehicle's GPS coordinates with timestamp" }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    distance: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Odometer in kilometers',
                        jsonSchemaExamples: [24650],
                      }),
                    ),
                    lastUpdated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: 'ISO8601 UTC timestamp of last received odometer update',
                        jsonSchemaExamples: ['2020-01-07T16:21:76Z'],
                      }),
                    ),
                  }).annotate({ description: "Vehicle's odometer with timestamp" }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deadline: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\d{2}:\d{2}/)).annotate({
              description:
                'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
              jsonSchemaExamples: ['08:00'],
            }),
          ),
          isEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
              jsonSchemaExamples: [true],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          properties: Schema.optionalKey(
            Schema.Literals([
              'BATTERY_LEVEL',
              'RANGE',
              'IS_PLUGGED_IN',
              'IS_CHARGING',
              'IS_CHARGING_REASONS',
              'LOCATION',
            ]).annotate({
              description: 'Array of vehicle properties to watch',
              jsonSchemaExamples: [['LOCATION', 'BATTERY_LEVEL']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
