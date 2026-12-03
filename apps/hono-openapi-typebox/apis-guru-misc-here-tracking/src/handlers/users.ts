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

export const usersHandler = new Hono()
  .get(
    '/users/v2/devices',
    describeRoute({
      description: 'Gets all devices claimed by a project.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      count: Type.Optional(
                        Type.Integer({
                          minimum: 0,
                          maximum: 100,
                          description: 'The number of items in the response.',
                          default: 100,
                        }),
                      ),
                      pageToken: Type.Optional(
                        Type.String({
                          description:
                            'A token that can be used to retrieve the next page of the response.',
                        }),
                      ),
                    }),
                    Type.Object({
                      data: Type.Optional(
                        Type.Array(
                          Type.Object({
                            appId: Type.Optional(
                              Type.String({
                                minLength: 8,
                                description:
                                  'Virtual device application ID, only present when the device is virtual',
                              }),
                            ),
                            externalId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'Virtual device external ID, only present when the device is virtual',
                              }),
                            ),
                            shadow: Type.Optional(
                              Type.Object(
                                {
                                  desired: Type.Optional(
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
                                        system: Type.Optional(
                                          Type.Object(
                                            {
                                              detectOutliers: Type.Optional(
                                                Type.Boolean({
                                                  description:
                                                    'A boolean value that sets outlier detection on or off',
                                                }),
                                              ),
                                              disableTracking: Type.Optional(
                                                Type.Object(
                                                  {
                                                    periods: Type.Optional(
                                                      Type.Array(
                                                        Type.Object({
                                                          begin: Type.Optional(
                                                            Type.Integer({
                                                              minimum: 2,
                                                              maximum: 4102448400000,
                                                              description:
                                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                                            }),
                                                          ),
                                                          end: Type.Optional(
                                                            Type.Integer({
                                                              minimum: 2,
                                                              maximum: 4102448400000,
                                                              description:
                                                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                                            }),
                                                          ),
                                                        }),
                                                        {
                                                          minItems: 0,
                                                          maxItems: 1,
                                                          description:
                                                            'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                                                        },
                                                      ),
                                                    ),
                                                    position: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('all', {
                                                            description:
                                                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                                          }),
                                                          Type.Array(
                                                            Type.Union(
                                                              [
                                                                Type.Literal('bt'),
                                                                Type.Literal('country'),
                                                                Type.Literal('gsm'),
                                                                Type.Literal('wcdma'),
                                                                Type.Literal('tdscdma'),
                                                                Type.Literal('lte'),
                                                                Type.Literal('cdma'),
                                                                Type.Literal('wlan'),
                                                                Type.Literal('gps'),
                                                              ],
                                                              {
                                                                description:
                                                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                                              },
                                                            ),
                                                            { minItems: 1 },
                                                          ),
                                                          Type.Literal('', {
                                                            description:
                                                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                                          }),
                                                        ],
                                                        {
                                                          description:
                                                            'Define position methods to be disabled',
                                                        },
                                                      ),
                                                    ),
                                                    sensors: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('all', {
                                                            description:
                                                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                                          }),
                                                          Type.Array(
                                                            Type.Union(
                                                              [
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
                                                              ],
                                                              {
                                                                description:
                                                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                                              },
                                                            ),
                                                            { minItems: 1 },
                                                          ),
                                                          Type.Literal('', {
                                                            description:
                                                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                                          }),
                                                        ],
                                                        {
                                                          description:
                                                            'Define sensors to be disabled',
                                                        },
                                                      ),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                                                  },
                                                ),
                                              ),
                                              lastModifiedGeofenceTimestamp: Type.Integer({
                                                minimum: 0,
                                                maximum: 4102448400000,
                                                description:
                                                  "Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to geofences that device is associated\nwith. This value is zero when device hasn't yet been associated with\nany geofence. This is set by HERE Tracking when any geofences\nassociated with the device is modified or removed. Also adding and\nremoving geofence associations update this value.\n",
                                              }),
                                              rate: Type.Optional(
                                                Type.Object(
                                                  {
                                                    distanceM: Type.Optional(
                                                      Type.Number({
                                                        minimum: 0,
                                                        description:
                                                          'Send an update if the device has moved farther than the specified distance in meters',
                                                      }),
                                                    ),
                                                    sampleMs: Type.Optional(
                                                      Type.Number({
                                                        minimum: 0,
                                                        description:
                                                          'The rate at which to sample signals in milliseconds',
                                                      }),
                                                    ),
                                                    sendMs: Type.Optional(
                                                      Type.Number({
                                                        minimum: 0,
                                                        description:
                                                          'The rate at which to send sample results in milliseconds',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'This can be used to specify the rates at which the device performs certain tasks.',
                                                  },
                                                ),
                                              ),
                                              sensorAlarmConfig: Type.Optional(
                                                Type.Object(
                                                  {
                                                    alertAccelerationGMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for acceleration in g-forces.',
                                                      }),
                                                    ),
                                                    alertAccelerationGMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for acceleration in g-forces.',
                                                      }),
                                                    ),
                                                    alertBatteryLevelPMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for battery level percentage.',
                                                      }),
                                                    ),
                                                    alertBatteryLevelPMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for battery level percentage.',
                                                      }),
                                                    ),
                                                    alertPressureHpaMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for pressure in hectopascals.',
                                                      }),
                                                    ),
                                                    alertPressureHpaMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for pressure in hectopascals.',
                                                      }),
                                                    ),
                                                    alertRelativeHumidityMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for relative humidity percentage.',
                                                      }),
                                                    ),
                                                    alertRelativeHumidityMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for relative humidity percentage.',
                                                      }),
                                                    ),
                                                    alertTemperatureCMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for temperature in degrees Celsius.',
                                                      }),
                                                    ),
                                                    alertTemperatureCMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for temperature in degrees Celsius.',
                                                      }),
                                                    ),
                                                    alertTiltDegreeMax: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'An upper threshold value for tilt in degrees.',
                                                      }),
                                                    ),
                                                    alertTiltDegreeMin: Type.Optional(
                                                      Type.Number({
                                                        description:
                                                          'A lower threshold value for tilt in degrees.',
                                                      }),
                                                    ),
                                                    isAttachAlertEnabled: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          'True if attach sensor alert in device is enabled.',
                                                        default: false,
                                                      }),
                                                    ),
                                                    isTamperAlertEnabled: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          'True if tamper sensor alert in device is enabled.',
                                                        default: false,
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    description:
                                                      'The device sensors alarm configuration.\n',
                                                  },
                                                ),
                                              ),
                                              sensorLoggingConfigurations: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      samplingFrequency: Type.Optional(
                                                        Type.Number({
                                                          minimum: 1,
                                                          description:
                                                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                                        }),
                                                      ),
                                                      type: Type.Union(
                                                        [
                                                          Type.Literal('acceleration'),
                                                          Type.Literal('pressure'),
                                                          Type.Literal('temperature'),
                                                          Type.Literal('humidity'),
                                                          Type.Literal('gnss'),
                                                        ],
                                                        {
                                                          description:
                                                            'Type of single sensor logging configuration',
                                                        },
                                                      ),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 0,
                                                    maxItems: 5,
                                                    description:
                                                      'An array of objects that holds sensor logging configurations',
                                                  },
                                                ),
                                              ),
                                              sensorLoggingEnabled: Type.Optional(
                                                Type.Boolean({
                                                  description:
                                                    'Flag that sets sensor logging on or off',
                                                }),
                                              ),
                                              stateVersion: Type.Integer({
                                                minimum: 0,
                                                description:
                                                  'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                              }),
                                              syncGeofences: Type.Optional(
                                                Type.Boolean({
                                                  description:
                                                    'A boolean value that sets efficient geofencing on or off',
                                                }),
                                              ),
                                              wlanConfigurations: Type.Optional(
                                                Type.Array(
                                                  Type.Object(
                                                    {
                                                      password: Type.Optional(
                                                        Type.String({
                                                          minLength: 8,
                                                          maxLength: 63,
                                                          description:
                                                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                                        }),
                                                      ),
                                                      securityMode: Type.Union(
                                                        [
                                                          Type.Literal('none'),
                                                          Type.Literal('wpa2psk'),
                                                        ],
                                                        { description: 'Selected security mode' },
                                                      ),
                                                      ssid: Type.String({
                                                        minLength: 1,
                                                        maxLength: 32,
                                                        description:
                                                          'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                                                      }),
                                                      ssidIsHidden: Type.Optional(
                                                        Type.Boolean({
                                                          description:
                                                            'Flag that informs if SSID is hidden',
                                                        }),
                                                      ),
                                                    },
                                                    { additionalProperties: false },
                                                  ),
                                                  {
                                                    minItems: 0,
                                                    maxItems: 10,
                                                    description:
                                                      'An array of objects that holds wlan configurations',
                                                  },
                                                ),
                                              ),
                                              wlanConnectivityEnabled: Type.Optional(
                                                Type.Boolean({
                                                  description:
                                                    'A boolean value that sets wlan connectivity on or off',
                                                }),
                                              ),
                                            },
                                            {
                                              description:
                                                'Contains device configuration settings.\n',
                                            },
                                          ),
                                        ),
                                        timestamp: Type.Optional(
                                          Type.Integer({
                                            minimum: 2,
                                            maximum: 4102448400000,
                                            description:
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe time of the last update to the desired shadow.\n',
                                          }),
                                        ),
                                      },
                                      { description: 'The desired shadow of the device.\n' },
                                    ),
                                  ),
                                  reported: Type.Optional(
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
                                                    id: Type.String({
                                                      description: 'The building id',
                                                    }),
                                                    level: Type.Number({
                                                      minimum: -999,
                                                      maximum: 999,
                                                      description:
                                                        'The floor in the building in integer format',
                                                    }),
                                                    name: Type.String({
                                                      description: 'The building name',
                                                    }),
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
                                        system: Type.Optional(
                                          Type.Object(
                                            {
                                              client: Type.Optional(
                                                Type.Object(
                                                  {
                                                    accelerometerSensorRange: Type.Optional(
                                                      Type.Array(
                                                        Type.Integer({
                                                          minimum: -1000,
                                                          maximum: 1000,
                                                        }),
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
                                                        description:
                                                          'Available disk quota in kilobytes.',
                                                      }),
                                                    ),
                                                    firmware: Type.Optional(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 150,
                                                        description:
                                                          'Device firmware version information',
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
                                                        description:
                                                          'False if a device has a battery.',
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
                                                        description:
                                                          'Model of the device (hardware)',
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
                                                                description:
                                                                  'Installed firmware version',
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
                                                    description:
                                                      'Information about the client device.\n',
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
                                                    lastMovedTimestamp: Type.Optional(
                                                      Type.Integer({
                                                        description:
                                                          'Timestamp referring to the trace point when the asset was last detected moving.\nAsset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                                      }),
                                                    ),
                                                    moving: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                                      }),
                                                    ),
                                                    online: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          "Online status of the device. Computed based on the device's reporting rate. If the device has not reported within the time frame of the reporting rate plus five minutes, the device is considered to be offline. If the reporting rate is not specified for the device, a default of 15 minutes is used.",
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
                                                  description:
                                                    "The IMSI of the device's SIM card.\n",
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
                                                        description:
                                                          'A g-force value of acceleration.',
                                                      }),
                                                    ),
                                                    batteryIsCharging: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          'True if device battery is charging.',
                                                      }),
                                                    ),
                                                    batteryLevel: Type.Optional(
                                                      Type.Integer({
                                                        minimum: 0,
                                                        maximum: 100,
                                                        description:
                                                          'A value of percentage battery level.',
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
                                                        description:
                                                          'A value of pressure in hectopascal.',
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
                                                        description:
                                                          'A value of temperature in celcius.',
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
                                              'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThe timestamp of the newest telemetry sent by the device. Note that this is not necessarily\nthe timestamp of all the reported values in the reported shadow since the shadow retains\nvalues from previous ingestions if the latest telemetry did not conatain them.\n',
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'The `reported` shadow contains the most recent position, sensor readings and settings that the\ndevice has sent. The reported shadow may also contain additional properties generated by HERE \nTracking based on the device-ingested telemetry.\nSuch properties are stored in `system.computed` property of the shadow.\n\nIn case the most recent telemetry did not contain all the possible\nfields, the last known information will remain in the shadow. This means that one can\nsee, for example, the last reported temperature or tracker firmware information in the reported shadow,\neven if the device did not send that information in the latest telemetry.\n',
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description: 'The data that Shadows persists for each device.\n',
                                },
                              ),
                            ),
                            trackingId: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 50,
                                description:
                                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Success\n\nThe search was performed and the results were returned.\n',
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
      },
      security: [{ Bearer: [] }],
      summary: 'Gets all devices claimed by a project',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Type.Optional(Type.String()),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
  .get(
    '/users/v2/health',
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
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/login',
    describeRoute({
      description:
        'Authenticates a user with an email and a password and gets a user access token upon the successful authentication.\nThe user email must be registered with a valid [HERE Account](https://account.here.com).\nOptionally user can provide requested realm ID.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      accessToken: Type.Optional(Type.String()),
                      expiresIn: Type.Optional(
                        Type.Integer({
                          description:
                            'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
                        }),
                      ),
                      realm: Type.Optional(Type.String({ description: 'Current realm ID' })),
                      refreshToken: Type.Optional(Type.String()),
                      tokenType: Type.Optional(
                        Type.String({ description: 'The token type is bearer' }),
                      ),
                      userId: Type.Optional(
                        Type.String({
                          pattern:
                            '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'The HERE Account ID of a user.',
                        }),
                      ),
                    },
                    {
                      examples: [
                        {
                          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
                          expiresIn: 86400,
                          realm: 'here',
                          refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
                          userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Success\n\nThe authentication was successful and a valid access token was returned.\n',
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
      },
      summary: 'Gets a user access token',
      tags: ['Users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email: Type.String({ minLength: 1, description: 'The email address of the user' }),
            password: Type.String({ minLength: 1, description: 'The password of the user' }),
            realm: Type.Optional(
              Type.String({ minLength: 1, description: 'A case-insensitive requested realm ID' }),
            ),
          },
          {
            description:
              "An object containing user's email address, password and (optionally) requested realm ID.",
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/refresh',
    describeRoute({
      description:
        'Gets a new valid user access token for a given previous access token and a refresh token.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      accessToken: Type.Optional(Type.String()),
                      expiresIn: Type.Optional(
                        Type.Integer({
                          description:
                            'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
                        }),
                      ),
                      realm: Type.Optional(Type.String({ description: 'Current realm ID' })),
                      refreshToken: Type.Optional(Type.String()),
                      tokenType: Type.Optional(
                        Type.String({ description: 'The token type is bearer' }),
                      ),
                      userId: Type.Optional(
                        Type.String({
                          pattern:
                            '^HERE-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
                          description: 'The HERE Account ID of a user.',
                        }),
                      ),
                    },
                    {
                      examples: [
                        {
                          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
                          expiresIn: 86400,
                          realm: 'here',
                          refreshToken: '5qlkthf8mgl5lsrn8br5vdisco',
                          userId: 'HERE-12345678-9abc-4def-0123-456789abcdef',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Success\n\nThe authentication was successful and a valid access token was returned.\n',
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
      },
      summary: 'Gets a renewed user access token',
      tags: ['Users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            accessToken: Type.String({
              minLength: 1,
              description: 'The access token obtained in a previous login',
            }),
            refreshToken: Type.String({
              minLength: 1,
              description: 'The refresh token obtained in a previous login',
            }),
          },
          { description: 'An object containing an accessToken and a refreshToken' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/v2/tokenExchange',
    describeRoute({
      description:
        'Takes user access token, requested scope and returns project-scoped user access token.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      accessToken: Type.Optional(
                        Type.String({ description: 'Project-scoped access token.' }),
                      ),
                      expiresIn: Type.Optional(
                        Type.Integer({
                          description:
                            'The lifetime in seconds of the access token.\nFor example 86400 means the token will expire in 24 hours from the time the response was generated.\n',
                        }),
                      ),
                      issuedTokenType: Type.Optional(
                        Type.String({
                          description:
                            'The type of token issued when grantType is "urn:ietf:params:oauth:grant-type:token-exchange".',
                        }),
                      ),
                      scope: Type.Optional(
                        Type.String({
                          description:
                            'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
                        }),
                      ),
                      tokenType: Type.Optional(
                        Type.String({ description: "The token type is 'Bearer'." }),
                      ),
                    },
                    {
                      examples: [
                        {
                          accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
                          expiresIn: 86400,
                          issuedTokenType: 'urn:ietf:params:oauth:token-type:access_token',
                          scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
                          tokenType: 'Bearer',
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description:
            'Success\n\nThe exchange was successful and a valid scoped access token was returned.\n',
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
      summary: 'Gets a project-scoped user access token',
      tags: ['Users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            accessToken: Type.String({
              minLength: 1,
              description: 'HERE Account user access token, obtained from login endpoint.',
            }),
            scope: Type.String({
              minLength: 1,
              description:
                'Requested scope of the access token. Must be an HRN identifying a project that the identified user has access to.',
            }),
          },
          {
            description:
              'An object containing user access token and requested scope of the access token.',
            examples: [
              {
                accessToken: 'h1.2...EyS_b6g3uDcKnpknGWQ',
                scope: 'hrn:here:authorization::myrealm:project/my-project-0000',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/v2/version',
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
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
