import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  sValidator(
    'query',
    type({
      'image_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'all' | 'active' | 'deleting'").array(),
      ),
    }),
  ),
  sValidator('header', type({ 'x-anchore-account?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
