import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const aliasesHandler = new Hono()
  .get(
    '/aliases/v2',
    sValidator(
      'query',
      z.object({
        type: z.string().min(1).max(50).exactOptional(),
        externalId: z.string().min(1).max(50).exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0),
          )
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/aliases/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/aliases/v2/trackingId',
    sValidator(
      'query',
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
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
  .get('/aliases/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/aliases/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        type: z.string().min(1).max(50).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/v2/:trackingId',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/v2/:trackingId/batch',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.object({
        aliases: z
          .object({})
          .meta({
            description:
              'A map of key-value pairs where the key is the type of the\nalias and the value is an array of `externalId`s.\n',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/v2/:trackingId/:type',
    sValidator(
      'param',
      z.object({
        type: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        appId: z.string().min(8).exactOptional(),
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
  .delete(
    '/aliases/v2/:trackingId/:type',
    sValidator(
      'param',
      z.object({
        type: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/v2/:trackingId/:type/:externalId',
    sValidator(
      'param',
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/v2/:trackingId/:type/:externalId',
    sValidator(
      'param',
      z.object({
        type: z.string().min(1).max(50),
        externalId: z.string().min(1).max(50),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
      }),
    ),
    sValidator('query', z.object({ appId: z.string().min(8).exactOptional() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
