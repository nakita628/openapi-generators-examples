import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v2/devices/batch',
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
    sValidator(
      'json',
      z
        .array(
          z
            .string()
            .min(1)
            .max(50)
            .meta({
              description:
                'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
            }),
        )
        .meta({
          examples: [
            [
              'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
              'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
            ],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/devices/:trackingId',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/devices/:trackingId',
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
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/devices/:trackingId',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata/v2/geofences/batch',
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
    sValidator(
      'json',
      z
        .array(z.uuid().meta({ description: 'Geofence ID' }))
        .meta({
          examples: [
            ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/geofences/:geofenceId',
    sValidator('param', z.object({ geofenceId: z.uuid() })),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/metadata/v2/sensorRules/batch',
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
    sValidator(
      'json',
      z
        .array(z.uuid().meta({ description: 'Sensor rule ID' }))
        .meta({
          examples: [
            ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/sensorRules/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/version', (c) => { throw new Error('Not implemented') })
