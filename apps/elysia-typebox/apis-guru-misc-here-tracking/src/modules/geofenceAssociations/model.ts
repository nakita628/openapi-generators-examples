import { t, type UnwrapSchema } from 'elysia'

export const GeofenceAssociationsModel = {
  getGeofenceAssociationsV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getGeofenceAssociationsV2VersionResponse200: t.Unknown(),
  getGeofenceAssociationsV2ByGeofenceIdDevicesParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesResponse200: t.Intersect(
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
        data: t.Optional(
          t.Array(
            t.Object(
              {
                appId: t.Optional(
                  t.String({
                    minLength: 8,
                    description:
                      'Virtual device application ID, only present when the device is virtual',
                  }),
                ),
                externalId: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 50,
                    description:
                      'Virtual device external ID, only present when the device is virtual',
                  }),
                ),
                trackingId: t.String({
                  minLength: 1,
                  maxLength: 50,
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                }),
              },
              { description: 'Response body contains a single device object.\n' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
    },
  ),
  getGeofenceAssociationsV2ByGeofenceIdDevicesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getGeofenceAssociationsV2ByGeofenceIdDevicesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdParams: t.Object({
    geofenceId: t.String({ format: 'uuid' }),
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteGeofenceAssociationsV2ByGeofenceIdByTrackingIdResponse404: t.Object({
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

export type GeofenceAssociationsModel = {
  [k in keyof typeof GeofenceAssociationsModel]: UnwrapSchema<(typeof GeofenceAssociationsModel)[k]>
}
