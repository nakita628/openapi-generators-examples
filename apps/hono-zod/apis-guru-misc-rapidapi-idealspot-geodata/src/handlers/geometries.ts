import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    sValidator('query', z.object({ 'location[]': z.string() })),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    sValidator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    sValidator('header', z.object({ 'x-rapidapi-key': z.string(), 'x-rapidapi-host': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
