import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const tracesHandler = new Hono()
  .get(
    '/traces/v2/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { message: Type.Optional(Type.String({ description: 'Health status' })) },
                    { examples: [{ message: 'healthy' }] },
                  ),
                ),
              ),
            },
          },
          description: 'OK\n\nThe service is performing as expected\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service health',
      tags: ['Traces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traces/v2/version',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: {
                description:
                  'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
              },
            },
          },
          description: 'Success\n',
        },
        '500': {
          description: 'Service unavailable\n\nThe service is not performing as expected\n',
        },
      },
      security: [],
      summary: 'Gets service version',
      tags: ['Traces'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/traces/v2/:trackingId',
    describeRoute({
      description:
        'Gets all traces of the device `trackingId` that were recorded within the specified time range. \nThe range is defined with `before` and `after` parameters.\nThe returned traces are sorted in descending order based on their timestamps.\n\nNOTE:\nBy default, the `after` parameter value is 0, and the `before` parameter is set to the current\nsystem time.\nAlways make sure to specify `before` and `after` parameters explicitly, as otherwise it may take \na very long time for the API call to complete.\n\nIf the `trackingId` is substituted with a valid `shipmentId`, the response\ncontains a composition of traces of each shipment segment. \nTraces are only fetched for those segments that are either in `ongoing` or `completed` state.\n\nThe `outliers` parameter can be used to select only traces that have\nbeen marked as outliers (if the parameter value is `true`), or only traces\nthat have not been marked as outliers (if the parameter value is `false`).\nIf the `outliers` parameter is not present, all the traces will be returned.\n\nThe `count` and `pageToken` parameters are used for pagination.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object({
                        count: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 1000,
                            description: 'The number of items in the response.',
                            default: 1000,
                          }),
                        ),
                        pageToken: Type.Optional(
                          Type.String({
                            description:
                              'A token that can be used to retrieve the next page of the response.',
                          }),
                        ),
                      }),
                      Type.Object({}),
                      Type.Object({
                        data: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                payload: Type.Optional(
                                  Type.Object(
                                    {},
                                    {
                                      description:
                                        'A free format JSON object.\nThe maximum size is 1000B.\n',
                                    },
                                  ),
                                ),
                                position: Type.Optional(
                                  Type.Object(
                                    {
                                      accuracy: Type.Number({
                                        minimum: 0,
                                        description:
                                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                      }),
                                      alt: Type.Optional(
                                        Type.Number({
                                          description:
                                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                        }),
                                      ),
                                      altaccuracy: Type.Optional(
                                        Type.Number({
                                          minimum: 0,
                                          description:
                                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
                                      ),
                                      confidence: Type.Optional(
                                        Type.Integer({
                                          minimum: 50,
                                          maximum: 95,
                                          description:
                                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                        }),
                                      ),
                                      floor: Type.Optional(
                                        Type.Object(
                                          {
                                            id: Type.String({ description: 'The building id' }),
                                            level: Type.Number({
                                              minimum: -999,
                                              maximum: 999,
                                              description:
                                                'The floor in the building in integer format',
                                            }),
                                            name: Type.String({ description: 'The building name' }),
                                          },
                                          {
                                            description:
                                              'The building where the measurements were taken',
                                          },
                                        ),
                                      ),
                                      heading: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          maximum: 359,
                                          description:
                                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                        }),
                                      ),
                                      lat: Type.Number({
                                        minimum: -90,
                                        maximum: 90,
                                        description:
                                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                      }),
                                      lng: Type.Number({
                                        minimum: -180,
                                        maximum: 180,
                                        description:
                                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                      }),
                                      satellitecount: Type.Optional(
                                        Type.Integer({
                                          minimum: 1,
                                          maximum: 50,
                                          description:
                                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                        }),
                                      ),
                                      speed: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          description:
                                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                        }),
                                      ),
                                      timestamp: Type.Optional(
                                        Type.Integer({
                                          minimum: 2,
                                          maximum: 4102448400000,
                                          description: 'Timestamp of the position',
                                        }),
                                      ),
                                      type: Type.Optional(
                                        Type.String({
                                          description:
                                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                        }),
                                      ),
                                      wlancount: Type.Optional(
                                        Type.Integer({
                                          minimum: 1,
                                          maximum: 254,
                                          description:
                                            "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                        }),
                                      ),
                                    },
                                    { description: 'The device location' },
                                  ),
                                ),
                                serverTimestamp: Type.Optional(
                                  Type.Integer({
                                    minimum: 2,
                                    maximum: 4102448400000,
                                    description:
                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                                  }),
                                ),
                                system: Type.Optional(
                                  Type.Object(
                                    {
                                      client: Type.Optional(
                                        Type.Object(
                                          {
                                            accelerometerSensorRange: Type.Optional(
                                              Type.Array(
                                                Type.Integer({ minimum: -1000, maximum: 1000 }),
                                                {
                                                  maxItems: 5,
                                                  description:
                                                    'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                                },
                                              ),
                                            ),
                                            diagnosticscode: Type.Optional(
                                              Type.Number({
                                                description: 'Device diagnostics code.',
                                              }),
                                            ),
                                            diskquota: Type.Optional(
                                              Type.Number({
                                                minimum: 0,
                                                description: 'Available disk quota in kilobytes.',
                                              }),
                                            ),
                                            firmware: Type.Optional(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 150,
                                                description: 'Device firmware version information',
                                              }),
                                            ),
                                            hasAccelerometerSensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to measure acceleration.',
                                              }),
                                            ),
                                            hasAttachSensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                              }),
                                            ),
                                            hasHumiditySensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to measure humidity.',
                                              }),
                                            ),
                                            hasNoBattery: Type.Optional(
                                              Type.Boolean({
                                                description: 'False if a device has a battery.',
                                              }),
                                            ),
                                            hasPressureSensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to measure pressure.',
                                              }),
                                            ),
                                            hasTamperSensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to detect if device is disassembled.',
                                              }),
                                            ),
                                            hasTemperatureSensor: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if a device has a sensor to measure temperature.',
                                              }),
                                            ),
                                            homenetwork: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    mcc: Type.Optional(
                                                      Type.Integer({
                                                        minimum: 200,
                                                        maximum: 999,
                                                        description: 'Mobile Country Code',
                                                      }),
                                                    ),
                                                    mnc: Type.Optional(
                                                      Type.Integer({
                                                        minimum: 0,
                                                        maximum: 999,
                                                        description: 'Mobile Network Code',
                                                      }),
                                                    ),
                                                    nid: Type.Optional(
                                                      Type.Integer({
                                                        minimum: 0,
                                                        maximum: 65535,
                                                        description: 'Network Id, NID',
                                                      }),
                                                    ),
                                                    sid: Type.Optional(
                                                      Type.Integer({
                                                        minimum: 1,
                                                        maximum: 32767,
                                                        description: 'System Id, SID',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                                  },
                                                ),
                                                {
                                                  maxItems: 2,
                                                  description:
                                                    'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                                },
                                              ),
                                            ),
                                            manufacturer: Type.Optional(
                                              Type.String({
                                                minLength: 2,
                                                maxLength: 50,
                                                description:
                                                  'Manufacturer of the device (hardware)',
                                              }),
                                            ),
                                            model: Type.Optional(
                                              Type.String({
                                                minLength: 1,
                                                maxLength: 50,
                                                description: 'Model of the device (hardware)',
                                              }),
                                            ),
                                            modules: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    firmwareVersion: Type.Optional(
                                                      Type.String({
                                                        minLength: 3,
                                                        maxLength: 60,
                                                        description: 'Installed firmware version',
                                                      }),
                                                    ),
                                                    manufacturer: Type.Optional(
                                                      Type.String({
                                                        minLength: 2,
                                                        maxLength: 50,
                                                        description: 'Manufacturer name',
                                                      }),
                                                    ),
                                                    model: Type.Optional(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 50,
                                                        description: 'Model or chip name',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'Software information of an updateable chip.',
                                                  },
                                                ),
                                                {
                                                  maxItems: 10,
                                                  description:
                                                    'Software information of all updateable chips.',
                                                },
                                              ),
                                            ),
                                            name: Type.Optional(
                                              Type.String({
                                                minLength: 3,
                                                maxLength: 50,
                                                description:
                                                  'Name of the client software accessing the HERE API',
                                              }),
                                            ),
                                            platform: Type.Optional(
                                              Type.String({
                                                minLength: 3,
                                                maxLength: 50,
                                                description:
                                                  'Software platform information of the device, for example operating system name and version.',
                                              }),
                                            ),
                                            version: Type.Optional(
                                              Type.String({
                                                minLength: 3,
                                                maxLength: 60,
                                                description:
                                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                              }),
                                            ),
                                          },
                                          {
                                            description: 'Information about the client device.\n',
                                            examples: [
                                              {
                                                accelerometerSensorRange: [2],
                                                diagnosticscode: 0,
                                                diskquota: 256,
                                                firmware: 'heroltexx...',
                                                hasAccelerometerSensor: true,
                                                hasAttachSensor: true,
                                                hasHumiditySensor: true,
                                                hasNoBattery: false,
                                                hasPressureSensor: true,
                                                hasTamperSensor: true,
                                                hasTemperatureSensor: true,
                                                homenetwork: [],
                                                manufacturer: 'Samsung',
                                                model: 'SM-G930F',
                                                name: 'HERE Tracker',
                                                platform: 'Android',
                                                version: '1.6.1',
                                              },
                                            ],
                                          },
                                        ),
                                      ),
                                      computed: Type.Optional(
                                        Type.Object(
                                          {
                                            moving: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                              }),
                                            ),
                                            outlier: Type.Optional(
                                              Type.Object(
                                                {
                                                  correctedPosition: Type.Optional(
                                                    Type.Object(
                                                      {
                                                        accuracy: Type.Number({
                                                          minimum: 0,
                                                          description:
                                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                                        }),
                                                        lat: Type.Number({
                                                          minimum: -90,
                                                          maximum: 90,
                                                          description:
                                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                                        }),
                                                        lng: Type.Number({
                                                          minimum: -180,
                                                          maximum: 180,
                                                          description:
                                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                                        }),
                                                        timestamp: Type.Optional(
                                                          Type.Integer({
                                                            minimum: 2,
                                                            maximum: 4102448400000,
                                                            description:
                                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                                          }),
                                                        ),
                                                      },
                                                      {
                                                        description:
                                                          'HERE Tracking estimate of more correct position.',
                                                      },
                                                    ),
                                                  ),
                                                  reason: Type.String({
                                                    description:
                                                      'Reason why position was considered to be an outlier.',
                                                  }),
                                                },
                                                {
                                                  description:
                                                    'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                                },
                                              ),
                                            ),
                                          },
                                          {
                                            description:
                                              'Values computed by HERE Tracking based on other data available.',
                                          },
                                        ),
                                      ),
                                      iccid: Type.Optional(
                                        Type.String({
                                          minLength: 18,
                                          maxLength: 22,
                                          description:
                                            'SIM card integrated circuit card identifier (ICCID)',
                                        }),
                                      ),
                                      imsi: Type.Optional(
                                        Type.String({
                                          pattern: '^[0-9]{1,15}$',
                                          description: "The IMSI of the device's SIM card.\n",
                                          examples: ['123456789012345'],
                                        }),
                                      ),
                                      mode: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('unknown'),
                                            Type.Literal('normal'),
                                            Type.Literal('flight'),
                                            Type.Literal('transport'),
                                            Type.Literal('sleep'),
                                          ],
                                          {
                                            description:
                                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                          },
                                        ),
                                      ),
                                      phoneNumber: Type.Optional(
                                        Type.String({
                                          pattern: '^\\+[1-9]\\d{1,14}$',
                                          description:
                                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                          examples: ['+491234567890'],
                                        }),
                                      ),
                                      reportedSensorData: Type.Optional(
                                        Type.Object(
                                          {
                                            accelerationG: Type.Optional(
                                              Type.Number({
                                                minimum: -100,
                                                maximum: 100,
                                                description: 'A g-force value of acceleration.',
                                              }),
                                            ),
                                            batteryIsCharging: Type.Optional(
                                              Type.Boolean({
                                                description: 'True if device battery is charging.',
                                              }),
                                            ),
                                            batteryLevel: Type.Optional(
                                              Type.Integer({
                                                minimum: 0,
                                                maximum: 100,
                                                description: 'A value of percentage battery level.',
                                              }),
                                            ),
                                            deviceIsAttached: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  'True if device is attached to an object.',
                                              }),
                                            ),
                                            deviceIsStationary: Type.Optional(
                                              Type.Boolean({
                                                description:
                                                  "True if device hasn't detected movement.",
                                              }),
                                            ),
                                            deviceIsTampered: Type.Optional(
                                              Type.Boolean({
                                                description: 'True if device is tampered.',
                                              }),
                                            ),
                                            pressureHpa: Type.Optional(
                                              Type.Number({
                                                minimum: 300,
                                                maximum: 1500,
                                                description: 'A value of pressure in hectopascal.',
                                              }),
                                            ),
                                            relativeHumidity: Type.Optional(
                                              Type.Number({
                                                minimum: 0,
                                                maximum: 100,
                                                description:
                                                  'A value of relative humidity in percent.',
                                              }),
                                            ),
                                            temperatureC: Type.Optional(
                                              Type.Number({
                                                minimum: -70,
                                                maximum: 100,
                                                description: 'A value of temperature in celcius.',
                                              }),
                                            ),
                                            tiltDegree: Type.Optional(
                                              Type.Number({
                                                description: 'A value of tilt in degrees.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'The last known device sensor data reported by the device.\n',
                                          },
                                        ),
                                      ),
                                      stateVersion: Type.Optional(
                                        Type.Integer({
                                          minimum: 0,
                                          description:
                                            'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                                    },
                                  ),
                                ),
                                timestamp: Type.Optional(
                                  Type.Integer({
                                    minimum: 2,
                                    maximum: 4102448400000,
                                    description:
                                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                                  }),
                                ),
                                trackingDisabled: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('position'),
                                      Type.Literal('sensors'),
                                      Type.Literal('bt'),
                                      Type.Literal('country'),
                                      Type.Literal('gsm'),
                                      Type.Literal('wcdma'),
                                      Type.Literal('tdscdma'),
                                      Type.Literal('lte'),
                                      Type.Literal('cdma'),
                                      Type.Literal('wlan'),
                                      Type.Literal('gps'),
                                      Type.Literal('accelerationG'),
                                      Type.Literal('deviceIsAttached'),
                                      Type.Literal('deviceIsStationary'),
                                      Type.Literal('batteryIsCharging'),
                                      Type.Literal('batteryLevel'),
                                      Type.Literal('pressureHpa'),
                                      Type.Literal('relativeHumidity'),
                                      Type.Literal('deviceIsTampered'),
                                      Type.Literal('temperatureC'),
                                      Type.Literal('tiltDegree'),
                                    ]),
                                    {
                                      description:
                                        'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                                    },
                                  ),
                                ),
                              },
                              { description: 'A trace sample reported by the device.' },
                            ),
                          ),
                        ),
                      }),
                    ],
                    {
                      description:
                        'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
                      examples: [
                        {
                          count: 2,
                          data: [
                            {
                              payload: {},
                              position: {
                                accuracy: '25',
                                alt: '86',
                                altaccuracy: '96',
                                lat: '52.4988217',
                                lng: '13.35170005',
                              },
                              serverTimestamp: 1451425709682,
                              system: {
                                client: {
                                  firmware: '10.1.1',
                                  hasAttachSensor: true,
                                  hasHumiditySensor: true,
                                  hasPressureSensor: true,
                                  hasTamperSensor: true,
                                  hasTemperatureSensor: true,
                                  manufacturer: 'CONCOX',
                                  model: 'AT4H',
                                  name: 'MT2503',
                                  platform: 'MT6261',
                                  version: '10.0.16',
                                },
                                reportedSensorData: {
                                  batteryLevel: 100,
                                  deviceIsAttached: true,
                                  deviceIsStationary: true,
                                  deviceIsTampered: false,
                                  pressureHpa: 994.342,
                                  relativeHumidity: 31.39,
                                  temperatureC: 24.48,
                                },
                              },
                              timestamp: 1451425708571,
                            },
                            {
                              payload: {
                                refAppData: {
                                  batteryState: { charging: false, level: 61, temperature: 26.9 },
                                  nwpos: true,
                                },
                              },
                              position: {
                                accuracy: '25',
                                alt: '86',
                                altaccuracy: '96',
                                lat: '52.4988217',
                                lng: '13.35170005',
                              },
                              serverTimestamp: 1451425710434,
                              system: {
                                reportedSensorData: {
                                  batteryLevel: 100,
                                  deviceIsAttached: true,
                                  deviceIsStationary: true,
                                  deviceIsTampered: false,
                                  pressureHpa: 994.416,
                                  relativeHumidity: 31.37,
                                  temperatureC: 24.46,
                                },
                              },
                              timestamp: 1451425708216,
                            },
                          ],
                          pageToken: '1490376144514',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Successful.\n\nThe response body contains an array of traces within the\ngiven time range (`after` <= timestamp <= `before`).\n\nTraces are sorted in descending order based on their timestamps.\n',
        },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Gets traces within a specified time range',
      tags: ['Traces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.Optional(Type.String({ minLength: 8 })),
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          outliers: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          mode: Type.Optional(
            Type.Union(
              [
                Type.Literal('unknown'),
                Type.Literal('normal'),
                Type.Literal('flight'),
                Type.Literal('transport'),
                Type.Literal('sleep'),
              ],
              {
                description:
                  "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
              },
            ),
          ),
          smooth: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageToken: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/traces/v2/:trackingId',
    describeRoute({
      description:
        'Deletes all the device `trackingId` traces.\n\nThis will also trigger deletion of the entire event history of the device.\n',
      responses: {
        '204': { description: 'Successful (no content)' },
        '400': {
          content: {
            'application/json': {
              example: {
                code: 400,
                details: { hereErrorCode: 400306 },
                error: 'Bad request',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message:
                  'The request object is in an incorrect format or has values that are invalid or out of range.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Bad request\n\nThe request object is in an incorrect format or has values that are invalid or out of range.\n\nIf available, further error details are provided in the response body.\n',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                code: 401,
                details: { hereErrorCode: 401306 },
                error: 'Unauthorized',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The provided credentials are not valid.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Unauthorized\n\nThe request did not provide correct authentication details\n',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                code: 403,
                details: { hereErrorCode: 403306 },
                error: 'Forbidden',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The account does not have the correct privileges.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Forbidden\n\nThe account does not have the correct privileges\n',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                code: 404,
                details: { hereErrorCode: 404306 },
                error: 'Not Found',
                id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee-lds2',
                message: 'The specified resource was not found.',
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Integer({ description: 'An HTTP status code' }),
                    details: Type.Optional(
                      Type.Any({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Type.String({ description: 'An HTTP error description' }),
                    id: Type.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Type.Optional(
                      Type.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Not Found\n\nThe specified resource was not found\n',
        },
      },
      security: [{ Bearer: [] }],
      summary: 'Deletes all the device traces and events',
      tags: ['Traces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trackingId: Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
