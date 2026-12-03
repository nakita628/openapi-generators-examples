import { t, type UnwrapSchema } from 'elysia'

export const BulkjobsModel = {
  getBulkjobsV4DeviceUploadsQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    type: t.Optional(
      t.UnionEnum(['create', 'delete'], {
        description: 'Type of bulk job (either `create` or `delete`)',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'], {
          description: 'Status of the bulk upload.',
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'], {
            description: 'Status of the bulk upload.',
            default: undefined,
          }),
        ),
      ]),
    ),
  }),
  getBulkjobsV4DeviceUploadsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getBulkjobsV4DeviceUploadsResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            jobId: t.String({
              pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
              description: 'Bulk upload job ID',
            }),
            status: t.UnionEnum(
              ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
              { description: 'Status of the bulk upload.', default: undefined },
            ),
            type: t.Optional(
              t.UnionEnum(['create', 'delete'], {
                description: 'Type of bulk job (either `create` or `delete`)',
                default: undefined,
              }),
            ),
          },
          { additionalProperties: false },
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
  getBulkjobsV4DeviceUploadsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    fileName: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'The name of the upload file.' }),
    ),
  }),
  postBulkjobsV4DeviceUploadsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postBulkjobsV4DeviceUploadsBody: t.Union([
    t.Array(
      t.Union([
        t.Object(
          {
            areaBased: t.Optional(
              t.Boolean({
                description:
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                default: false,
              }),
            ),
            distanceM: t.Optional(
              t.Number({
                minimum: 0,
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
              }),
            ),
            geofences: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
                maxItems: 10,
                description: 'Geofence IDs to be associated with the device',
              }),
            ),
            name: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
            rules: t.Optional(
              t.Array(
                t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
                {
                  maxItems: 10,
                  description: 'Rule or sensor rule IDs to be associated with the device',
                },
              ),
            ),
            sampleMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to sample signals in milliseconds',
              }),
            ),
            sendMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to send sample results in milliseconds',
              }),
            ),
            tags: t.Optional(
              t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
                maxItems: 10,
                description: 'Arbitrary tags to be assigned to the device',
              }),
            ),
            type: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
              }),
            ),
          },
          { additionalProperties: false, title: 'Unprovisioned device' },
        ),
        t.Object(
          {
            areaBased: t.Optional(
              t.Boolean({
                description:
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                default: false,
              }),
            ),
            deviceId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Device ID of a provisioned device',
            }),
            distanceM: t.Optional(
              t.Number({
                minimum: 0,
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
              }),
            ),
            geofences: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
                maxItems: 10,
                description: 'Geofence IDs to be associated with the device',
              }),
            ),
            name: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
            rules: t.Optional(
              t.Array(
                t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
                {
                  maxItems: 10,
                  description: 'Rule or sensor rule IDs to be associated with the device',
                },
              ),
            ),
            sampleMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to sample signals in milliseconds',
              }),
            ),
            sendMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to send sample results in milliseconds',
              }),
            ),
            tags: t.Optional(
              t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
                maxItems: 10,
                description: 'Arbitrary tags to be assigned to the device',
              }),
            ),
            type: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
              }),
            ),
          },
          { additionalProperties: false, title: 'Provisioned device' },
        ),
        t.Object(
          {
            areaBased: t.Optional(
              t.Boolean({
                description:
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                default: false,
              }),
            ),
            distanceM: t.Optional(
              t.Number({
                minimum: 0,
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
              }),
            ),
            externalId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
            geofences: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
                maxItems: 10,
                description: 'Geofence IDs to be associated with the device',
              }),
            ),
            name: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
            rules: t.Optional(
              t.Array(
                t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
                {
                  maxItems: 10,
                  description: 'Rule or sensor rule IDs to be associated with the device',
                },
              ),
            ),
            sampleMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to sample signals in milliseconds',
              }),
            ),
            sendMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to send sample results in milliseconds',
              }),
            ),
            tags: t.Optional(
              t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
                maxItems: 10,
                description: 'Arbitrary tags to be assigned to the device',
              }),
            ),
            type: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
              }),
            ),
          },
          { additionalProperties: false, title: 'Virtual device' },
        ),
        t.Object(
          {
            areaBased: t.Optional(
              t.Boolean({
                description:
                  'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                default: false,
              }),
            ),
            connectorId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the connector.',
            }),
            distanceM: t.Optional(
              t.Number({
                minimum: 0,
                description:
                  'Send an update if the device has moved farther than the specified distance in meters',
              }),
            ),
            externalDeviceId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
            geofences: t.Optional(
              t.Array(t.String({ format: 'uuid', description: 'Geofence ID' }), {
                maxItems: 10,
                description: 'Geofence IDs to be associated with the device',
              }),
            ),
            name: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'The name of the device. Must be unique within a project.',
            }),
            rules: t.Optional(
              t.Array(
                t.String({ format: 'uuid', description: 'An ID of a rule or a sensor rule' }),
                {
                  maxItems: 10,
                  description: 'Rule or sensor rule IDs to be associated with the device',
                },
              ),
            ),
            sampleMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to sample signals in milliseconds',
              }),
            ),
            sendMs: t.Optional(
              t.Number({
                minimum: 0,
                description: 'The rate at which to send sample results in milliseconds',
              }),
            ),
            tags: t.Optional(
              t.Array(t.String({ description: 'Arbitrary tag to be assigned to the device' }), {
                maxItems: 10,
                description: 'Arbitrary tags to be assigned to the device',
              }),
            ),
            type: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
              }),
            ),
          },
          { additionalProperties: false, title: 'External cloud device' },
        ),
      ]),
      { title: 'Add devices' },
    ),
    t.Array(
      t.Union([
        t.Object(
          {
            trackingId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'This is a unique ID associated with the device data in HERE Tracking.',
            }),
            unclaimOnly: t.Optional(
              t.Boolean({
                description:
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                default: false,
              }),
            ),
          },
          { additionalProperties: false, title: 'Physical devices' },
        ),
        t.Object(
          {
            externalId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Virtual device external ID, only present when the device is virtual',
            }),
            unclaimOnly: t.Optional(
              t.Boolean({
                description:
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                default: false,
              }),
            ),
          },
          { additionalProperties: false, title: 'Virtual devices' },
        ),
        t.Object(
          {
            connectorId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the connector.',
            }),
            externalDeviceId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
            removeFromConnectorOnly: t.Optional(
              t.Boolean({
                description:
                  'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                default: false,
              }),
            ),
            unclaimOnly: t.Optional(
              t.Boolean({
                description:
                  'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                default: false,
              }),
            ),
          },
          { additionalProperties: false, title: 'C2C devices' },
        ),
      ]),
      { title: 'Delete devices' },
    ),
  ]),
  postBulkjobsV4DeviceUploadsResponse202: t.Object(
    {
      jobId: t.String({
        pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
        description: 'Bulk upload job ID',
      }),
    },
    { additionalProperties: false },
  ),
  postBulkjobsV4DeviceUploadsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsResponse412: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postBulkjobsV4DeviceUploadsResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdParams: t.Object({
    jobId: t.String({
      pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Bulk upload job ID',
    }),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdBody: t.Object(
    { action: t.UnionEnum(['cancel', 'acknowledge'], { default: undefined }) },
    { additionalProperties: false },
  ),
  patchBulkjobsV4DeviceUploadsByJobIdResponse200: t.Object(
    {
      status: t.Optional(
        t.UnionEnum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'], {
          description: 'Status of the bulk upload.',
          default: undefined,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  patchBulkjobsV4DeviceUploadsByJobIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdResponse412: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  patchBulkjobsV4DeviceUploadsByJobIdResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsParams: t.Object({
    jobId: t.String({
      pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Bulk upload job ID',
    }),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            connectorId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the connector.',
              }),
            ),
            deviceId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Device ID of a provisioned device',
              }),
            ),
            deviceSecret: t.Optional(
              t.String({
                description:
                  'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
              }),
            ),
            errors: t.Optional(
              t.Array(
                t.Object(
                  {
                    code: t.Optional(
                      t.Integer({ maximum: 9007199254740991, description: 'Error code' }),
                    ),
                    details: t.Optional(t.String({ description: 'Error details' })),
                    message: t.Optional(t.String({ description: 'Error description' })),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
            externalDeviceId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the device on the external cloud.',
              }),
            ),
            externalId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Virtual device external ID, only present when the device is virtual',
              }),
            ),
            name: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'The name of the device. Must be unique within a project.',
              }),
            ),
            trackingId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
              }),
            ),
          },
          { additionalProperties: false },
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
      status: t.UnionEnum(
        ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
        { description: 'Status of the bulk upload.', default: undefined },
      ),
      type: t.Optional(
        t.UnionEnum(['create', 'delete'], {
          description: 'Type of bulk job (either `create` or `delete`)',
          default: undefined,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdResultsResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusParams: t.Object({
    jobId: t.String({
      pattern: '^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$',
      description: 'Bulk upload job ID',
    }),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse200: t.Object(
    {
      failed: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of devices for which all planned upload operations failed.',
      }),
      fileName: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'The name of the upload file.' }),
      ),
      partiallySucceeded: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of devices for which some upload operations succeeded.',
      }),
      pending: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of devices that are still waiting upload operations to be done.',
      }),
      progress: t.Number({
        minimum: 0,
        maximum: 100,
        description: 'The percentage of the job that was completed at the time of the request.',
      }),
      status: t.UnionEnum(
        ['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'],
        { description: 'Status of the bulk upload.', default: undefined },
      ),
      succeeded: t.Integer({
        maximum: 9007199254740991,
        description: 'The number of devices for which all planned upload operations succeeded.',
      }),
      total: t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of devices to be uploaded in this job.',
      }),
      type: t.Optional(
        t.UnionEnum(['create', 'delete'], {
          description: 'Type of bulk job (either `create` or `delete`)',
          default: undefined,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4DeviceUploadsByJobIdStatusResponse429: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getBulkjobsV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getBulkjobsV4VersionResponse200: t.Unknown(),
} as const

export type BulkjobsModel = {
  [k in keyof typeof BulkjobsModel]: UnwrapSchema<(typeof BulkjobsModel)[k]>
}
