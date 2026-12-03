import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
          ),
          appId: v.pipe(v.string(), v.minCodePoints(8)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
              v.description(
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
        v.description('An array of trackingIds of devices'),
        v.metadata({
          examples: [
            [
              'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
            ],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shadows/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/shadows/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    sValidator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'content-length': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      }),
    ),
    sValidator(
      'json',
      v.strictObject({
        desired: v.pipe(
          v.partial(
            v.strictObject({
              payload: v.pipe(
                v.object({}),
                v.description('A free format JSON object.\nThe maximum size is 1000B.\n'),
              ),
              system: v.pipe(
                v.partial(
                  v.strictObject({
                    detectOutliers: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets outlier detection on or off'),
                    ),
                    disableTracking: v.pipe(
                      v.partial(
                        v.object({
                          periods: v.pipe(
                            v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    begin: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nBegin time of the tracking disabling period.\n\nBegin must be smaller than end. Begin must be greater or equal to current time.\nBegin can be set without end. If there exists already end time which is earlier\nthan given new begin time, the existing end time will be deleted.\n',
                                      ),
                                    ),
                                    end: v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.integer(),
                                        v.minValue(2),
                                        v.maxValue(4102448400000),
                                      ),
                                      v.description(
                                        'Milliseconds elapsed since 1 January 1970 00:00:00 UTC\n\nEnd time of the tracking disabling period.\n\nEnd must be greater than begin. End must be greater or equal to current time.\nEnd can be set without begin if begin is already set.\n',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.minLength(0),
                              v.maxLength(1),
                            ),
                            v.description(
                              'Define begin and end of the disabling period. All trace points with timestamp that falls between begin and end times will be disabled according to the settings defined in the position and sensors properties.\n',
                            ),
                          ),
                          position: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All positioning data the device sends will be removed before further processing. No geofence and location events will be generated\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'bt',
                                      'country',
                                      'gsm',
                                      'wcdma',
                                      'tdscdma',
                                      'lte',
                                      'cdma',
                                      'wlan',
                                      'gps',
                                    ]),
                                    v.description(
                                      'The items specified in the position array will be removed from the ingestion scan object before further processing. Position may be resolved by the remaining scan properties. Some geofence and location events may be generated.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the position property empty string, all positioning data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define position methods to be disabled'),
                          ),
                          sensors: v.pipe(
                            v.union([
                              v.pipe(
                                v.literal('all'),
                                v.description(
                                  'All sensor data the device sends will be removed before further processing. No sensor events will be generated.\n',
                                ),
                              ),
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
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
                                    v.description(
                                      'The items specified in the sensors array will be removed from the ingestion system.reportedSensorData object before further processing. Sensor events will not be generated for the disabled sensors.\n',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                              v.pipe(
                                v.literal(''),
                                v.description(
                                  'By setting the sensors property empty string, all sensors data will be re-enabled during the disabling period.\n',
                                ),
                              ),
                            ]),
                            v.description('Define sensors to be disabled'),
                          ),
                        }),
                      ),
                      v.description(
                        'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                      ),
                    ),
                    rate: v.pipe(
                      v.partial(
                        v.object({
                          distanceM: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'Send an update if the device has moved farther than the specified distance in meters',
                            ),
                          ),
                          sampleMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description('The rate at which to sample signals in milliseconds'),
                          ),
                          sendMs: v.pipe(
                            v.pipe(v.number(), v.minValue(0)),
                            v.description(
                              'The rate at which to send sample results in milliseconds',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'This can be used to specify the rates at which the device performs certain tasks.',
                      ),
                    ),
                    sensorLoggingConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            samplingFrequency: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.minValue(1)),
                                v.description(
                                  'Sampling frequrency of single sensor loggin configuration (in milliseconds)',
                                ),
                              ),
                            ),
                            type: v.pipe(
                              v.picklist([
                                'acceleration',
                                'pressure',
                                'temperature',
                                'humidity',
                                'gnss',
                              ]),
                              v.description('Type of single sensor logging configuration'),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(5),
                      ),
                      v.description('An array of objects that holds sensor logging configurations'),
                    ),
                    sensorLoggingEnabled: v.pipe(
                      v.boolean(),
                      v.description('Flag that sets sensor logging on or off'),
                    ),
                    syncGeofences: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets efficient geofencing on or off'),
                    ),
                    wlanConfigurations: v.pipe(
                      v.pipe(
                        v.array(
                          v.strictObject({
                            password: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(63)),
                                v.description(
                                  "WLAN password. Please note that the password is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity. Password is required if security mode is other then 'none'.",
                                ),
                              ),
                            ),
                            securityMode: v.pipe(
                              v.picklist(['none', 'wpa2psk']),
                              v.description('Selected security mode'),
                            ),
                            ssid: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
                              v.description(
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                              ),
                            ),
                            ssidIsHidden: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Flag that informs if SSID is hidden'),
                              ),
                            ),
                          }),
                        ),
                        v.minLength(0),
                        v.maxLength(10),
                      ),
                      v.description('An array of objects that holds wlan configurations'),
                    ),
                    wlanConnectivityEnabled: v.pipe(
                      v.boolean(),
                      v.description('A boolean value that sets wlan connectivity on or off'),
                    ),
                  }),
                ),
                v.description(
                  'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
                ),
              ),
            }),
          ),
          v.description('The desired shadow of the device.\n'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shadows/v2/:trackingId',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        appId: v.optional(v.pipe(v.string(), v.minCodePoints(8))),
        desired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        reported: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        state: v.picklist(['desired', 'reported']),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    sValidator(
      'param',
      v.object({
        trackingId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description(
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          ),
        ),
        state: v.picklist(['desired', 'reported']),
        selector: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ appId: v.pipe(v.string(), v.minCodePoints(8)) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v4',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$/),
          ),
        ),
        bbox: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(-180),
                  v.maxValue(180),
                ),
                v.description('Latitude and longitude of Northwest and Southeast corners.'),
              ),
            ),
            v.length(4),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
