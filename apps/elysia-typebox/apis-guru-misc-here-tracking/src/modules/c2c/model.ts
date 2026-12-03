import { t, type UnwrapSchema } from 'elysia'

export const C2cModel = {
  postC2cV4CallbackQuery: t.Object({ apiKey: t.String({ minLength: 1, maxLength: 100 }) }),
  postC2cV4CallbackBody: t.Object({}),
  postC2cV4CallbackResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4CallbackResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4CallbackResponse501: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsQuery: t.Object({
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
  getC2cV4ConnectorsHeaders: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getC2cV4ConnectorsResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Intersect([
          t.Object({
            connectorId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the connector.',
              }),
            ),
            projectId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              }),
            ),
          }),
          t.Object(
            {
              description: t.Optional(
                t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
              ),
              driverId: t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Identifier of the driver to be used with this connector.',
              }),
              enabled: t.Boolean({
                description:
                  'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
              }),
              externalCloudInfo: t.Object(
                {},
                {
                  description:
                    "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                },
              ),
              name: t.String({
                minLength: 1,
                maxLength: 100,
                description: 'Name of the connector.',
              }),
              refreshIntervalS: t.Optional(
                t.Integer({
                  minimum: 60,
                  maximum: 9007199254740991,
                  description:
                    "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                }),
              ),
            },
            {
              example: {
                driverId: 'my-driver-1-id',
                enabled: true,
                externalCloudInfo: {
                  extAppId: 'ext-app-id',
                  extUserId: 'ext-user-id',
                  extUserPassword: 'ext-user-password',
                },
                name: 'driver-name',
                refreshIntervalS: 3600,
              },
              title: 'connectorInfo',
            },
          ),
          t.Object({
            lastExecTs: t.Optional(
              t.String({
                maxLength: 50,
                description: 'Timestamp of the last connection execution.',
              }),
            ),
          }),
          t.Object({
            totalAddedDevices: t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Number of external devices added to the connector.',
            }),
          }),
          t.Object({ createdAt: t.Date({ description: 'Timestamp of the connector creation.' }) }),
        ]),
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
  getC2cV4ConnectorsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postC2cV4ConnectorsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postC2cV4ConnectorsBody: t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
      ),
      driverId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the driver to be used with this connector.',
      }),
      enabled: t.Boolean({
        description:
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
      }),
      externalCloudInfo: t.Object(
        {},
        {
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        },
      ),
      name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
      refreshIntervalS: t.Optional(
        t.Integer({
          minimum: 60,
          maximum: 9007199254740991,
          description:
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        driverId: 'my-driver-1-id',
        enabled: true,
        externalCloudInfo: {
          extAppId: 'ext-app-id',
          extUserId: 'ext-user-id',
          extUserPassword: 'ext-user-password',
        },
        name: 'driver-name',
        refreshIntervalS: 3600,
      },
      title: 'connectorInfo',
    },
  ),
  postC2cV4ConnectorsResponse200: t.Object({}, { description: 'Identifier of the connector.' }),
  postC2cV4ConnectorsResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdParams: t.Object({
    externalDeviceId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdQuery: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse200: t.Object(
    {
      items: t.Array(
        t.Object(
          {
            connectorId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the connector.',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsExtDevicesByExternalDeviceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  getC2cV4ConnectorsByConnectorIdResponse200: t.Intersect([
    t.Object({
      connectorId: t.Optional(
        t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the connector.' }),
      ),
      projectId: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 50,
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        }),
      ),
    }),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
        ),
        driverId: t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the driver to be used with this connector.',
        }),
        enabled: t.Boolean({
          description:
            'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        }),
        externalCloudInfo: t.Object(
          {},
          {
            description:
              "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
          },
        ),
        name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
        refreshIntervalS: t.Optional(
          t.Integer({
            minimum: 60,
            maximum: 9007199254740991,
            description:
              "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
          }),
        ),
      },
      {
        example: {
          driverId: 'my-driver-1-id',
          enabled: true,
          externalCloudInfo: {
            extAppId: 'ext-app-id',
            extUserId: 'ext-user-id',
            extUserPassword: 'ext-user-password',
          },
          name: 'driver-name',
          refreshIntervalS: 3600,
        },
        title: 'connectorInfo',
      },
    ),
    t.Object({
      lastExecTs: t.Optional(
        t.String({ maxLength: 50, description: 'Timestamp of the last connection execution.' }),
      ),
    }),
    t.Object({
      totalAddedDevices: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of external devices added to the connector.',
      }),
    }),
    t.Object({ createdAt: t.Date({ description: 'Timestamp of the connector creation.' }) }),
  ]),
  getC2cV4ConnectorsByConnectorIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putC2cV4ConnectorsByConnectorIdParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  putC2cV4ConnectorsByConnectorIdBody: t.Object(
    {
      description: t.Optional(
        t.String({ maxLength: 200, description: 'Brief description of the connector.' }),
      ),
      driverId: t.String({
        minLength: 1,
        maxLength: 50,
        description: 'Identifier of the driver to be used with this connector.',
      }),
      enabled: t.Boolean({
        description:
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
      }),
      externalCloudInfo: t.Object(
        {},
        {
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        },
      ),
      name: t.String({ minLength: 1, maxLength: 100, description: 'Name of the connector.' }),
      refreshIntervalS: t.Optional(
        t.Integer({
          minimum: 60,
          maximum: 9007199254740991,
          description:
            "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
        }),
      ),
    },
    {
      additionalProperties: false,
      example: {
        driverId: 'my-driver-1-id',
        enabled: true,
        externalCloudInfo: {
          extAppId: 'ext-app-id',
          extUserId: 'ext-user-id',
          extUserPassword: 'ext-user-password',
        },
        name: 'driver-name',
        refreshIntervalS: 3600,
      },
      title: 'connectorInfo',
    },
  ),
  putC2cV4ConnectorsByConnectorIdResponse200: t.Object(
    {},
    { description: 'Identifier of the connector.' },
  ),
  putC2cV4ConnectorsByConnectorIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putC2cV4ConnectorsByConnectorIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putC2cV4ConnectorsByConnectorIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putC2cV4ConnectorsByConnectorIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteC2cV4ConnectorsByConnectorIdQuery: t.Object({ deleteDevices: t.Optional(t.Boolean()) }),
  deleteC2cV4ConnectorsByConnectorIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdResponse412: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            enabled: t.Boolean({
              description:
                'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
            }),
            externalDeviceId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the device on the external cloud.',
            }),
            externalDeviceInfo: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Other extra information related to the external device or shipment ID.',
                },
              ),
            ),
            info: t.Optional(
              t.Object(
                {},
                {
                  description:
                    "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
                },
              ),
            ),
            localDeviceId: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                description: 'Device id in TC. Either trackingId or shipmentId.',
              }),
            ),
            provisioning: t.UnionEnum(['provisioning', 'provisioned', 'failed'], {
              description:
                'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
              default: undefined,
            }),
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
  getC2cV4ConnectorsByConnectorIdExtDevicesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4ConnectorsByConnectorIdExtDevicesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesBody: t.Array(
    t.Object(
      {
        enabled: t.Optional(
          t.Boolean({
            description:
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
          }),
        ),
        externalDeviceId: t.String({ minLength: 1, maxLength: 50 }),
        externalDeviceInfo: t.Optional(
          t.Object(
            {},
            {
              description: 'Other extra information related to the external device or shipment ID.',
            },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    { minItems: 1, maxItems: 100 },
  ),
  postC2cV4ConnectorsByConnectorIdExtDevicesResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4ConnectorsByConnectorIdExtDevicesResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchBody: t.Object({
    externalDeviceIds: t.Optional(
      t.Array(
        t.String({
          minLength: 1,
          maxLength: 50,
          description: 'Identifier of the device on the external cloud.',
        }),
        { minItems: 1, maxItems: 100 },
      ),
    ),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesBatchResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdParams: t.Object({
    connectorId: t.String({ minLength: 1, maxLength: 50 }),
    externalDeviceId: t.String({ minLength: 1, maxLength: 50 }),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteC2cV4ConnectorsByConnectorIdExtDevicesByExternalDeviceIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4DriversQuery: t.Object({
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getC2cV4DriversHeaders: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getC2cV4DriversResponse200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object(
          {
            autoProvisionCallbackDevices: t.Optional(
              t.Boolean({
                description:
                  'If true, it indicates that this one is a self-provisioning callback driver.',
              }),
            ),
            driverId: t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Identifier of the driver.',
            }),
            driverSyncMethod: t.UnionEnum(['push', 'pull', 'none'], {
              description: 'Driver synchronization method',
              default: undefined,
            }),
            driverType: t.UnionEnum(['tracker-device', 'transporter', 'internal'], {
              description: 'Driver type.',
              default: undefined,
            }),
            externalCloudInfoSchema: t.Array(
              t.Object({
                hidden: t.Optional(
                  t.Boolean({ description: 'Indicates whether cloud info parameter is hidden.' }),
                ),
                key: t.String({
                  maxLength: 100,
                  description: 'Key of external cloud info parameter.',
                }),
                label: t.String({ description: 'Label of external cloud info parameter.' }),
              }),
            ),
            provider: t.String({
              description: 'Name/description of the external cloud that the driver represents.\n',
            }),
            strategy: t.Object({
              managerId: t.Optional(
                t.String({
                  minLength: 1,
                  maxLength: 50,
                  description: 'Identifier of the manager.',
                }),
              ),
              name: t.Optional(t.String({ description: 'A strategy name' })),
            }),
            version: t.Integer({
              maximum: 9007199254740991,
              description: 'Version number of the driver.',
            }),
          },
          {
            additionalProperties: false,
            example: {
              autoProvisionCallbackDevices: true,
              driverId: 'my-driver-1-id',
              driverSyncMethod: 'pull',
              driverType: 'internal',
              externalCloudInfoSchema: [{}],
              provider: 'External Cloud 1',
              strategy: { managerId: 'my-manager-1-id', name: 'my-manager-1' },
              version: 0,
            },
            title: 'driverInfo',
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
  getC2cV4DriversResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4DriversResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4DriversResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4DriversByDriverIdVerifyParams: t.Object({
    driverId: t.String({ minLength: 1, maxLength: 50, description: 'Identifier of the driver.' }),
  }),
  postC2cV4DriversByDriverIdVerifyBody: t.Object(
    {},
    {
      description:
        "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
    },
  ),
  postC2cV4DriversByDriverIdVerifyResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4DriversByDriverIdVerifyResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4DriversByDriverIdVerifyResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postC2cV4DriversByDriverIdVerifyResponse501: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getC2cV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getC2cV4VersionResponse200: t.Unknown(),
} as const

export type C2cModel = { [k in keyof typeof C2cModel]: UnwrapSchema<(typeof C2cModel)[k]> }
