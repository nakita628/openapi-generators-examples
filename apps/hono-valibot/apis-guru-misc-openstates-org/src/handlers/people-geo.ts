import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PersonIncludeSchema } from '../components'

export const peopleGeoHandler = new Hono().get(
  '/people.geo',
  sValidator(
    'query',
    v.object({
      lat: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Latitude of point.'),
      ),
      lng: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Longitude of point.'),
      ),
      include: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PersonIncludeSchema),
          ),
          [],
        ),
        v.description('Additional information to include in the response.'),
      ),
      apikey: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
