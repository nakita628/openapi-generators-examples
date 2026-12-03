import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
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
      z.object({
        ownerAppId: z
          .string()
          .min(8)
          .meta({
            description:
              "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    sValidator(
      'param',
      z.object({
        deviceOrExternalId: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Device ID of a provisioned device' }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/licenses',
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Start of returned block from a list. Default 0.' })
          .exactOptional(),
        endIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .meta({ description: 'End of returned block from a list. Default 100.' })
          .exactOptional(),
        projectIds: z
          .union([
            z
              .string()
              .min(1)
              .max(50)
              .meta({
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
                      }),
                  )
                  .min(1)
                  .max(20)
                  .refine((val) => new Set(val).size === val.length),
              )
              .meta({ description: 'Project id list' }),
          ])
          .exactOptional(),
        projectTypes: z
          .union([
            z
              .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
              .meta({ description: 'Project type' }),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .enum(['indoor', 'tracking', 'trackingAzure', 'lastmile'])
                      .meta({ description: 'Project type' }),
                  )
                  .min(1)
                  .max(4)
                  .refine((val) => new Set(val).size === val.length),
              )
              .meta({ description: 'Project types array' }),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/:appId/devices',
    sValidator('param', z.object({ appId: z.string().min(8) })),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        count: z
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
    '/registry/v2/:appId/devices',
    sValidator('param', z.object({ appId: z.string().min(8) })),
    sValidator('query', z.object({ autoclaim: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z
          .object({
            count: z
              .int()
              .min(1)
              .max(1000)
              .meta({ description: 'Number of device credentials requested' }),
          })
          .meta({ examples: [{ count: 10 }] }),
        z
          .object({
            devices: z
              .array(
                z.object({
                  id: z
                    .string()
                    .min(1)
                    .max(50)
                    .meta({ description: 'The external ID for the device' })
                    .exactOptional(),
                }),
              )
              .min(1)
              .max(100),
          })
          .meta({
            examples: [{ devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] }],
          }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    sValidator('param', z.object({ appId: z.string().min(8) })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/one-device',
    sValidator('param', z.object({ appId: z.string().min(8) })),
    sValidator('query', z.object({ autoclaim: z.stringbool().default(false).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/results',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        count: z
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
  .get(
    '/registry/v2/:jobId/status',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v4/resources/:resourceType/find',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
      }),
    ),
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
      z.strictObject({
        filters: z
          .array(
            z.xor([
              z.strictObject({ key: z.enum(['onlyShipments', 'onlyShipmentPlans']) }),
              z.strictObject({
                key: z.string().min(1).meta({ description: 'aliasType|labelKey' }),
                storage: z.enum(['aliases', 'labels']),
                value: z.string().min(1).meta({ description: 'value with wildcards' }),
              }),
            ]),
          )
          .min(1)
          .max(10),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
