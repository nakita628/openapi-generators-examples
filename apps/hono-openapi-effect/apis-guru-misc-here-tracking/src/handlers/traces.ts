import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const tracesHandler = new Hono()
  .get(
    '/traces/v2/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Health status' }),
                    ),
                  }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(1000),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1000)))
                        .annotate({ description: 'The number of items in the response.' }),
                      pageToken: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A token that can be used to retrieve the next page of the response.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({}).fields,
                    ...Schema.Struct({
                      data: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            payload: Schema.optionalKey(
                              Schema.Struct({}).annotate({
                                description:
                                  'A free format JSON object.\nThe maximum size is 1000B.\n',
                              }),
                            ),
                            position: Schema.optionalKey(
                              Schema.Struct({
                                accuracy: Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(0),
                                ).annotate({
                                  description:
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                }),
                                alt: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description:
                                      'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                                  }),
                                ),
                                altaccuracy: Schema.optionalKey(
                                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                                    description:
                                      "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                                  }),
                                ),
                                confidence: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(50),
                                    Schema.isLessThanOrEqualTo(95),
                                  ).annotate({
                                    description:
                                      'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                                  }),
                                ),
                                floor: Schema.optionalKey(
                                  Schema.Struct({
                                    id: Schema.String.annotate({ description: 'The building id' }),
                                    level: Schema.Number.check(
                                      Schema.isGreaterThanOrEqualTo(-999),
                                      Schema.isLessThanOrEqualTo(999),
                                    ).annotate({
                                      description: 'The floor in the building in integer format',
                                    }),
                                    name: Schema.String.annotate({
                                      description: 'The building name',
                                    }),
                                  }).annotate({
                                    description: 'The building where the measurements were taken',
                                  }),
                                ),
                                heading: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(359),
                                  ).annotate({
                                    description:
                                      'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                                  }),
                                ),
                                lat: Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-90),
                                  Schema.isLessThanOrEqualTo(90),
                                ).annotate({
                                  description:
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                }),
                                lng: Schema.Number.check(
                                  Schema.isGreaterThanOrEqualTo(-180),
                                  Schema.isLessThanOrEqualTo(180),
                                ).annotate({
                                  description:
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                }),
                                satellitecount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(50),
                                  ).annotate({
                                    description:
                                      "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                                  }),
                                ),
                                speed: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                  ).annotate({
                                    description:
                                      'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                                  }),
                                ),
                                timestamp: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(2),
                                    Schema.isLessThanOrEqualTo(4102448400000),
                                  ).annotate({ description: 'Timestamp of the position' }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                                  }),
                                ),
                                wlancount: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(1),
                                    Schema.isLessThanOrEqualTo(254),
                                  ).annotate({
                                    description:
                                      "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                                  }),
                                ),
                              }).annotate({ description: 'The device location' }),
                            ),
                            serverTimestamp: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                              }),
                            ),
                            system: Schema.optionalKey(
                              Schema.Struct({
                                client: Schema.optionalKey(
                                  Schema.Struct({
                                    accelerometerSensorRange: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Number.check(
                                          Schema.isInt(),
                                          Schema.isGreaterThanOrEqualTo(-1000),
                                          Schema.isLessThanOrEqualTo(1000),
                                        ),
                                      )
                                        .check(Schema.isMaxLength(5))
                                        .annotate({
                                          description:
                                            'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                        }),
                                    ),
                                    diagnosticscode: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'Device diagnostics code.',
                                      }),
                                    ),
                                    diskquota: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(0),
                                      ).annotate({
                                        description: 'Available disk quota in kilobytes.',
                                      }),
                                    ),
                                    firmware: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 150, {
                                          expected: 'a string of at most 150 characters',
                                        }),
                                      ).annotate({
                                        description: 'Device firmware version information',
                                      }),
                                    ),
                                    hasAccelerometerSensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to measure acceleration.',
                                      }),
                                    ),
                                    hasAttachSensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                                      }),
                                    ),
                                    hasHumiditySensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to measure humidity.',
                                      }),
                                    ),
                                    hasNoBattery: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: 'False if a device has a battery.',
                                      }),
                                    ),
                                    hasPressureSensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to measure pressure.',
                                      }),
                                    ),
                                    hasTamperSensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to detect if device is disassembled.',
                                      }),
                                    ),
                                    hasTemperatureSensor: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'True if a device has a sensor to measure temperature.',
                                      }),
                                    ),
                                    homenetwork: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          mcc: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(200),
                                              Schema.isLessThanOrEqualTo(999),
                                            ).annotate({ description: 'Mobile Country Code' }),
                                          ),
                                          mnc: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(0),
                                              Schema.isLessThanOrEqualTo(999),
                                            ).annotate({ description: 'Mobile Network Code' }),
                                          ),
                                          nid: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(0),
                                              Schema.isLessThanOrEqualTo(65535),
                                            ).annotate({ description: 'Network Id, NID' }),
                                          ),
                                          sid: Schema.optionalKey(
                                            Schema.Number.check(
                                              Schema.isInt(),
                                              Schema.isGreaterThanOrEqualTo(1),
                                              Schema.isLessThanOrEqualTo(32767),
                                            ).annotate({ description: 'System Id, SID' }),
                                          ),
                                        }).annotate({
                                          description:
                                            'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                        }),
                                      )
                                        .check(Schema.isMaxLength(2))
                                        .annotate({
                                          description:
                                            'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                        }),
                                    ),
                                    manufacturer: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 2, {
                                          expected: 'a string of at least 2 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({
                                        description: 'Manufacturer of the device (hardware)',
                                      }),
                                    ),
                                    model: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 1, {
                                          expected: 'a string of at least 1 character',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({ description: 'Model of the device (hardware)' }),
                                    ),
                                    modules: Schema.optionalKey(
                                      Schema.Array(
                                        Schema.Struct({
                                          firmwareVersion: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 3, {
                                                expected: 'a string of at least 3 characters',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 60,
                                                { expected: 'a string of at most 60 characters' },
                                              ),
                                            ).annotate({
                                              description: 'Installed firmware version',
                                            }),
                                          ),
                                          manufacturer: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 2, {
                                                expected: 'a string of at least 2 characters',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 50,
                                                { expected: 'a string of at most 50 characters' },
                                              ),
                                            ).annotate({ description: 'Manufacturer name' }),
                                          ),
                                          model: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length >= 1, {
                                                expected: 'a string of at least 1 character',
                                              }),
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 50,
                                                { expected: 'a string of at most 50 characters' },
                                              ),
                                            ).annotate({ description: 'Model or chip name' }),
                                          ),
                                        }).annotate({
                                          description:
                                            'Software information of an updateable chip.',
                                        }),
                                      )
                                        .check(Schema.isMaxLength(10))
                                        .annotate({
                                          description:
                                            'Software information of all updateable chips.',
                                        }),
                                    ),
                                    name: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 3, {
                                          expected: 'a string of at least 3 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'Name of the client software accessing the HERE API',
                                      }),
                                    ),
                                    platform: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 3, {
                                          expected: 'a string of at least 3 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'Software platform information of the device, for example operating system name and version.',
                                      }),
                                    ),
                                    version: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length >= 3, {
                                          expected: 'a string of at least 3 characters',
                                        }),
                                        Schema.makeFilter((input) => [...input].length <= 60, {
                                          expected: 'a string of at most 60 characters',
                                        }),
                                      ).annotate({
                                        description:
                                          'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                      }),
                                    ),
                                  }).annotate({
                                    description: 'Information about the client device.\n',
                                    jsonSchemaExamples: [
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
                                  }),
                                ),
                                computed: Schema.optionalKey(
                                  Schema.Struct({
                                    moving: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                                      }),
                                    ),
                                    outlier: Schema.optionalKey(
                                      Schema.Struct({
                                        correctedPosition: Schema.optionalKey(
                                          Schema.Struct({
                                            accuracy: Schema.Number.check(
                                              Schema.isGreaterThanOrEqualTo(0),
                                            ).annotate({
                                              description:
                                                "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                            }),
                                            lat: Schema.Number.check(
                                              Schema.isGreaterThanOrEqualTo(-90),
                                              Schema.isLessThanOrEqualTo(90),
                                            ).annotate({
                                              description:
                                                'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                            }),
                                            lng: Schema.Number.check(
                                              Schema.isGreaterThanOrEqualTo(-180),
                                              Schema.isLessThanOrEqualTo(180),
                                            ).annotate({
                                              description:
                                                'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                            }),
                                            timestamp: Schema.optionalKey(
                                              Schema.Number.check(
                                                Schema.isInt(),
                                                Schema.isGreaterThanOrEqualTo(2),
                                                Schema.isLessThanOrEqualTo(4102448400000),
                                              ).annotate({
                                                description:
                                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                              }),
                                            ),
                                          }).annotate({
                                            description:
                                              'HERE Tracking estimate of more correct position.',
                                          }),
                                        ),
                                        reason: Schema.String.annotate({
                                          description:
                                            'Reason why position was considered to be an outlier.',
                                        }),
                                      }).annotate({
                                        description:
                                          'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'Values computed by HERE Tracking based on other data available.',
                                  }),
                                ),
                                iccid: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 18, {
                                      expected: 'a string of at least 18 characters',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 22, {
                                      expected: 'a string of at most 22 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'SIM card integrated circuit card identifier (ICCID)',
                                  }),
                                ),
                                imsi: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/^[0-9]{1,15}$/)).annotate({
                                    description: "The IMSI of the device's SIM card.\n",
                                    jsonSchemaExamples: ['123456789012345'],
                                  }),
                                ),
                                mode: Schema.optionalKey(
                                  Schema.Literals([
                                    'unknown',
                                    'normal',
                                    'flight',
                                    'transport',
                                    'sleep',
                                  ]).annotate({
                                    description:
                                      "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                                  }),
                                ),
                                phoneNumber: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^\+[1-9]\d{1,14}$/),
                                  ).annotate({
                                    description:
                                      'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                                    jsonSchemaExamples: ['+491234567890'],
                                  }),
                                ),
                                reportedSensorData: Schema.optionalKey(
                                  Schema.Struct({
                                    accelerationG: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(-100),
                                        Schema.isLessThanOrEqualTo(100),
                                      ).annotate({
                                        description: 'A g-force value of acceleration.',
                                      }),
                                    ),
                                    batteryIsCharging: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: 'True if device battery is charging.',
                                      }),
                                    ),
                                    batteryLevel: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isInt(),
                                        Schema.isGreaterThanOrEqualTo(0),
                                        Schema.isLessThanOrEqualTo(100),
                                      ).annotate({
                                        description: 'A value of percentage battery level.',
                                      }),
                                    ),
                                    deviceIsAttached: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: 'True if device is attached to an object.',
                                      }),
                                    ),
                                    deviceIsStationary: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: "True if device hasn't detected movement.",
                                      }),
                                    ),
                                    deviceIsTampered: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description: 'True if device is tampered.',
                                      }),
                                    ),
                                    pressureHpa: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(300),
                                        Schema.isLessThanOrEqualTo(1500),
                                      ).annotate({
                                        description: 'A value of pressure in hectopascal.',
                                      }),
                                    ),
                                    relativeHumidity: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(0),
                                        Schema.isLessThanOrEqualTo(100),
                                      ).annotate({
                                        description: 'A value of relative humidity in percent.',
                                      }),
                                    ),
                                    temperatureC: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(-70),
                                        Schema.isLessThanOrEqualTo(100),
                                      ).annotate({
                                        description: 'A value of temperature in celcius.',
                                      }),
                                    ),
                                    tiltDegree: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'A value of tilt in degrees.',
                                      }),
                                    ),
                                  }).annotate({
                                    description:
                                      'The last known device sensor data reported by the device.\n',
                                  }),
                                ),
                                stateVersion: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isInt(),
                                    Schema.isGreaterThanOrEqualTo(0),
                                  ).annotate({
                                    description:
                                      'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                              }),
                            ),
                            timestamp: Schema.optionalKey(
                              Schema.Number.check(
                                Schema.isInt(),
                                Schema.isGreaterThanOrEqualTo(2),
                                Schema.isLessThanOrEqualTo(4102448400000),
                              ).annotate({
                                description:
                                  'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                              }),
                            ),
                            trackingDisabled: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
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
                                ]),
                              ).annotate({
                                description:
                                  'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                              }),
                            ),
                          }).annotate({ description: 'A trace sample reported by the device.' }),
                        ),
                      ),
                    }).fields,
                  }).annotate({
                    description:
                      'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
                    jsonSchemaExamples: [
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
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(1)),
          ),
          after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0)),
          ),
          outliers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          mode: Schema.optionalKey(
            Schema.Literals(['unknown', 'normal', 'flight', 'transport', 'sleep']).annotate({
              description:
                "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
            }),
          ),
          smooth: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'An HTTP status code',
                    }),
                    details: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'An optional object containing more information about the error',
                      }),
                    ),
                    error: Schema.String.annotate({ description: 'An HTTP error description' }),
                    id: Schema.String.check(Schema.isUUID()).annotate({
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Descriptive text that explains the error',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
