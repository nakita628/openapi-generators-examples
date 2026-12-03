import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const labelsHandler = new Hono()
  .get('/labels/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/labels/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/v4/:resourceType',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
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
        labels: z.object({}).exactOptional(),
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/v4/:resourceType/keys',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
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
  .get(
    '/labels/v4/:resourceType/keys/:key/values',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        key: z.string().min(1).max(50),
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
  .get(
    '/labels/v4/:resourceType/:resourceId',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
      }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/v4/:resourceType/:resourceId/batch',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.object({
        labels: z
          .object({})
          .meta({
            description:
              'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId/:key',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/v4/:resourceType/:resourceId/:key/:value',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
        value: z.string().min(1).max(50),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId/:key/:value',
    sValidator(
      'param',
      z.object({
        resourceType: z.enum(['device', 'geofence', 'location', 'rule', 'sensorRule', 'shipment']),
        resourceId: z.string().min(1).max(50),
        key: z.string().min(1).max(50),
        value: z.string().min(1).max(50),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
