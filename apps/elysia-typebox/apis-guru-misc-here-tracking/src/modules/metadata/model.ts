import { t, type UnwrapSchema } from 'elysia'

export const MetadataModel = {
  postMetadataV2DevicesBatchQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  postMetadataV2DevicesBatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postMetadataV2DevicesBatchBody: t.Array(
    t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
    {
      example: [
        'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
        'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
      ],
    },
  ),
  postMetadataV2DevicesBatchResponse200: t.Intersect([
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Array(
        t.Object(
          {
            data: t.Object(
              {},
              { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
            ),
            id: t.String({
              minLength: 1,
              maxLength: 50,
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ]),
  postMetadataV2DevicesBatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2DevicesBatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2DevicesBatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2DevicesBatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2DevicesByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  getMetadataV2DevicesByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  getMetadataV2DevicesByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getMetadataV2DevicesByTrackingIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    },
    { additionalProperties: false },
  ),
  getMetadataV2DevicesByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2DevicesByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2DevicesByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2DevicesByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2DevicesByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  putMetadataV2DevicesByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putMetadataV2DevicesByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putMetadataV2DevicesByTrackingIdBody: t.Object({}),
  putMetadataV2DevicesByTrackingIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
      }),
    },
    { additionalProperties: false },
  ),
  putMetadataV2DevicesByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2DevicesByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2DevicesByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2DevicesByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2DevicesByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
    }),
  }),
  deleteMetadataV2DevicesByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteMetadataV2DevicesByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteMetadataV2DevicesByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2DevicesByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2DevicesByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2DevicesByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2GeofencesBatchQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  postMetadataV2GeofencesBatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postMetadataV2GeofencesBatchBody: t.Array(
    t.String({ format: 'uuid', description: 'Geofence ID' }),
    { example: ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'] },
  ),
  postMetadataV2GeofencesBatchResponse200: t.Intersect([
    t.Object({
      count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of items in the response.',
          default: 100,
        }),
      ),
      pageToken: t.Optional(
        t.String({
          description: 'A token that can be used to retrieve the next page of the response.',
        }),
      ),
    }),
    t.Object({
      data: t.Array(
        t.Object(
          {
            data: t.Object(
              {},
              { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
            ),
            id: t.String({ format: 'uuid', description: 'Geofence ID' }),
          },
          { additionalProperties: false },
        ),
      ),
    }),
  ]),
  postMetadataV2GeofencesBatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2GeofencesBatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2GeofencesBatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2GeofencesBatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2GeofencesByGeofenceIdParams: t.Object({ geofenceId: t.String({ format: 'uuid' }) }),
  getMetadataV2GeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getMetadataV2GeofencesByGeofenceIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({ format: 'uuid', description: 'Geofence ID' }),
    },
    { additionalProperties: false },
  ),
  getMetadataV2GeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2GeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2GeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2GeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2GeofencesByGeofenceIdParams: t.Object({ geofenceId: t.String({ format: 'uuid' }) }),
  putMetadataV2GeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putMetadataV2GeofencesByGeofenceIdBody: t.Object({}),
  putMetadataV2GeofencesByGeofenceIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({ format: 'uuid', description: 'Geofence ID' }),
    },
    { additionalProperties: false },
  ),
  putMetadataV2GeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2GeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2GeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2GeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2GeofencesByGeofenceIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
  }),
  deleteMetadataV2GeofencesByGeofenceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteMetadataV2GeofencesByGeofenceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2GeofencesByGeofenceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2GeofencesByGeofenceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2GeofencesByGeofenceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  postMetadataV2SensorRulesBatchQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  postMetadataV2SensorRulesBatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postMetadataV2SensorRulesBatchBody: t.Array(
    t.String({ format: 'uuid', description: 'Sensor rule ID' }),
    { example: ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'] },
  ),
  postMetadataV2SensorRulesBatchResponse200: t.Intersect(
    [
      t.Object({
        count: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 100,
            description: 'The number of items in the response.',
            default: 100,
          }),
        ),
        pageToken: t.Optional(
          t.String({
            description: 'A token that can be used to retrieve the next page of the response.',
          }),
        ),
      }),
      t.Object({
        data: t.Array(
          t.Object(
            {
              data: t.Object(
                {},
                { example: { priority: 'high' }, description: 'Metadata JSON object\n' },
              ),
              id: t.String({ format: 'uuid', description: 'Sensor rule ID' }),
            },
            { additionalProperties: false },
          ),
        ),
      }),
    ],
    {
      example: {
        count: 2,
        data: [
          { data: { blob: 'SEVSRSBUcmFja2luZw==' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
          { data: { externalId: 'EXT-1234' }, id: '3b10404d-4e9e-456b-b262-5e98dd39d9c3' },
        ],
        pageToken: '018ffffea253d64ba',
      },
    },
  ),
  postMetadataV2SensorRulesBatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2SensorRulesBatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2SensorRulesBatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postMetadataV2SensorRulesBatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2SensorRulesBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getMetadataV2SensorRulesBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getMetadataV2SensorRulesBySensorRuleIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({ format: 'uuid', description: 'Sensor rule ID' }),
    },
    { additionalProperties: false },
  ),
  getMetadataV2SensorRulesBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2SensorRulesBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2SensorRulesBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2SensorRulesBySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2SensorRulesBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  putMetadataV2SensorRulesBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putMetadataV2SensorRulesBySensorRuleIdBody: t.Object({}),
  putMetadataV2SensorRulesBySensorRuleIdResponse200: t.Object(
    {
      data: t.Object({}, { example: { priority: 'high' }, description: 'Metadata JSON object\n' }),
      id: t.String({ format: 'uuid', description: 'Sensor rule ID' }),
    },
    { additionalProperties: false },
  ),
  putMetadataV2SensorRulesBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2SensorRulesBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2SensorRulesBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putMetadataV2SensorRulesBySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteMetadataV2SensorRulesBySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getMetadataV2VersionResponse200: t.Unknown(),
} as const

export type MetadataModel = {
  [k in keyof typeof MetadataModel]: UnwrapSchema<(typeof MetadataModel)[k]>
}
