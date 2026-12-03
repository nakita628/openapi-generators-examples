import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geofenceAssociationsHandler = new Hono()
  .get('/geofence-associations/v2/health', (c) => { throw new Error('Not implemented') })
  .get('/geofence-associations/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/geofence-associations/v2/:geofenceId/devices',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        pageToken: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        geofenceId: Type.String({ format: 'uuid' }),
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/geofence-associations/v2/:geofenceId/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        geofenceId: Type.String({ format: 'uuid' }),
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
