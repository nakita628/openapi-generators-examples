import { t, type UnwrapSchema } from 'elysia'

export const LargedataModel = {
  postLargedataV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postLargedataV4Body: t.Object(
    {
      description: t.Optional(
        t.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
      ),
      name: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
      ),
    },
    {
      example: { description: 'Description for my large data', name: 'My large data' },
      description: 'Data upload creation request',
    },
  ),
  postLargedataV4Response200: t.Object(
    {
      dataId: t.String({
        pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Large data object identifier',
      }),
    },
    {
      example: { dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991' },
      description: 'Response to data upload creation request',
    },
  ),
  postLargedataV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4Response404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getLargedataV4DevicesByTrackingIdMetadataQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            completedAt: t.Optional(t.Date({ description: 'Time when data upload was completed' })),
            createdAt: t.Date({ description: 'Time when data upload was created' }),
            dataId: t.String({
              pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Large data object identifier',
            }),
            description: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 1000,
                description: 'Large data object description',
              }),
            ),
            name: t.Optional(
              t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
            ),
            numberOfParts: t.Integer({ maximum: 9007199254740991, description: 'Number of parts' }),
            size: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Total size of the data in bytes',
              }),
            ),
            status: t.UnionEnum(['preparing', 'pending', 'ongoing', 'completed', 'failed'], {
              description: 'State of the data upload',
              default: undefined,
            }),
            trackingId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'ID of the device that produced this data',
            }),
          },
          {
            example: {
              completedAt: '2021-05-28T12:10:00Z',
              createdAt: '2021-05-28T11:40:00Z',
              dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
              description: 'Description for my large data',
              name: 'My large data',
              numberOfParts: 5,
              size: 10000,
              status: 'completed',
              trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            },
            description: 'Metadata for a large data object',
          },
        ),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
    },
    { additionalProperties: false },
  ),
  getLargedataV4DevicesByTrackingIdMetadataResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4DevicesByTrackingIdMetadataResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getLargedataV4VersionResponse200: t.Unknown(),
  postLargedataV4ByDataIdParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  }),
  postLargedataV4ByDataIdQuery: t.Object({
    abort: t.Optional(
      t.Boolean({
        description: 'Flag telling if the data upload should be aborted',
        default: false,
      }),
    ),
  }),
  postLargedataV4ByDataIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postLargedataV4ByDataIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4ByDataIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4ByDataIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postLargedataV4ByDataIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLargedataV4ByDataIdParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  }),
  deleteLargedataV4ByDataIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteLargedataV4ByDataIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLargedataV4ByDataIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLargedataV4ByDataIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLargedataV4ByDataIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdDataParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  }),
  getLargedataV4ByDataIdDataQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
      }),
    ),
    count: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10485760,
        description: 'Number of bytes of the data to download',
      }),
    ),
  }),
  getLargedataV4ByDataIdDataHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLargedataV4ByDataIdDataResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdDataResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdDataResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdDataResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdMetadataParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  }),
  getLargedataV4ByDataIdMetadataHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLargedataV4ByDataIdMetadataResponse200: t.Object(
    {
      completedAt: t.Optional(t.Date({ description: 'Time when data upload was completed' })),
      createdAt: t.Date({ description: 'Time when data upload was created' }),
      dataId: t.String({
        pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Large data object identifier',
      }),
      description: t.Optional(
        t.String({ minLength: 1, maxLength: 1000, description: 'Large data object description' }),
      ),
      name: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'Large data object name' }),
      ),
      numberOfParts: t.Integer({ maximum: 9007199254740991, description: 'Number of parts' }),
      size: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Total size of the data in bytes',
        }),
      ),
      status: t.UnionEnum(['preparing', 'pending', 'ongoing', 'completed', 'failed'], {
        description: 'State of the data upload',
        default: undefined,
      }),
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'ID of the device that produced this data',
      }),
    },
    {
      example: {
        completedAt: '2021-05-28T12:10:00Z',
        createdAt: '2021-05-28T11:40:00Z',
        dataId: 'DATA-08343421-e2d6-4abe-8e9a-adeb5361e991',
        description: 'Description for my large data',
        name: 'My large data',
        numberOfParts: 5,
        size: 10000,
        status: 'completed',
        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
      },
      description: 'Metadata for a large data object',
    },
  ),
  getLargedataV4ByDataIdMetadataResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdMetadataResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdMetadataResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdMetadataResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdPartsParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
  }),
  getLargedataV4ByDataIdPartsQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getLargedataV4ByDataIdPartsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLargedataV4ByDataIdPartsResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            md5: t.Optional(
              t.String({
                minLength: 32,
                maxLength: 32,
                description: 'MD5 digest of the data (hexadecimal representation)',
              }),
            ),
            partNumber: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 10000,
                description: 'Part number for a large data object',
              }),
            ),
            size: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Part size in bytes',
              }),
            ),
            status: t.Optional(
              t.UnionEnum(['pending', 'ongoing', 'completed', 'failed'], {
                description: 'State of the data part upload',
                default: undefined,
              }),
            ),
          },
          {
            example: {
              md5: 'b026324c6904b2a9cb4b88d6d61c81d1',
              partNumber: 1,
              size: 1,
              status: 'completed',
            },
            description: 'Information about uploaded part',
          },
        ),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
    },
    { additionalProperties: false },
  ),
  getLargedataV4ByDataIdPartsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdPartsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdPartsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLargedataV4ByDataIdPartsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberParams: t.Object({
    dataId: t.String({
      pattern: '^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Large data object identifier',
    }),
    partNumber: t.Integer({
      minimum: 1,
      maximum: 10000,
      description: 'Part number for a large data object',
    }),
  }),
  putLargedataV4ByDataIdPartsByPartNumberQuery: t.Object({
    md5: t.Optional(
      t.String({
        minLength: 32,
        maxLength: 32,
        description: 'MD5 digest of the data (hexadecimal representation)',
      }),
    ),
  }),
  putLargedataV4ByDataIdPartsByPartNumberHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberBody: t.Uint8Array(),
  putLargedataV4ByDataIdPartsByPartNumberResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLargedataV4ByDataIdPartsByPartNumberResponse409: t.Object({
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

export type LargedataModel = {
  [k in keyof typeof LargedataModel]: UnwrapSchema<(typeof LargedataModel)[k]>
}
