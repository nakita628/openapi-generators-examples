import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const loginHandler = new Hono().post(
  '/login',
  sValidator(
    'json',
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['aijaz@example.org'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['hunter2'] })),
        source: v.picklist(['iOS', 'android', 'web']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
