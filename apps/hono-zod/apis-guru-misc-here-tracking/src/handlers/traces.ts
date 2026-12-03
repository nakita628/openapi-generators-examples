import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const tracesHandler = new Hono()
  .get('/traces/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/traces/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/traces/v2/:trackingId',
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
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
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
        outliers: z.stringbool().exactOptional(),
        mode: z
          .enum(['unknown', 'normal', 'flight', 'transport', 'sleep'])
          .meta({
            description:
              "Tracker mode status of the device. When a tracker is in a normal mode, it\ncan send telemetry and, for example, use its GNSS receiver if it has one.\nA tracker switches into flight mode once it detects that it's in an\nairplane, and leaves that mode once airplane lands. Transport mode has to\nbe triggered by the user, and it's used, for example, during shipping from\ncontinent to another. Sleep mode is used when a tracker is stored in\na warehouse, and it's triggered by entering or leaving some defined\ngeofence.\n",
          })
          .exactOptional(),
        smooth: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/traces/v2/:trackingId',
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
