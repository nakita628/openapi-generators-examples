import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    sValidator(
      'query',
      type({
        'after?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe(
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 100'))
        .describe('An array of trackingIds of devices'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shadows/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/shadows/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shadows/v2/:trackingId',
    sValidator(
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
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shadows/v2/:trackingId',
    sValidator(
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
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-request-id?': 'string.uuid',
        'content-length': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
      }),
    ),
    sValidator(
      'json',
      type({
        desired: type({
          'payload?': type({}).describe('A free format JSON object.\nThe maximum size is 1000B.\n'),
          'system?': type({
            'detectOutliers?': type('boolean').describe(
              'A boolean value that sets outlier detection on or off',
            ),
            'disableTracking?': type({
              'periods?': type(
                type(
                  type({
                    'begin?': type(
                      'number.integer >= 2 & number.integer <= 4102448400000',
                    ).describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                    ),
                    'end?': type('number.integer >= 2 & number.integer <= 4102448400000').describe(
                      'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                    ),
                  }),
                ).array(),
              )
                .and(type('0 <= unknown[] <= 1'))
                .describe(
                  'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                ),
              'position?': type(
                type(
                  type("'all'").describe(
                    'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                  ),
                ).or(
                  type(
                    type(
                      type(
                        "'bt' | 'country' | 'gsm' | 'wcdma' | 'tdscdma' | 'lte' | 'cdma' | 'wlan' | 'gps'",
                      ).describe(
                        'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                      ),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                ),
              )
                .or(
                  type("''").describe(
                    'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                  ),
                )
                .describe('Define position methods to be disabled'),
              'sensors?': type(
                type(
                  type("'all'").describe(
                    'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                  ),
                ).or(
                  type(
                    type(
                      type(
                        "'accelerationG' | 'deviceIsAttached' | 'deviceIsStationary' | 'batteryIsCharging' | 'batteryLevel' | 'pressureHpa' | 'relativeHumidity' | 'deviceIsTampered' | 'temperatureC' | 'tiltDegree'",
                      ).describe(
                        'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                      ),
                    ).array(),
                  ).and(type('unknown[] >= 1')),
                ),
              )
                .or(
                  type("''").describe(
                    'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                  ),
                )
                .describe('Define sensors to be disabled'),
            }).describe(
              'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
            ),
            'rate?': type({
              'distanceM?': type('number >= 0').describe(
                'Send an update if the device has moved farther than the specified distance in meters',
              ),
              'sampleMs?': type('number >= 0').describe(
                'The rate at which to sample signals in milliseconds',
              ),
              'sendMs?': type('number >= 0').describe(
                'The rate at which to send sample results in milliseconds',
              ),
            }).describe(
              'This can be used to specify the rates at which the device performs certain tasks.',
            ),
            'sensorLoggingConfigurations?': type(
              type(
                type({
                  'samplingFrequency?': type('number >= 1').describe(
                    'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                  ),
                  type: type(
                    "'acceleration' | 'pressure' | 'temperature' | 'humidity' | 'gnss'",
                  ).describe('Type of single sensor logging configuration'),
                  '+': 'reject',
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 5'))
              .describe('An array of objects that holds sensor logging configurations'),
            'sensorLoggingEnabled?': type('boolean').describe(
              'Flag that sets sensor logging on or off',
            ),
            'syncGeofences?': type('boolean').describe(
              'A boolean value that sets efficient geofencing on or off',
            ),
            'wlanConfigurations?': type(
              type(
                type({
                  'password?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
                    )
                    .describe(
                      "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                    ),
                  securityMode: type("'none' | 'wpa2psk'").describe('Selected security mode'),
                  ssid: type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    )
                    .describe(
                      'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                    ),
                  'ssidIsHidden?': type('boolean').describe('Flag that informs if SSID is hidden'),
                  '+': 'reject',
                }),
              ).array(),
            )
              .and(type('0 <= unknown[] <= 10'))
              .describe('An array of objects that holds wlan configurations'),
            'wlanConnectivityEnabled?': type('boolean').describe(
              'A boolean value that sets wlan connectivity on or off',
            ),
            '+': 'reject',
          }).describe(
            'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
          ),
          '+': 'reject',
        }).describe('The desired shadow of the device.\n'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shadows/v2/:trackingId',
    sValidator(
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
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
        'desired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reported?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        state: "'desired' | 'reported'",
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    sValidator(
      'param',
      type({
        trackingId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        state: "'desired' | 'reported'",
        selector: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'appId?': type('string').narrow(
          (data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v4',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sort?': type('string').and(
          /^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/,
        ),
        'bbox?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= -180 & number <= 180')
                .describe('Latitude and longitude of Northwest and Southeast corners.'),
            ).array(),
          ).and(type('unknown[] == 4')),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
