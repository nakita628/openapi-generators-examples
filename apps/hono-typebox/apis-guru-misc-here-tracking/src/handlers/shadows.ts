import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const shadowsHandler = new Hono()
  .post(
    '/shadows/v2/batch',
    tbValidator(
      'query',
      Type.Object({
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
        appId: Type.Optional(Type.String({ minLength: 8 })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
        {
          minItems: 1,
          maxItems: 100,
          description: 'An array of trackingIds of devices',
          examples: [
            [
              'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
              'HERE-b0146d7b-2e46-4cee-bc71-6da03ba2da85',
            ],
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/shadows/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/shadows/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/shadows/v2/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shadows/v2/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ format: 'uuid' })),
        'content-length': Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          desired: Type.Object(
            {
              payload: Type.Optional(
                Type.Object(
                  {},
                  { description: 'A free format JSON object.\nThe maximum size is 1000B.\n' },
                ),
              ),
              system: Type.Optional(
                Type.Object(
                  {
                    detectOutliers: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets outlier detection on or off',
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
                              { description: 'Define position methods to be disabled' },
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
                              { description: 'Define sensors to be disabled' },
                            ),
                          ),
                        },
                        {
                          description:
                            'Tracking can be disabled and enabled by defining disableTracking object.\nIn order to disable tracking, one must at least provide the begin time of the disabling\nperiod and define either position or sensor properties one wants to disable. One can also\ndisable both position and sensors at the same time. By default tracking is enabled.\n',
                        },
                      ),
                    ),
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
                              description: 'The rate at which to sample signals in milliseconds',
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
                              { description: 'Type of single sensor logging configuration' },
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
                      Type.Boolean({ description: 'Flag that sets sensor logging on or off' }),
                    ),
                    syncGeofences: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets efficient geofencing on or off',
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
                              [Type.Literal('none'), Type.Literal('wpa2psk')],
                              { description: 'Selected security mode' },
                            ),
                            ssid: Type.String({
                              minLength: 1,
                              maxLength: 32,
                              description:
                                'Name given to a WLAN that is used by the client to access a WLAN network. Please note that the SSID is stored to the device unencrypted. Do not use secure private networks, such as Intranet, for tracker WLAN connectivity.',
                            }),
                            ssidIsHidden: Type.Optional(
                              Type.Boolean({ description: 'Flag that informs if SSID is hidden' }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        {
                          minItems: 0,
                          maxItems: 10,
                          description: 'An array of objects that holds wlan configurations',
                        },
                      ),
                    ),
                    wlanConnectivityEnabled: Type.Optional(
                      Type.Boolean({
                        description: 'A boolean value that sets wlan connectivity on or off',
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Contains values for the device configuration. HERE Tracking uses these values\nfor various application flows.\n',
                  },
                ),
              ),
            },
            { additionalProperties: false, description: 'The desired shadow of the device.\n' },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shadows/v2/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        appId: Type.Optional(Type.String({ minLength: 8 })),
        desired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reported: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
        state: Type.Union([Type.Literal('desired'), Type.Literal('reported')]),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v2/:trackingId/:state/:selector',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
        state: Type.Union([Type.Literal('desired'), Type.Literal('reported')]),
        selector: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shadows/v4',
    tbValidator(
      'query',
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
        limit: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String({ format: 'date-time' })),
        sort: Type.Optional(
          Type.String({
            pattern: '^(trackingId|reported.timestamp|desired.timestamp):(asc|desc)$',
          }),
        ),
        bbox: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= -180,
                  () => 'must be >= -180',
                ),
                (value) => Number(value) <= 180,
                () => 'must be <= 180',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 4, maxItems: 4 },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
