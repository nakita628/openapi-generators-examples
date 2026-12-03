import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const c2cRouter = t.router({
  postC2cV4Callback: t.procedure
    .input(
      type({
        apiKey: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        body: type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Connectors: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type(
            type(
              type(
                type(
                  type({
                    'connectorId?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Identifier of the connector.'),
                    'projectId?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe(
                        'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                      ),
                  }),
                ).and(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                      )
                      .describe('Brief description of the connector.'),
                    driverId: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Identifier of the driver to be used with this connector.'),
                    enabled: type('boolean').describe(
                      'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                    ),
                    externalCloudInfo: type({}).describe(
                      "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                    ),
                    name: type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                      )
                      .describe('Name of the connector.'),
                    'refreshIntervalS?': type('number.integer >= 60').describe(
                      "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                    ),
                  }),
                ),
              ).and(
                type({
                  'lastExecTs?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Timestamp of the last connection execution.'),
                }),
              ),
            ).and(
              type({
                totalAddedDevices: type('number.integer >= 0').describe(
                  'Number of external devices added to the connector.',
                ),
              }),
            ),
          ).and(
            type({
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Timestamp of the connector creation.'),
            }),
          ),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4Connectors: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Brief description of the connector.'),
        driverId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the driver to be used with this connector.'),
        enabled: type('boolean').describe(
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        ),
        externalCloudInfo: type({}).describe(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the connector.'),
        'refreshIntervalS?': type('number.integer >= 60').describe(
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
        ),
      }),
    )
    .output(type({}).describe('Identifier of the connector.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsExtDevicesExternalDeviceId: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        externalDeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(
      type({
        items: type(
          type({
            connectorId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the connector.'),
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorId: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type({
                'connectorId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the connector.'),
                'projectId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe(
                    'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                  ),
              }),
            ).and(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                  )
                  .describe('Brief description of the connector.'),
                driverId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Identifier of the driver to be used with this connector.'),
                enabled: type('boolean').describe(
                  'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
                ),
                externalCloudInfo: type({}).describe(
                  "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
                ),
                name: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('Name of the connector.'),
                'refreshIntervalS?': type('number.integer >= 60').describe(
                  "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
                ),
              }),
            ),
          ).and(
            type({
              'lastExecTs?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Timestamp of the last connection execution.'),
            }),
          ),
        ).and(
          type({
            totalAddedDevices: type('number.integer >= 0').describe(
              'Number of external devices added to the connector.',
            ),
          }),
        ),
      ).and(
        type({
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Timestamp of the connector creation.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putC2cV4ConnectorsConnectorId: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Brief description of the connector.'),
        driverId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the driver to be used with this connector.'),
        enabled: type('boolean').describe(
          'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
        ),
        externalCloudInfo: type({}).describe(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Name of the connector.'),
        'refreshIntervalS?': type('number.integer >= 60').describe(
          "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
        ),
      }),
    )
    .output(type({}).describe('Identifier of the connector.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorId: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'deleteDevices?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      type({
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            enabled: type('boolean').describe(
              'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
            ),
            externalDeviceId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the device on the external cloud.'),
            'externalDeviceInfo?': type({}).describe(
              'Other extra information related to the external device or shipment ID.',
            ),
            'info?': type({}).describe(
              "Extra information regarding the device's provisioning status at HERE Tracking Cloud.\nIt also contains an error object if the device failed provisioning.\n",
            ),
            'localDeviceId?': type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Device id in TC. Either trackingId or shipmentId.'),
            provisioning: type("'provisioning' | 'provisioned' | 'failed'").describe(
              'Current device status from HERE Tracking Cloud\'s perspective.\n"provisioning": The device is currently being provisioned at HERE Tracking Cloud. Its data still cannot be mirrored when at this state.\n"provisioned": The device has been provisioned successfully at HERE Tracking Cloud. Its data can be mirrored when at this state.\n"failed": The device has failed provisioning at HERE Tracking Cloud. Its data cannot be mirrored when at this state.\n',
            ),
            '+': 'reject',
          }),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4ConnectorsConnectorIdExtDevices: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        body: type(
          type(
            type({
              'enabled?': type('boolean').describe(
                'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
              ),
              externalDeviceId: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                ),
              'externalDeviceInfo?': type({}).describe(
                'Other extra information related to the external device or shipment ID.',
              ),
              '+': 'reject',
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesBatch: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'externalDeviceIds?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the device on the external cloud.'),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId: t.procedure
    .input(
      type({
        connectorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        externalDeviceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Drivers: t.procedure
    .input(
      type({ 'pageToken?': 'string', 'limit?': 'number.integer >= 1 & number.integer <= 100' }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            'autoProvisionCallbackDevices?': type('boolean').describe(
              'If true, it indicates that this one is a self-provisioning callback driver.',
            ),
            driverId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Identifier of the driver.'),
            driverSyncMethod: type("'push' | 'pull' | 'none'").describe(
              'Driver synchronization method',
            ),
            driverType: type("'tracker-device' | 'transporter' | 'internal'").describe(
              'Driver type.',
            ),
            externalCloudInfoSchema: type(
              type({
                'hidden?': type('boolean').describe(
                  'Indicates whether cloud info parameter is hidden.',
                ),
                key: type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('Key of external cloud info parameter.'),
                label: type('string').describe('Label of external cloud info parameter.'),
              }),
            ).array(),
            provider: type('string').describe(
              'Name/description of the external cloud that the driver represents.\n',
            ),
            strategy: type({
              'managerId?': type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Identifier of the manager.'),
              'name?': type('string').describe('A strategy name'),
            }),
            version: type('number.integer').describe('Version number of the driver.'),
            '+': 'reject',
          }),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postC2cV4DriversDriverIdVerify: t.procedure
    .input(
      type({
        driverId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Identifier of the driver.'),
        body: type({}).describe(
          "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getC2cV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
