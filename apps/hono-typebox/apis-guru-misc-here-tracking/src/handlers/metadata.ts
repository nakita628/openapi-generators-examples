import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const metadataHandler = new Hono()
  .post(
    '/metadata/v2/devices/batch',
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
    tbValidator(
      'json',
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
        {
          examples: [
            [
              'HERE-d0c29690-5d26-4cf1-a37e-b7816e72cb99',
              'SHP-ff92eda0-3114-4640-b7e6-4ba641ae1124',
            ],
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/devices/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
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
  .put(
    '/metadata/v2/devices/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/devices/:trackingId',
    tbValidator(
      'param',
      Type.Object({
        trackingId: Type.String({
          minLength: 1,
          maxLength: 50,
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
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
  .post(
    '/metadata/v2/geofences/batch',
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
    tbValidator(
      'json',
      Type.Array(Type.String({ format: 'uuid', description: 'Geofence ID' }), {
        examples: [
          ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/geofences/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/geofences/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/geofences/:geofenceId',
    tbValidator('param', Type.Object({ geofenceId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/metadata/v2/sensorRules/batch',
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
    tbValidator(
      'json',
      Type.Array(Type.String({ format: 'uuid', description: 'Sensor rule ID' }), {
        examples: [
          ['d0c29690-5d26-4cf1-a37e-b7816e72cb99', 'ff92eda0-3114-4640-b7e6-4ba641ae1124'],
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata/v2/sensorRules/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metadata/v2/sensorRules/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata/v2/sensorRules/:sensorRuleId',
    tbValidator(
      'param',
      Type.Object({
        sensorRuleId: Type.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/metadata/v2/version', (c) => { throw new Error('Not implemented') })
