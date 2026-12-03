import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const labelsHandler = new Hono()
  .get('/labels/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/labels/v4/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/v4/:resourceType',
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
        projectId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 50,
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          }),
        ),
        labels: Type.Optional(Type.Object({})),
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
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/v4/:resourceType/keys',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/v4/:resourceType/keys/:key/values',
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
        key: Type.String({ minLength: 1, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/v4/:resourceType/:resourceId',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        appId: Type.Optional(Type.String({ minLength: 8 })),
        fields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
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
    '/labels/v4/:resourceType/:resourceId/batch',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        labels: Type.Object(
          {},
          {
            description:
              'A map of key-value pairs where the key is the label key\nand the value is an array of label values.\n',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/v4/:resourceType/:resourceId/:key',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
        key: Type.String({ minLength: 1, maxLength: 50 }),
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
    '/labels/v4/:resourceType/:resourceId/:key/:value',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
        key: Type.String({ minLength: 1, maxLength: 50 }),
        value: Type.String({ minLength: 1, maxLength: 50 }),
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
    '/labels/v4/:resourceType/:resourceId/:key/:value',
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
        resourceId: Type.String({ minLength: 1, maxLength: 50 }),
        key: Type.String({ minLength: 1, maxLength: 50 }),
        value: Type.String({ minLength: 1, maxLength: 50 }),
      }),
    ),
    tbValidator('query', Type.Object({ appId: Type.Optional(Type.String({ minLength: 8 })) })),
    tbValidator(
      'header',
      Type.Object({ 'x-request-id': Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
