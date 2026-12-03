import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  getLabelsV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getLabelsV4VersionResponse200: t.Unknown(),
  getLabelsV4ByResourceTypeParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
  }),
  getLabelsV4ByResourceTypeQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    labels: t.Optional(t.ObjectString({})),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    fields: t.Optional(t.Array(t.String())),
  }),
  getLabelsV4ByResourceTypeHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLabelsV4ByResourceTypeResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object({
          labels: t.Optional(
            t.Object({}, { description: 'An object containing label key-value pairs.' }),
          ),
          resourceId: t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
          }),
          resourceType: t.Optional(
            t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
              description: 'The resource type, for example "device", "geofence".',
              default: undefined,
            }),
          ),
        }),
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
  getLabelsV4ByResourceTypeResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
  }),
  getLabelsV4ByResourceTypeKeysQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  getLabelsV4ByResourceTypeKeysHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLabelsV4ByResourceTypeKeysResponse200: t.Object({
    keys: t.Array(t.String({ minLength: 1, maxLength: 50, description: 'The label keys' })),
  }),
  getLabelsV4ByResourceTypeKeysResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    key: t.String({ minLength: 1, maxLength: 50 }),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesResponse200: t.Object({
    values: t.Array(t.String({ minLength: 1, maxLength: 50, description: 'The label values' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeKeysByKeyValuesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeByResourceIdParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  getLabelsV4ByResourceTypeByResourceIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    fields: t.Optional(t.Array(t.String())),
  }),
  getLabelsV4ByResourceTypeByResourceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getLabelsV4ByResourceTypeByResourceIdResponse200: t.Object({
    labels: t.Optional(
      t.Object({}, { description: 'An object containing label key-value pairs.' }),
    ),
    resourceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
    }),
    resourceType: t.Optional(
      t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
        description: 'The resource type, for example "device", "geofence".',
        default: undefined,
      }),
    ),
  }),
  getLabelsV4ByResourceTypeByResourceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeByResourceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeByResourceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getLabelsV4ByResourceTypeByResourceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchBody: t.Object({
    labels: t.Object(
      {},
      {
        description:
          'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
      },
    ),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse201: t.Object({
    labels: t.Optional(
      t.Object({}, { description: 'An object containing label key-value pairs.' }),
    ),
    resourceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
    }),
    resourceType: t.Optional(
      t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
        description: 'The resource type, for example "device", "geofence".',
        default: undefined,
      }),
    ),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdBatchResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
    key: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
    key: t.String({ minLength: 1, maxLength: 50 }),
    value: t.String({ minLength: 1, maxLength: 50 }),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse201: t.Object({
    labels: t.Optional(
      t.Object({}, { description: 'An object containing label key-value pairs.' }),
    ),
    resourceId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'The resource ID, for example `trackingId`, `externalId`, `geofenceId`, etc.\n',
    }),
    resourceType: t.Optional(
      t.UnionEnum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'], {
        description: 'The resource type, for example "device", "geofence".',
        default: undefined,
      }),
    ),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
    resourceId: t.String({ minLength: 1, maxLength: 50 }),
    key: t.String({ minLength: 1, maxLength: 50 }),
    value: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteLabelsV4ByResourceTypeByResourceIdByKeyByValueResponse404: t.Object({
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

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }
