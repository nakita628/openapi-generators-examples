import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    tbValidator('query', Type.Object({ 'location[]': Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    tbValidator(
      'param',
      Type.Object({
        latitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        longitude: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-rapidapi-key': Type.String(), 'x-rapidapi-host': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
