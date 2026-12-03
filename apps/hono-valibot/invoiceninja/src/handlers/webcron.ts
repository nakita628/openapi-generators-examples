import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webcronHandler = new Hono().get(
  '/webcron',
  sValidator(
    'header',
    v.object({
      'x-requested-with': v.pipe(v.string(), v.metadata({ examples: ['XMLHttpRequest'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
