import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    tbValidator(
      'query',
      Type.Object({
        bbox: Type.Optional(
          Type.Union([
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 4, maxItems: 4 },
            ),
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 6, maxItems: 6 },
            ),
          ]),
        ),
        datetime: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId',
    tbValidator('param', Type.Object({ collectionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/position',
    tbValidator('query', Type.Object({ coords: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/position',
    tbValidator(
      'json',
      Type.Object({
        coords: Type.String({ description: 'Well Known Text Point definition' }),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/radius',
    tbValidator(
      'query',
      Type.Object({
        coords: Type.String(),
        within: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'within-units': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/radius',
    tbValidator(
      'json',
      Type.Object({
        coords: Type.String({ description: 'Well Known Text Point definition' }),
        within: Type.Number(),
        'within-units': Type.String(),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/area',
    tbValidator(
      'query',
      Type.Object({
        coords: Type.String(),
        z: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.String()),
        crs: Type.Optional(Type.String()),
        'resolution-x': Type.Optional(Type.String()),
        'resolution-y': Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/area',
    tbValidator(
      'json',
      Type.Object({
        coords: Type.String({ description: 'Well Known Text Polygon definition' }),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        'resolution-x': Type.Optional(Type.String()),
        'resolution-y': Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/cube',
    tbValidator(
      'query',
      Type.Object({
        bbox: Type.Union([
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 4, maxItems: 4 },
          ),
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 6, maxItems: 6 },
          ),
        ]),
        z: Type.Optional(Type.String()),
        'resolution-z': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/cube',
    tbValidator(
      'json',
      Type.Object({
        bbox: Type.String(),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/trajectory', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/trajectory',
    tbValidator(
      'json',
      Type.Object({
        coords: Type.String({ description: 'Well Known Text LineString definition' }),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/corridor',
    tbValidator(
      'query',
      Type.Object({
        coords: Type.String(),
        'corridor-width': Type.String(),
        'width-units': Type.String(),
        'corridor-height': Type.String(),
        'height-units': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/corridor',
    tbValidator(
      'json',
      Type.Object({
        coords: Type.String({ description: 'Well Known Text LineString definition' }),
        z: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        'corridor-width': Type.String(),
        'width-units': Type.String(),
        'corridor-height': Type.String(),
        'height-units': Type.String(),
        'resolution-x': Type.Optional(Type.String()),
        'resolution-y': Type.Optional(Type.String()),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/items', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/items',
    tbValidator(
      'json',
      Type.Object({ bbox: Type.String(), datetime: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/items/:itemId',
    tbValidator('param', Type.Object({ itemId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/items/:itemId', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/position', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/radius', (c) => { throw new Error('Not implemented') })
  .get(
    '/collections/:collectionId/instances/:instanceId/area',
    tbValidator('param', Type.Object({ instanceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/collections/:collectionId/instances/:instanceId/area', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/cube', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/trajectory', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/corridor', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/locations', (c) => { throw new Error('Not implemented') })
  .post(
    '/collections/:collectionId/locations',
    tbValidator(
      'json',
      Type.Object({
        bbox: Type.Optional(Type.String()),
        datetime: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collectionId/locations/:locationId',
    tbValidator('param', Type.Object({ locationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collectionId/locations/:locationId',
    tbValidator(
      'json',
      Type.Object({
        datetime: Type.Optional(Type.String()),
        'parameter-name': Type.Optional(Type.Array(Type.String())),
        crs: Type.Optional(Type.String()),
        f: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations', (c) => { throw new Error('Not implemented') })
  .get('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
  .post('/collections/:collectionId/instances/:instanceId/locations/:locationId', (c) => { throw new Error('Not implemented') })
