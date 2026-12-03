import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geofenceAssociationsHandler = new Hono()
  .get('/geofence-associations/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/geofence-associations/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofence-associations/v2/:geofenceId/devices',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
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
  .put(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    sValidator(
      'param',
      z.object({
        geofenceId: z.uuid(),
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
    '/geofence-associations/v2/:geofenceId/:trackingId',
    sValidator(
      'param',
      z.object({
        geofenceId: z.uuid(),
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
