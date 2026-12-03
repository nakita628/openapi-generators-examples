import { t, type UnwrapSchema } from 'elysia'

export const TracesModel = {
  getTracesV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getTracesV2VersionResponse200: t.Unknown(),
  getTracesV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  getTracesV2ByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    before: t.Optional(t.Number({ minimum: 1 })),
    after: t.Optional(t.Number({ minimum: 0 })),
    outliers: t.Optional(t.Boolean()),
    mode: t.Optional(
      t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
        description:
          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
        default: undefined,
      }),
    ),
    smooth: t.Optional(t.Boolean()),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 1000 })),
  }),
  getTracesV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getTracesV2ByTrackingIdResponse200: t.Intersect(
    [
      t.Object({
        count: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 1000,
            description: 'The number of items in the response.',
            default: 1000,
          }),
        ),
        pageToken: t.Optional(
          t.String({
            description: 'A token that can be used to retrieve the next page of the response.',
          }),
        ),
      }),
      t.Object({}),
      t.Object({
        data: t.Optional(
          t.Array(
            t.Object(
              {
                payload: t.Optional(
                  t.Object(
                    {},
                    { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                  ),
                ),
                position: t.Optional(
                  t.Object(
                    {
                      accuracy: t.Number({
                        minimum: 0,
                        description:
                          "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                      }),
                      alt: t.Optional(
                        t.Number({
                          description:
                            'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                        }),
                      ),
                      altaccuracy: t.Optional(
                        t.Number({
                          minimum: 0,
                          description:
                            "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                        }),
                      ),
                      confidence: t.Optional(
                        t.Integer({
                          minimum: 50,
                          maximum: 95,
                          description:
                            'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                        }),
                      ),
                      floor: t.Optional(
                        t.Object(
                          {
                            id: t.String({ description: 'The building id' }),
                            level: t.Number({
                              minimum: -999,
                              maximum: 999,
                              description: 'The floor in the building in integer format',
                            }),
                            name: t.String({ description: 'The building name' }),
                          },
                          { description: 'The building where the measurements were taken' },
                        ),
                      ),
                      heading: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 359,
                          description:
                            'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                        }),
                      ),
                      lat: t.Number({
                        minimum: -90,
                        maximum: 90,
                        description:
                          'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                      }),
                      lng: t.Number({
                        minimum: -180,
                        maximum: 180,
                        description:
                          'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                      }),
                      satellitecount: t.Optional(
                        t.Integer({
                          minimum: 1,
                          maximum: 50,
                          description:
                            "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                        }),
                      ),
                      speed: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 9007199254740991,
                          description:
                            'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                        }),
                      ),
                      timestamp: t.Optional(
                        t.Integer({
                          minimum: 2,
                          maximum: 4102448400000,
                          description: 'Timestamp of the position',
                        }),
                      ),
                      type: t.Optional(
                        t.String({
                          description:
                            "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                        }),
                      ),
                      wlancount: t.Optional(
                        t.Integer({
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
                serverTimestamp: t.Optional(
                  t.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                  }),
                ),
                system: t.Optional(
                  t.Object(
                    {
                      client: t.Optional(
                        t.Object(
                          {
                            accelerometerSensorRange: t.Optional(
                              t.Array(t.Integer({ minimum: -1000, maximum: 1000 }), {
                                maxItems: 5,
                                description:
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                              }),
                            ),
                            diagnosticscode: t.Optional(
                              t.Number({ description: 'Device diagnostics code.' }),
                            ),
                            diskquota: t.Optional(
                              t.Number({
                                minimum: 0,
                                description: 'Available disk quota in kilobytes.',
                              }),
                            ),
                            firmware: t.Optional(
                              t.String({
                                minLength: 1,
                                maxLength: 150,
                                description: 'Device firmware version information',
                              }),
                            ),
                            hasAccelerometerSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to measure acceleration.',
                              }),
                            ),
                            hasAttachSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              }),
                            ),
                            hasHumiditySensor: t.Optional(
                              t.Boolean({
                                description: 'True if a device has a sensor to measure humidity.',
                              }),
                            ),
                            hasNoBattery: t.Optional(
                              t.Boolean({ description: 'False if a device has a battery.' }),
                            ),
                            hasPressureSensor: t.Optional(
                              t.Boolean({
                                description: 'True if a device has a sensor to measure pressure.',
                              }),
                            ),
                            hasTamperSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to detect if device is disassembled.',
                              }),
                            ),
                            hasTemperatureSensor: t.Optional(
                              t.Boolean({
                                description:
                                  'True if a device has a sensor to measure temperature.',
                              }),
                            ),
                            homenetwork: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    mcc: t.Optional(
                                      t.Integer({
                                        minimum: 200,
                                        maximum: 999,
                                        description: 'Mobile Country Code',
                                      }),
                                    ),
                                    mnc: t.Optional(
                                      t.Integer({
                                        minimum: 0,
                                        maximum: 999,
                                        description: 'Mobile Network Code',
                                      }),
                                    ),
                                    nid: t.Optional(
                                      t.Integer({
                                        minimum: 0,
                                        maximum: 65535,
                                        description: 'Network Id, NID',
                                      }),
                                    ),
                                    sid: t.Optional(
                                      t.Integer({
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
                            manufacturer: t.Optional(
                              t.String({
                                minLength: 2,
                                maxLength: 50,
                                description: 'Manufacturer of the device (hardware)',
                              }),
                            ),
                            model: t.Optional(
                              t.String({
                                minLength: 1,
                                maxLength: 50,
                                description: 'Model of the device (hardware)',
                              }),
                            ),
                            modules: t.Optional(
                              t.Array(
                                t.Object(
                                  {
                                    firmwareVersion: t.Optional(
                                      t.String({
                                        minLength: 3,
                                        maxLength: 60,
                                        description: 'Installed firmware version',
                                      }),
                                    ),
                                    manufacturer: t.Optional(
                                      t.String({
                                        minLength: 2,
                                        maxLength: 50,
                                        description: 'Manufacturer name',
                                      }),
                                    ),
                                    model: t.Optional(
                                      t.String({
                                        minLength: 1,
                                        maxLength: 50,
                                        description: 'Model or chip name',
                                      }),
                                    ),
                                  },
                                  { description: 'Software information of an updateable chip.' },
                                ),
                                {
                                  maxItems: 10,
                                  description: 'Software information of all updateable chips.',
                                },
                              ),
                            ),
                            name: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 50,
                                description: 'Name of the client software accessing the HERE API',
                              }),
                            ),
                            platform: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 50,
                                description:
                                  'Software platform information of the device, for example operating system name and version.',
                              }),
                            ),
                            version: t.Optional(
                              t.String({
                                minLength: 3,
                                maxLength: 60,
                                description:
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                              }),
                            ),
                          },
                          {
                            example: {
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
                            description: 'Information about the client device.\n',
                          },
                        ),
                      ),
                      computed: t.Optional(
                        t.Object(
                          {
                            moving: t.Optional(
                              t.Boolean({
                                description:
                                  'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              }),
                            ),
                            outlier: t.Optional(
                              t.Object(
                                {
                                  correctedPosition: t.Optional(
                                    t.Object(
                                      {
                                        accuracy: t.Number({
                                          minimum: 0,
                                          description:
                                            "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                        }),
                                        lat: t.Number({
                                          minimum: -90,
                                          maximum: 90,
                                          description:
                                            'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                        }),
                                        lng: t.Number({
                                          minimum: -180,
                                          maximum: 180,
                                          description:
                                            'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                        }),
                                        timestamp: t.Optional(
                                          t.Integer({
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
                                  reason: t.String({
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
                      iccid: t.Optional(
                        t.String({
                          minLength: 18,
                          maxLength: 22,
                          description: 'SIM card integrated circuit card identifier (ICCID)',
                        }),
                      ),
                      imsi: t.Optional(
                        t.String({
                          pattern: '^[0-9]{1,15}$',
                          example: '123456789012345',
                          description: "The IMSI of the device's SIM card.\n",
                        }),
                      ),
                      mode: t.Optional(
                        t.UnionEnum(['unknown', 'normal', 'flight', 'transport', 'sleep'], {
                          description:
                            "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                          default: undefined,
                        }),
                      ),
                      phoneNumber: t.Optional(
                        t.String({
                          pattern: '^\\+[1-9]\\d{1,14}$',
                          example: '+491234567890',
                          description:
                            'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                        }),
                      ),
                      reportedSensorData: t.Optional(
                        t.Object(
                          {
                            accelerationG: t.Optional(
                              t.Number({
                                minimum: -100,
                                maximum: 100,
                                description: 'A g-force value of acceleration.',
                              }),
                            ),
                            batteryIsCharging: t.Optional(
                              t.Boolean({ description: 'True if device battery is charging.' }),
                            ),
                            batteryLevel: t.Optional(
                              t.Integer({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of percentage battery level.',
                              }),
                            ),
                            deviceIsAttached: t.Optional(
                              t.Boolean({
                                description: 'True if device is attached to an object.',
                              }),
                            ),
                            deviceIsStationary: t.Optional(
                              t.Boolean({
                                description: "True if device hasn't detected movement.",
                              }),
                            ),
                            deviceIsTampered: t.Optional(
                              t.Boolean({ description: 'True if device is tampered.' }),
                            ),
                            pressureHpa: t.Optional(
                              t.Number({
                                minimum: 300,
                                maximum: 1500,
                                description: 'A value of pressure in hectopascal.',
                              }),
                            ),
                            relativeHumidity: t.Optional(
                              t.Number({
                                minimum: 0,
                                maximum: 100,
                                description: 'A value of relative humidity in percent.',
                              }),
                            ),
                            temperatureC: t.Optional(
                              t.Number({
                                minimum: -70,
                                maximum: 100,
                                description: 'A value of temperature in celcius.',
                              }),
                            ),
                            tiltDegree: t.Optional(
                              t.Number({ description: 'A value of tilt in degrees.' }),
                            ),
                          },
                          {
                            description:
                              'The last known device sensor data reported by the device.\n',
                          },
                        ),
                      ),
                      stateVersion: t.Optional(
                        t.Integer({
                          minimum: 0,
                          maximum: 9007199254740991,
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
                timestamp: t.Optional(
                  t.Integer({
                    minimum: 2,
                    maximum: 4102448400000,
                    description:
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                  }),
                ),
                trackingDisabled: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'position',
                        'sensors',
                        'bt',
                        'country',
                        'gsm',
                        'wcdma',
                        'tdscdma',
                        'lte',
                        'cdma',
                        'wlan',
                        'gps',
                        'accelerationG',
                        'deviceIsAttached',
                        'deviceIsStationary',
                        'batteryIsCharging',
                        'batteryLevel',
                        'pressureHpa',
                        'relativeHumidity',
                        'deviceIsTampered',
                        'temperatureC',
                        'tiltDegree',
                      ],
                      { default: undefined },
                    ),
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
      example: {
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
      description:
        'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
    },
  ),
  getTracesV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTracesV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTracesV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getTracesV2ByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteTracesV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteTracesV2ByTrackingIdQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  deleteTracesV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteTracesV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteTracesV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteTracesV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteTracesV2ByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type TracesModel = { [k in keyof typeof TracesModel]: UnwrapSchema<(typeof TracesModel)[k]> }
