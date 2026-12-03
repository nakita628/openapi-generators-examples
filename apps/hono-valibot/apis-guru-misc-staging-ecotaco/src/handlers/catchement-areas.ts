import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const catchementAreasHandler = new Hono()
  .get(
    '/catchement_areas',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catchement_areas/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
