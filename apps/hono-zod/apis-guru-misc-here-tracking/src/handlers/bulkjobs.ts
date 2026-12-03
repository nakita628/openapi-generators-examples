import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bulkjobsHandler = new Hono()
  .get(
    '/bulkjobs/v4/deviceUploads',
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
        type: z
          .enum(['create', 'delete'])
          .meta({ description: 'Type of bulk job (either `create` or `delete`)' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
              .meta({ description: 'Status of the bulk upload.' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['pending', 'ongoing', 'completed', 'failed', 'cancelled', 'acknowledged'])
                  .meta({ description: 'Status of the bulk upload.' }),
              ),
            ),
          ])
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulkjobs/v4/deviceUploads',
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
        fileName: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'The name of the upload file.' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.array(
          z.xor([
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              deviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Device ID of a provisioned device' }),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              externalId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              areaBased: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'True if device should be configured to be in area based mode.\nArea based mode can be set to true only if device has maximum of 3 associated geofences.\n',
                })
                .exactOptional(),
              connectorId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the connector.' }),
              distanceM: z
                .number()
                .min(0)
                .meta({
                  description:
                    'Send an update if the device has moved farther than the specified distance in meters',
                })
                .exactOptional(),
              externalDeviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the device on the external cloud.' }),
              geofences: z
                .array(z.uuid().meta({ description: 'Geofence ID' }))
                .max(10)
                .meta({ description: 'Geofence IDs to be associated with the device' })
                .exactOptional(),
              name: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'The name of the device. Must be unique within a project.' }),
              rules: z
                .array(z.uuid().meta({ description: 'An ID of a rule or a sensor rule' }))
                .max(10)
                .meta({ description: 'Rule or sensor rule IDs to be associated with the device' })
                .exactOptional(),
              sampleMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to sample signals in milliseconds' })
                .exactOptional(),
              sendMs: z
                .number()
                .min(0)
                .meta({ description: 'The rate at which to send sample results in milliseconds' })
                .exactOptional(),
              tags: z
                .array(
                  z.string().meta({ description: 'Arbitrary tag to be assigned to the device' }),
                )
                .max(10)
                .meta({ description: 'Arbitrary tags to be assigned to the device' })
                .exactOptional(),
              type: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'The type of the asset. Can be any user defined string, but if one of the following types is\nselected, the asset icon in asset.tracking.here.com application will be changed accordingly:\n\n* `Phone`\n* `Heavy Machinery`\n* `Tracker`\n* `Airport / Air Cargo`\n* `Warehouse`\n* `Returnable / Reusable`\n* `Generic`\n* `Hospital`\n',
                })
                .exactOptional(),
            }),
          ]),
        ),
        z.array(
          z.xor([
            z.strictObject({
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking.',
                }),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              externalId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'Virtual device external ID, only present when the device is virtual',
                }),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
            z.strictObject({
              connectorId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the connector.' }),
              externalDeviceId: z
                .string()
                .min(1)
                .max(50)
                .meta({ description: 'Identifier of the device on the external cloud.' }),
              removeFromConnectorOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, external device is only removed from the connector but the virtual device\nwill remain claimed and provisioned in Tracking Cloud. Can be true only when removing c2c\ndevice, i.e. when `externalDeviceId` and `connectorId` are provided.\n',
                })
                .exactOptional(),
              unclaimOnly: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'If set to true, the device will only be unclaimed but not unprovisioned. Set `unclaimOnly`\nto true in case you want to use the already existing deviceId and deviceSecret of the device\nto claim the device in this or other project in the future.\n',
                })
                .exactOptional(),
            }),
          ]),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/bulkjobs/v4/deviceUploads/:jobId',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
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
    sValidator('json', z.strictObject({ action: z.enum(['cancel', 'acknowledge']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/results',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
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
  .get(
    '/bulkjobs/v4/deviceUploads/:jobId/status',
    sValidator(
      'param',
      z.object({
        jobId: z
          .string()
          .regex(/^BULK-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Bulk upload job ID' }),
      }),
    ),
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
  .get('/bulkjobs/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/bulkjobs/v4/version', (c) => { throw new Error('Not implemented') })
