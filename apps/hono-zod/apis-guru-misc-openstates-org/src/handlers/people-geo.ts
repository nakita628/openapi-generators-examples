import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PersonIncludeSchema } from '../components'

export const peopleGeoHandler = new Hono().get(
  '/people.geo',
  sValidator(
    'query',
    z.object({
      lat: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Latitude of point.' }),
      lng: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Longitude of point.' }),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PersonIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional information to include in the response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
