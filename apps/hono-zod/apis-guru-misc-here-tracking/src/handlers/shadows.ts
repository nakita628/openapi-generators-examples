import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    sValidator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
          .exactOptional(),
        appId: z.string().min(8).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
            }),
        )
        .min(1)
        .max(100)
        .meta({
          description: 'An array of trackingIds of devices',
          examples: [
            [
              'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
            ],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shadows/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/shadows/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.uuid().exactOptional(),
        'content-length': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        ),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        desired: z
          .strictObject({
            payload: z
              .object({})
              .meta({ description: 'A free format JSON object.\nThe maximum size is 1000B.\n' })
              .exactOptional(),
            system: z
              .strictObject({
                detectOutliers: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets outlier detection on or off' })
                  .exactOptional(),
                disableTracking: z
                  .object({
                    periods: z
                      .array(
                        z.object({
                          begin: z
                            .int()
                            .min(2)
                            .max(4102448400000)
                            .meta({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                            })
                            .exactOptional(),
                          end: z
                            .int()
                            .min(2)
                            .max(4102448400000)
                            .meta({
                              description:
                                'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                            })
                            .exactOptional(),
                        }),
                      )
                      .min(0)
                      .max(1)
                      .meta({
                        description:
                          'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                      })
                      .exactOptional(),
                    position: z
                      .xor([
                        z
                          .literal('all')
                          .meta({
                            description:
                              'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                          }),
                        z
                          .array(
                            z
                              .enum([
                                'bt',
                                'country',
                                'gsm',
                                'wcdma',
                                'tdscdma',
                                'lte',
                                'cdma',
                                'wlan',
                                'gps',
                              ])
                              .meta({
                                description:
                                  'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                              }),
                          )
                          .min(1),
                        z
                          .literal('')
                          .meta({
                            description:
                              'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                          }),
                      ])
                      .meta({ description: 'Define position methods to be disabled' })
                      .exactOptional(),
                    sensors: z
                      .xor([
                        z
                          .literal('all')
                          .meta({
                            description:
                              'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                          }),
                        z
                          .array(
                            z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                              }),
                          )
                          .min(1),
                        z
                          .literal('')
                          .meta({
                            description:
                              'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                          }),
                      ])
                      .meta({ description: 'Define sensors to be disabled' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                  })
                  .exactOptional(),
                rate: z
                  .object({
                    distanceM: z
                      .number()
                      .min(0)
                      .meta({
                        description:
                          'Send an update if the device has moved farther than the specified distance in meters',
                      })
                      .exactOptional(),
                    sampleMs: z
                      .number()
                      .min(0)
                      .meta({ description: 'The rate at which to sample signals in milliseconds' })
                      .exactOptional(),
                    sendMs: z
                      .number()
                      .min(0)
                      .meta({
                        description: 'The rate at which to send sample results in milliseconds',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'This can be used to specify the rates at which the device performs certain tasks.',
                  })
                  .exactOptional(),
                sensorLoggingConfigurations: z
                  .array(
                    z.strictObject({
                      samplingFrequency: z
                        .number()
                        .min(1)
                        .meta({
                          description:
                            'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                        })
                        .exactOptional(),
                      type: z
                        .enum(['acceleration', 'pressure', 'temperature', 'humidity', 'gnss'])
                        .meta({ description: 'Type of single sensor logging configuration' }),
                    }),
                  )
                  .min(0)
                  .max(5)
                  .meta({
                    description: 'An array of objects that holds sensor logging configurations',
                  })
                  .exactOptional(),
                sensorLoggingEnabled: z
                  .boolean()
                  .meta({ description: 'Flag that sets sensor logging on or off' })
                  .exactOptional(),
                syncGeofences: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets efficient geofencing on or off' })
                  .exactOptional(),
                wlanConfigurations: z
                  .array(
                    z.strictObject({
                      password: z
                        .string()
                        .min(8)
                        .max(63)
                        .meta({
                          description:
                            "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                        })
                        .exactOptional(),
                      securityMode: z
                        .enum(['none', 'wpa2psk'])
                        .meta({ description: 'Selected security mode' }),
                      ssid: z
                        .string()
                        .min(1)
                        .max(32)
                        .meta({
                          description:
                            'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                        }),
                      ssidIsHidden: z
                        .boolean()
                        .meta({ description: 'Flag that informs if SSID is hidden' })
                        .exactOptional(),
                    }),
                  )
                  .min(0)
                  .max(10)
                  .meta({ description: 'An array of objects that holds wlan configurations' })
                  .exactOptional(),
                wlanConnectivityEnabled: z
                  .boolean()
                  .meta({ description: 'A boolean value that sets wlan connectivity on or off' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'The desired shadow of the device.\n' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
        desired: z.stringbool().default(true).exactOptional(),
        reported: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        state: z.enum(['desired', 'reported']),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
        state: z.enum(['desired', 'reported']),
        selector: z.string(),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v4',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z
          .string()
          .regex(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/)
          .exactOptional(),
        bbox: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(-180).max(180),
                  )
                  .meta({
                    description: 'Latitude and longitude of Northwest and Southeast corners.',
                  }),
              )
              .length(4),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
