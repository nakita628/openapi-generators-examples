import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const c2cHandler = new Hono()
  .post(
    '/c2c/v4/callback',
    sValidator('query', z.object({ apiKey: z.string().min(1).max(100) })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/connectors',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .strictObject({
          description: z
            .string()
            .max(200)
            .meta({ description: 'Brief description of the connector.' })
            .exactOptional(),
          driverId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Identifier of the driver to be used with this connector.' }),
          enabled: z
            .boolean()
            .meta({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
          externalCloudInfo: z
            .object({})
            .meta({
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            }),
          name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
          refreshIntervalS: z
            .int()
            .min(60)
            .meta({
              description:
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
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
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/ext-devices/:externalDeviceId',
    sValidator('param', z.object({ externalDeviceId: z.string().min(1).max(50) })),
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/:connectorId',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/c2c/v4/connectors/:connectorId',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    sValidator(
      'json',
      z
        .strictObject({
          description: z
            .string()
            .max(200)
            .meta({ description: 'Brief description of the connector.' })
            .exactOptional(),
          driverId: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Identifier of the driver to be used with this connector.' }),
          enabled: z
            .boolean()
            .meta({
              description:
                'Enabled state of the connector. If set to false then the connector\nwill not execute periodically.\n',
            }),
          externalCloudInfo: z
            .object({})
            .meta({
              description:
                "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
            }),
          name: z.string().min(1).max(100).meta({ description: 'Name of the connector.' }),
          refreshIntervalS: z
            .int()
            .min(60)
            .meta({
              description:
                "This is the interval (in seconds) to execute the sync process\nbetween the connector's external cloud and HERE Tracking project.\nThe maximum and at the same time default value for callback-type connectors is 900 seconds.\nThe default value for other type of connectors is 3600 seconds and there is no maximum value set.\n",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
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
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    sValidator('query', z.object({ deleteDevices: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/connectors/:connectorId/ext-devices',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .array(
          z.strictObject({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Indicates if C2C should pull data for this device from external cloud at connector execution time.',
              })
              .exactOptional(),
            externalDeviceId: z.string().min(1).max(50),
            externalDeviceInfo: z
              .object({})
              .meta({
                description:
                  'Other extra information related to the external device or shipment ID.',
              })
              .exactOptional(),
          }),
        )
        .min(1)
        .max(100),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices-batch',
    sValidator('param', z.object({ connectorId: z.string().min(1).max(50) })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.object({
        externalDeviceIds: z
          .array(
            z
              .string()
              .min(1)
              .max(50)
              .meta({ description: 'Identifier of the device on the external cloud.' }),
          )
          .min(1)
          .max(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/c2c/v4/connectors/:connectorId/ext-devices/:externalDeviceId',
    sValidator(
      'param',
      z.object({
        connectorId: z.string().min(1).max(50),
        externalDeviceId: z.string().min(1).max(50),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/c2c/v4/drivers',
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/c2c/v4/drivers/:driverId/verify',
    sValidator(
      'param',
      z.object({
        driverId: z.string().min(1).max(50).meta({ description: 'Identifier of the driver.' }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          description:
            "An external cloud-specific object that the driver will use to login to the\nexternal cloud. The structure of this object varies per driver\nimplementation.\nIt is recommended to have dedicated credentials for logging in to\nthe external cloud in order not to violate possible concurrent users\npolicies of the external cloud.\nIn case of the HERE Tracking loopback driver, the maximum\nallowed concurrent user account tokens is 3 per account,\ntherefore it is recommended to create a separate HERE account\nand grant it the required privilege to update the connector's\nproject, and use that account in externalCloudInfo.\n",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/c2c/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/c2c/v4/version', (c) => { throw new Error('Not implemented') })
