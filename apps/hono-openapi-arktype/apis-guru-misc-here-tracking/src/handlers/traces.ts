import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tracesHandler = new Hono()
  .get(
    '/traces/v2/health',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type({ 'message?': type('string').describe('Health status') })),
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
                type(
                  type(
                    type({
                      'count?': type('number.integer >= 0 & number.integer <= 1000').describe(
                        'The number of items in the response.',
                      ),
                      'pageToken?': type('string').describe(
                        'A token that can be used to retrieve the next page of the response.',
                      ),
                    }),
                  ).and(type({})),
                )
                  .and(
                    type({
                      'data?': type(
                        type({
                          'payload?': type({}).describe(
                            'A free format JSON object.\nThe maximum size is 1000B.\n',
                          ),
                          'position?': type({
                            accuracy: type('number >= 0').describe(
                              "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                            'alt?': type('number').describe(
                              'Altitude in meters (referenced to the WGS-84 ellipsoid) negative or positive.',
                            ),
                            'altaccuracy?': type('number >= 0').describe(
                              "Uncertainty of the altitude estimate in meters (degree of confidence according to the 'confidence' parameter).",
                            ),
                            'confidence?': type(
                              'number.integer >= 50 & number.integer <= 95',
                            ).describe(
                              'Confidence level in percent for the accuracy/uncertainty. If not specified, the default is 68 (this corresponds to a 68% probability that the true position is within the accuracy/uncertainty radius of the position; the higher the number, the greater the confidence level).',
                            ),
                            'floor?': type({
                              id: type('string').describe('The building id'),
                              level: type('number >= -999 & number <= 999').describe(
                                'The floor in the building in integer format',
                              ),
                              name: type('string').describe('The building name'),
                            }).describe('The building where the measurements were taken'),
                            'heading?': type(
                              'number.integer >= 0 & number.integer <= 359',
                            ).describe(
                              'GPS/GNSS heading in degrees, clockwise from true north. You must specify a value for this item when you specify a value for speed.',
                            ),
                            lat: type('number >= -90 & number <= 90').describe(
                              'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                            ),
                            lng: type('number >= -180 & number <= 180').describe(
                              'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                            ),
                            'satellitecount?': type(
                              'number.integer >= 1 & number.integer <= 50',
                            ).describe(
                              "Number of GPS/GNSS satellites used for the calculation of the position fix. ('gnss' position type only)",
                            ),
                            'speed?': type('number.integer >= 0').describe(
                              'GPS/GNSS speed of the device (m/s). One must specify a value for this item when one specifies a value for heading.',
                            ),
                            'timestamp?': type(
                              'number.integer >= 2 & number.integer <= 4102448400000',
                            ).describe('Timestamp of the position'),
                            'type?': type('string').describe(
                              "Position type, 'gnss' (satellite based), 'cell' or 'wlan' (network based)",
                            ),
                            'wlancount?': type(
                              'number.integer >= 1 & number.integer <= 254',
                            ).describe(
                              "The total number of observed WLAN APs in the scan used for producing the position. ('wlan' position type only)",
                            ),
                          }).describe('The device location'),
                          'serverTimestamp?': type(
                            'number.integer >= 2 & number.integer <= 4102448400000',
                          ).describe(
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nThis describes when the measurements were processed by the backend.\n',
                          ),
                          'system?': type({
                            'client?': type({
                              'accelerometerSensorRange?': type(
                                type('number.integer >= -1000 & number.integer <= 1000').array(),
                              )
                                .and(type('unknown[] <= 5'))
                                .describe(
                                  'Specifies the range of measurable acceleration, representation\nunit g (9.8 m/s^2). If more than one accelerometer is available,\neach element in the list will represent individual accelerometer.\nEach value represents a single "+/-" range.\nFor example, value 2 means that sensor is capable to measure\nacceleration within the range of [-2 g, +2 g].\n',
                                ),
                              'diagnosticscode?': type('number').describe(
                                'Device diagnostics code.',
                              ),
                              'diskquota?': type('number >= 0').describe(
                                'Available disk quota in kilobytes.',
                              ),
                              'firmware?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
                                )
                                .describe('Device firmware version information'),
                              'hasAccelerometerSensor?': type('boolean').describe(
                                'True if a device has a sensor to measure acceleration.',
                              ),
                              'hasAttachSensor?': type('boolean').describe(
                                'True if a device has a sensor to detect if the device is attached to or detached from an object.',
                              ),
                              'hasHumiditySensor?': type('boolean').describe(
                                'True if a device has a sensor to measure humidity.',
                              ),
                              'hasNoBattery?': type('boolean').describe(
                                'False if a device has a battery.',
                              ),
                              'hasPressureSensor?': type('boolean').describe(
                                'True if a device has a sensor to measure pressure.',
                              ),
                              'hasTamperSensor?': type('boolean').describe(
                                'True if a device has a sensor to detect if device is disassembled.',
                              ),
                              'hasTemperatureSensor?': type('boolean').describe(
                                'True if a device has a sensor to measure temperature.',
                              ),
                              'homenetwork?': type(
                                type(
                                  type({
                                    'mcc?': type(
                                      'number.integer >= 200 & number.integer <= 999',
                                    ).describe('Mobile Country Code'),
                                    'mnc?': type(
                                      'number.integer >= 0 & number.integer <= 999',
                                    ).describe('Mobile Network Code'),
                                    'nid?': type(
                                      'number.integer >= 0 & number.integer <= 65535',
                                    ).describe('Network Id, NID'),
                                    'sid?': type(
                                      'number.integer >= 1 & number.integer <= 32767',
                                    ).describe('System Id, SID'),
                                  }).describe(
                                    'Network information. Either MCC + MNC or SID + NID attribute pair is required.',
                                  ),
                                ).array(),
                              )
                                .and(type('unknown[] <= 2'))
                                .describe(
                                  'Information about subscriber home network - 3GPP MCC+MNC or 3GPP2 SID+NID. Dual-SIM devices can provide information on both subscriptions.',
                                ),
                              'manufacturer?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 2 || ctx.mustBe('at least 2 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Manufacturer of the device (hardware)'),
                              'model?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Model of the device (hardware)'),
                              'modules?': type(
                                type(
                                  type({
                                    'firmwareVersion?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 3 ||
                                          ctx.mustBe('at least 3 characters'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 60 ||
                                          ctx.mustBe('at most 60 characters'),
                                      )
                                      .describe('Installed firmware version'),
                                    'manufacturer?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 2 ||
                                          ctx.mustBe('at least 2 characters'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 50 ||
                                          ctx.mustBe('at most 50 characters'),
                                      )
                                      .describe('Manufacturer name'),
                                    'model?': type('string')
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      )
                                      .narrow(
                                        (data, ctx) =>
                                          [...data].length <= 50 ||
                                          ctx.mustBe('at most 50 characters'),
                                      )
                                      .describe('Model or chip name'),
                                  }).describe('Software information of an updateable chip.'),
                                ).array(),
                              )
                                .and(type('unknown[] <= 10'))
                                .describe('Software information of all updateable chips.'),
                              'name?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe('Name of the client software accessing the HERE API'),
                              'platform?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                                )
                                .describe(
                                  'Software platform information of the device, for example operating system name and version.',
                                ),
                              'version?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 60 || ctx.mustBe('at most 60 characters'),
                                )
                                .describe(
                                  'Version of the client software in format X.Y.Z, where X [0..255] is a major, Y [0..255] is a minor, and Z [0..65535] is a build version number. Increase the version/build number for each release of the client.',
                                ),
                            }).describe('Information about the client device.\n'),
                            'computed?': type({
                              'moving?': type('boolean').describe(
                                'Asset is considered moving if the positions of two consecutive trace points differ more\nthan the combined positioning accuracy + 100 meters.\n',
                              ),
                              'outlier?': type({
                                'correctedPosition?': type({
                                  accuracy: type('number >= 0').describe(
                                    "Uncertainty circle radius in meters (degree of confidence according to the 'confidence' parameter).",
                                  ),
                                  lat: type('number >= -90 & number <= 90').describe(
                                    'Latitude in WGS-84 format, decimal representation ranging from -90 to 90.',
                                  ),
                                  lng: type('number >= -180 & number <= 180').describe(
                                    'Longitude in WGS-84 format, decimal representation ranging from -180 to 180.',
                                  ),
                                  'timestamp?': type(
                                    'number.integer >= 2 & number.integer <= 4102448400000',
                                  ).describe(
                                    'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
                                  ),
                                }).describe('HERE Tracking estimate of more correct position.'),
                                reason: type('string').describe(
                                  'Reason why position was considered to be an outlier.',
                                ),
                              }).describe(
                                'Indicates that HERE Tracking detected position to be a possible outlier.\n',
                              ),
                            }).describe(
                              'Values computed by HERE Tracking based on other data available.',
                            ),
                            'iccid?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 18 || ctx.mustBe('at least 18 characters'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
                              )
                              .describe('SIM card integrated circuit card identifier (ICCID)'),
                            'imsi?': type('string')
                              .and(/^[0-9]{1,15}$/)
                              .describe("The IMSI of the device's SIM card.\n"),
                            'mode?': type(
                              "'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'",
                            ).describe(
                              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
                            ),
                            'phoneNumber?': type('string')
                              .and(/^\+[1-9]\d{1,14}$/)
                              .describe(
                                'The phone number of the device\'s SIM card in the international E.164 format. All the country codes should be prefixed a with "+" instead of "00".\n',
                              ),
                            'reportedSensorData?': type({
                              'accelerationG?': type('number >= -100 & number <= 100').describe(
                                'A g-force value of acceleration.',
                              ),
                              'batteryIsCharging?': type('boolean').describe(
                                'True if device battery is charging.',
                              ),
                              'batteryLevel?': type(
                                'number.integer >= 0 & number.integer <= 100',
                              ).describe('A value of percentage battery level.'),
                              'deviceIsAttached?': type('boolean').describe(
                                'True if device is attached to an object.',
                              ),
                              'deviceIsStationary?': type('boolean').describe(
                                "True if device hasn't detected movement.",
                              ),
                              'deviceIsTampered?': type('boolean').describe(
                                'True if device is tampered.',
                              ),
                              'pressureHpa?': type('number >= 300 & number <= 1500').describe(
                                'A value of pressure in hectopascal.',
                              ),
                              'relativeHumidity?': type('number >= 0 & number <= 100').describe(
                                'A value of relative humidity in percent.',
                              ),
                              'temperatureC?': type('number >= -70 & number <= 100').describe(
                                'A value of temperature in celcius.',
                              ),
                              'tiltDegree?': type('number').describe('A value of tilt in degrees.'),
                            }).describe(
                              'The last known device sensor data reported by the device.\n',
                            ),
                            'stateVersion?': type('number.integer >= 0').describe(
                              'The version of the state of a device. This should be incremented only by HERE Tracking.\n',
                            ),
                          }).describe(
                            'Contains device-reported sensor data and device configuration settings.\n`stateVersion` property contains the version of the last\nknown `desired` state seen by the device.\n',
                          ),
                          'timestamp?': type(
                            'number.integer >= 2 & number.integer <= 4102448400000',
                          ).describe(
                            'Milliseconds elapsed since 1 January 1970 00:00:00 UTC.\n\nSpecifies the time the device telemetry measurements were taken.\n',
                          ),
                          'trackingDisabled?': type(
                            type.enumerated(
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
                            ),
                          )
                            .array()
                            .describe(
                              'Array containing the properties that were removed from the original device data as per disableTracking property in the device shadow. `position` refers to all positioning data and `sensors` to all reported sensor data.\n',
                            ),
                        }).describe('A trace sample reported by the device.'),
                      ).array(),
                    }),
                  )
                  .describe(
                    'The response body contains an array of traces, `count` is the number of\nreturned items and `pageToken` is the next page token if available.\n\nIf no traces are found, an object with an empty data array is returned.\n\nTraces are sorted in descending order based on their timestamps.\n',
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
        'outliers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': type("'unknown' | 'normal' | 'flight' | 'transport' | 'sleep'").describe(
          "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
        ),
        'smooth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
                type({
                  code: type('number.integer').describe('An HTTP status code'),
                  'details?': type('unknown').describe(
                    'An optional object containing more information about the error',
                  ),
                  error: type('string').describe('An HTTP error description'),
                  id: type('string.uuid').describe(
                    'An error ID that allows you to trace the error details',
                  ),
                  'message?': type('string').describe('Descriptive text that explains the error'),
                }),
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
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    validator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
