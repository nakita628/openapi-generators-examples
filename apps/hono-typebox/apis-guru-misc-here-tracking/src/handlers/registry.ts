import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const registryHandler = new Hono()
  .get(
    '/registry/v2/devices/:deviceOrExternalId',
    tbValidator(
      'param',
      Type.Object({
        deviceOrExternalId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device ID of a provisioned device',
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
    '/registry/v2/devices/:deviceOrExternalId',
    tbValidator(
      'param',
      Type.Object({
        deviceOrExternalId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device ID of a provisioned device',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        appId: Type.Optional(Type.String({ minLength: 8 })),
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ownerAppId: Type.Optional(
          Type.String({
            minLength: 8,
            description:
              "(Deprecated) Application identifier which specifies device owner's application to which the device is associated with.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registry/v2/devices/:deviceOrExternalId',
    tbValidator(
      'param',
      Type.Object({
        deviceOrExternalId: Type.String({
          minLength: 1,
          maxLength: 50,
          description: 'Device ID of a provisioned device',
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
  .get('/registry/v2/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/licenses',
    tbValidator(
      'query',
      Type.Object({
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        projectIds: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 1,
              maxLength: 50,
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
            Type.Array(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description:
                  'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
              }),
              { minItems: 1, maxItems: 20, uniqueItems: true, description: 'Project id list' },
            ),
          ]),
        ),
        projectTypes: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('indoor'),
                Type.Literal('tracking'),
                Type.Literal('trackingAzure'),
                Type.Literal('lastmile'),
              ],
              { description: 'Project type' },
            ),
            Type.Array(
              Type.Union(
                [
                  Type.Literal('indoor'),
                  Type.Literal('tracking'),
                  Type.Literal('trackingAzure'),
                  Type.Literal('lastmile'),
                ],
                { description: 'Project type' },
              ),
              { minItems: 1, maxItems: 4, uniqueItems: true, description: 'Project types array' },
            ),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/registry/v2/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/registry/v2/:appId/devices',
    tbValidator('param', Type.Object({ appId: Type.String({ minLength: 8 }) })),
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
  .post(
    '/registry/v2/:appId/devices',
    tbValidator('param', Type.Object({ appId: Type.String({ minLength: 8 }) })),
    tbValidator(
      'query',
      Type.Object({
        autoclaim: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            count: Type.Integer({
              minimum: 1,
              maximum: 1000,
              description: 'Number of device credentials requested',
            }),
          },
          { examples: [{ count: 10 }] },
        ),
        Type.Object(
          {
            devices: Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 50,
                    description: 'The external ID for the device',
                  }),
                ),
              }),
              { minItems: 1, maxItems: 100 },
            ),
          },
          { examples: [{ devices: [{ id: 'my-first-device' }, { id: 'my-second-device' }] }] },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:appId/licenseCount',
    tbValidator('param', Type.Object({ appId: Type.String({ minLength: 8 }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registry/v2/:appId/one-device',
    tbValidator('param', Type.Object({ appId: Type.String({ minLength: 8 }) })),
    tbValidator(
      'query',
      Type.Object({
        autoclaim: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:jobId/results',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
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
  .get(
    '/registry/v2/:jobId/status',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registry/v2/:trackingId',
    tbValidator(
      'param',
      Type.Object({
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
    '/registry/v2/:trackingId',
    tbValidator(
      'param',
      Type.Object({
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
  .post(
    '/registry/v4/resources/:resourceType/find',
    tbValidator(
      'param',
      Type.Object({
        resourceType: Type.Union([
          Type.Literal('device'),
          Type.Literal('geofence'),
          Type.Literal('location'),
          Type.Literal('rule'),
          Type.Literal('sensorRule'),
          Type.Literal('shipment'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageToken: Type.Optional(Type.String()),
        limit: Type.Optional(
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
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          filters: Type.Array(
            Type.Union([
              Type.Object(
                {
                  key: Type.Union([
                    Type.Literal('onlyShipments'),
                    Type.Literal('onlyShipmentPlans'),
                  ]),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  key: Type.String({ minLength: 1, description: 'aliasType|labelKey' }),
                  storage: Type.Union([Type.Literal('aliases'), Type.Literal('labels')]),
                  value: Type.String({ minLength: 1, description: 'value with wildcards' }),
                },
                { additionalProperties: false },
              ),
            ]),
            { minItems: 1, maxItems: 10 },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
