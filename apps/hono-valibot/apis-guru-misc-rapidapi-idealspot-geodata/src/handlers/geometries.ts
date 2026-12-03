import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    sValidator('query', v.object({ 'location[]': v.string() })),
    sValidator('header', v.object({ 'x-rapidapi-key': v.string(), 'x-rapidapi-host': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    sValidator(
      'param',
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-rapidapi-key': v.string(), 'x-rapidapi-host': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
