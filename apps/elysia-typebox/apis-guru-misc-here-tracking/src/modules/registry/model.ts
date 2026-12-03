import { t, type UnwrapSchema } from 'elysia'

export const RegistryModel = {
  getRegistryV2DevicesByDeviceOrExternalIdParams: t.Object({
    deviceOrExternalId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Device ID of a provisioned device',
    }),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdResponse200: t.Object(
    {
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    },
    {
      additionalProperties: false,
      example: { trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' },
    },
  ),
  getRegistryV2DevicesByDeviceOrExternalIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2DevicesByDeviceOrExternalIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdParams: t.Object({
    deviceOrExternalId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Device ID of a provisioned device',
    }),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdBody: t.Object({
    ownerAppId: t.Optional(
      t.String({
        minLength: 8,
        description:
          "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
      }),
    ),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdResponse200: t.Object(
    {
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    },
    {
      additionalProperties: false,
      example: { trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' },
    },
  ),
  putRegistryV2DevicesByDeviceOrExternalIdResponse201: t.Object(
    {
      trackingId: t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
      }),
    },
    {
      additionalProperties: false,
      example: { trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6' },
    },
  ),
  putRegistryV2DevicesByDeviceOrExternalIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRegistryV2DevicesByDeviceOrExternalIdResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdParams: t.Object({
    deviceOrExternalId: t.String({
      minLength: 1,
      maxLength: 50,
      description: 'Device ID of a provisioned device',
    }),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdQuery: t.Object({
    appId: t.Optional(t.String({ minLength: 8 })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2DevicesByDeviceOrExternalIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getRegistryV2LicensesQuery: t.Object({
    startIndex: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Start of returned block from a list. Default 0.',
        default: 0,
      }),
    ),
    endIndex: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'End of returned block from a list. Default 100.',
        default: 100,
      }),
    ),
    projectIds: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        }),
        t.Array(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
          { minItems: 1, maxItems: 20, uniqueItems: true, description: 'Project id list' },
        ),
      ]),
    ),
    projectTypes: t.Optional(
      t.Union([
        t.UnionEnum(['indoor', 'tracking', 'trackingAzure', 'lastmile'], {
          description: 'Project type',
          default: undefined,
        }),
        t.Array(
          t.UnionEnum(['indoor', 'tracking', 'trackingAzure', 'lastmile'], {
            description: 'Project type',
            default: undefined,
          }),
          { minItems: 1, maxItems: 4, uniqueItems: true, description: 'Project types array' },
        ),
      ]),
    ),
  }),
  getRegistryV2LicensesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2LicensesResponse200: t.Object({
    end: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'End of returned block from a list. Default 100.',
      default: 100,
    }),
    licenses: t.Array(
      t.Object({
        appId: t.Optional(t.String({ minLength: 8, description: 'A project application id.' })),
        expired: t.Optional(t.Boolean({ description: 'True if a license has expired.' })),
        expiryDate: t.Optional(t.String({ description: 'A license expiration date.' })),
        features: t.Optional(
          t.Array(t.String(), { description: 'Features supported by the license plan.' }),
        ),
        projectDescription: t.Optional(
          t.String({ minLength: 1, maxLength: 250, description: 'Project description' }),
        ),
        projectHrn: t.Optional(t.String({ pattern: '^hrn:here.*$', description: 'Project HRN' })),
        projectId: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        projectName: t.Optional(
          t.String({ minLength: 1, maxLength: 50, description: 'Project name' }),
        ),
        quota: t.Optional(
          t.Object({
            provisioning: t.Optional(
              t.Number({ description: 'The number of devices that can still be provisioned.' }),
            ),
          }),
        ),
        realm: t.Optional(t.String({ description: 'Platform application realm.' })),
        type: t.Optional(
          t.UnionEnum(['evaluation', 'commercial', 'platformApp', 'platform'], {
            description: 'A license type.',
            default: undefined,
          }),
        ),
      }),
      { description: 'Developer plan licenses for HERE Tracking' },
    ),
    start: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Start of returned block from a list. Default 0.',
      default: 0,
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of elements that can be received with current query.',
      default: 0,
    }),
  }),
  getRegistryV2LicensesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2LicensesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2LicensesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2LicensesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2VersionResponse200: t.Unknown(),
  getRegistryV2ByTrackingIdDevicesParams: t.Object({ trackingId: t.String({ minLength: 8 }) }),
  getRegistryV2ByTrackingIdDevicesQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getRegistryV2ByTrackingIdDevicesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2ByTrackingIdDevicesResponse200: t.Intersect(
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
              appId: t.Optional(
                t.String({
                  description:
                    'Virtual device application ID, only present when the device is virtual',
                }),
              ),
              deviceId: t.String({ description: 'The provisioned device ID' }),
              externalId: t.Optional(
                t.String({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              ),
              timestamp: t.Integer({
                maximum: 9007199254740991,
                description:
                  'Provisioning time in milliseconds elapsed since 1 January 1970 00:00:00 UTC.',
              }),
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
          { deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456', timestamp: 1548143359339 },
          {
            appId: 'jJHUjhytyGJHJFtftgHG',
            deviceId: 'VRDE-40e87f34-59b9-4bd9-827f-f8ff5a8210e8',
            externalId: 'my-device-1',
            timestamp: 1548143359340,
          },
        ],
        pageToken: '027ffffea253d79fc',
      },
    },
  ),
  getRegistryV2ByTrackingIdDevicesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdDevicesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdDevicesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdDevicesParams: t.Object({ trackingId: t.String({ minLength: 8 }) }),
  postRegistryV2ByTrackingIdDevicesQuery: t.Object({
    autoclaim: t.Optional(t.Boolean({ default: false })),
  }),
  postRegistryV2ByTrackingIdDevicesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postRegistryV2ByTrackingIdDevicesBody: t.Union([
    t.Object(
      {
        count: t.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Number of device credentials requested',
        }),
      },
      { example: { count: 10 } },
    ),
    t.Object(
      {
        devices: t.Array(
          t.Object({
            id: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'The external ID for the device',
              }),
            ),
          }),
          { minItems: 1, maxItems: 100 },
        ),
      },
      { example: { devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] } },
    ),
  ]),
  postRegistryV2ByTrackingIdDevicesResponse202: t.Object(
    {
      jobId: t.String({
        format: 'uuid',
        description: 'The batch job ID, needed for subsequent requests. Valid for 24 hours.',
      }),
    },
    { additionalProperties: false, example: { jobId: '344a17a4-1b19-4420-bb6f-8400b87071fd' } },
  ),
  postRegistryV2ByTrackingIdDevicesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdDevicesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdDevicesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdDevicesResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getRegistryV2ByTrackingIdLicenseCountParams: t.Object({ trackingId: t.String({ minLength: 8 }) }),
  getRegistryV2ByTrackingIdLicenseCountHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2ByTrackingIdLicenseCountResponse200: t.Object(
    {
      count: t.Number({
        minimum: 0,
        description: 'The number of created device licenses for given `appId`',
      }),
      updatedAt: t.String({ description: 'Timestamp of the last `count` update' }),
    },
    {
      additionalProperties: false,
      example: { count: 1337, updatedAt: '2018-04-03T12:08:56.501Z' },
    },
  ),
  getRegistryV2ByTrackingIdLicenseCountResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdLicenseCountResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdLicenseCountResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdLicenseCountResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  postRegistryV2ByTrackingIdOneDeviceParams: t.Object({ trackingId: t.String({ minLength: 8 }) }),
  postRegistryV2ByTrackingIdOneDeviceQuery: t.Object({
    autoclaim: t.Optional(t.Boolean({ default: false })),
  }),
  postRegistryV2ByTrackingIdOneDeviceHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postRegistryV2ByTrackingIdOneDeviceResponse201: t.Object(
    {
      deviceId: t.String({ description: 'A newly created device ID.' }),
      deviceSecret: t.Optional(
        t.String({
          description:
            'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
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
    {
      additionalProperties: false,
      example: {
        deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
        deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
        trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
      },
      description: 'A JSON object containing the newly created device credentials',
    },
  ),
  postRegistryV2ByTrackingIdOneDeviceResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdOneDeviceResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdOneDeviceResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV2ByTrackingIdOneDeviceResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getRegistryV2ByTrackingIdResultsParams: t.Object({ trackingId: t.String({ format: 'uuid' }) }),
  getRegistryV2ByTrackingIdResultsQuery: t.Object({
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getRegistryV2ByTrackingIdResultsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2ByTrackingIdResultsResponse200: t.Intersect(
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
                deviceId: t.String({
                  description:
                    'A newly created device ID. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                }),
                deviceSecret: t.Optional(
                  t.String({
                    description:
                      'A newly created device secret. A physical device license is a `deviceId` and `deviceSecret` credential pair.',
                  }),
                ),
                externalId: t.Optional(
                  t.String({
                    description:
                      'Virtual device external ID, only present when provisioning virtual devices.',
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
              {
                additionalProperties: false,
                example: {
                  deviceId: '4cdafa38-fdf9-474c-8eb3-72ea276a163a',
                  deviceSecret: 'AGIhZGmU1jJS-H1ZfAZuh5U9cswyqquWVrbOKGwKN9s',
                  trackingId: 'HERE-6da0f871-b4eb-4800-90e6-4bae86a788d6',
                },
                description: 'A JSON object containing the newly created device credentials',
              },
            ),
          ),
        ),
        errors: t.Optional(
          t.Array(
            t.Object({
              error: t.Optional(
                t.Object(
                  {
                    code: t.Integer({
                      maximum: 9007199254740991,
                      description: 'An HTTP status code',
                    }),
                    details: t.Optional(t.Unknown()),
                    error: t.String({ description: 'An HTTP error description' }),
                    id: t.String({
                      format: 'uuid',
                      description: 'An error ID that allows you to trace the error details',
                    }),
                    message: t.Optional(
                      t.String({ description: 'Descriptive text that explains the error' }),
                    ),
                  },
                  {
                    example: [
                      {
                        code: 401,
                        details: { hereErrorCode: 401306 },
                        error: 'Unauthorized',
                        id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
                        message:
                          'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
                      },
                    ],
                  },
                ),
              ),
              id: t.Optional(
                t.String({ description: 'ID for the device to which error occurred' }),
              ),
            }),
          ),
        ),
      }),
    ],
    {
      example: {
        count: 3,
        data: [
          {
            deviceId: 'd34d8c7f-6bd5-496a-adef-7bf2395aa456',
            deviceSecret: 'qerjpsdujnewppqnqefvli',
          },
          {
            deviceId: 'c6a22c91-c185-474c-9970-5eea445d92ac',
            deviceSecret: 'xvbnm,do0e,md;ffgdsle,d',
          },
        ],
        errors: [
          {
            error: {
              code: 500,
              error: 'Internal Server Error',
              id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
            },
            id: 'my-device',
          },
        ],
        pageToken: '027ffffea253d79fc',
      },
    },
  ),
  getRegistryV2ByTrackingIdResultsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResultsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResultsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResultsResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getRegistryV2ByTrackingIdStatusParams: t.Object({ trackingId: t.String({ format: 'uuid' }) }),
  getRegistryV2ByTrackingIdStatusHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2ByTrackingIdStatusResponse200: t.Object(
    {
      percent: t.Number({
        minimum: 0,
        maximum: 100,
        description: 'The percentage of the job that was completed at the time of the request.',
      }),
      status: t.UnionEnum(['started', 'complete'], {
        description:
          'The status of the batch job. When the job status is `complete`, use the `/registry/v2/{jobId}/results` endpoint to get the device licenses',
        default: undefined,
      }),
    },
    { additionalProperties: false, example: { percent: 10, status: 'started' } },
  ),
  getRegistryV2ByTrackingIdStatusResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdStatusResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdStatusResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdStatusResponse404: t.Object(
    {
      code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
      details: t.Optional(t.Unknown()),
      error: t.String({ description: 'An HTTP error description' }),
      id: t.String({
        format: 'uuid',
        description: 'An error ID that allows you to trace the error details',
      }),
      message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
    },
    {
      example: [
        {
          code: 401,
          details: { hereErrorCode: 401306 },
          error: 'Unauthorized',
          id: '5771b3d4-95ae-4959-ac63-fbaa3d5d06ee',
          message:
            'Invalid Authorization, the request lacks valid authentication credentials for the target resource.',
        },
      ],
    },
  ),
  getRegistryV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  getRegistryV2ByTrackingIdQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  getRegistryV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getRegistryV2ByTrackingIdResponse200: t.Object({
    deviceId: t.Optional(
      t.String({ minLength: 1, maxLength: 50, description: 'Device ID of a provisioned device' }),
    ),
  }),
  getRegistryV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRegistryV2ByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2ByTrackingIdParams: t.Object({
    trackingId: t.String({
      minLength: 1,
      maxLength: 50,
      description:
        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
    }),
  }),
  deleteRegistryV2ByTrackingIdQuery: t.Object({ appId: t.Optional(t.String({ minLength: 8 })) }),
  deleteRegistryV2ByTrackingIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteRegistryV2ByTrackingIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2ByTrackingIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2ByTrackingIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRegistryV2ByTrackingIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindParams: t.Object({
    resourceType: t.UnionEnum(
      ['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment'],
      { default: undefined },
    ),
  }),
  postRegistryV4ResourcesByResourceTypeFindQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postRegistryV4ResourcesByResourceTypeFindHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindBody: t.Object(
    {
      filters: t.Array(
        t.Union([
          t.Object(
            { key: t.UnionEnum(['onlyShipments', 'onlyShipmentPlans'], { default: undefined }) },
            { additionalProperties: false },
          ),
          t.Object(
            {
              key: t.String({ minLength: 1, description: 'aliasType|labelKey' }),
              storage: t.UnionEnum(['aliases', 'labels'], { default: undefined }),
              value: t.String({ minLength: 1, description: 'value with wildcards' }),
            },
            { additionalProperties: false },
          ),
        ]),
        { minItems: 1, maxItems: 10 },
      ),
    },
    { additionalProperties: false },
  ),
  postRegistryV4ResourcesByResourceTypeFindResponse200: t.Object(
    {
      count: t.Integer({
        maximum: 9007199254740991,
        description: 'number of items returned in the response',
      }),
      items: t.Array(
        t.Object({ resourceId: t.String() }, { description: 'matching resource id' }),
        { description: 'Array of matching resource ids' },
      ),
      limit: t.Integer({
        maximum: 9007199254740991,
        description: 'number of items as specified in request',
      }),
      nextPageToken: t.Optional(t.String({ description: 'token to fetch the next page' })),
      total: t.Integer({
        maximum: 9007199254740991,
        description: 'total number of items at the moment when the first page was requested',
      }),
    },
    {
      additionalProperties: false,
      example: {
        count: 3,
        items: [
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943de9' },
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df0' },
          { resourceId: 'SHP-ee73df84-0ab1-40fd-aac1-c39deb943df1' },
        ],
        limit: 3,
        nextPageToken: 'skjfgWOF7162712JHAIW8FYBCASK!/EUQHSDkuhedf',
        total: 10,
      },
    },
  ),
  postRegistryV4ResourcesByResourceTypeFindResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRegistryV4ResourcesByResourceTypeFindResponse429: t.Object({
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

export type RegistryModel = {
  [k in keyof typeof RegistryModel]: UnwrapSchema<(typeof RegistryModel)[k]>
}
