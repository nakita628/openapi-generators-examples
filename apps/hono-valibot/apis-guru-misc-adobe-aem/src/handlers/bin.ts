import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const binHandler = new Hono()
  .get(
    '/bin/querybuilder.json',
    sValidator(
      'query',
      v.object({
        path: v.string(),
        'p.limit': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bin/querybuilder.json',
    sValidator(
      'query',
      v.object({
        path: v.string(),
        'p.limit': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1_property': v.string(),
        '1_property.value': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
