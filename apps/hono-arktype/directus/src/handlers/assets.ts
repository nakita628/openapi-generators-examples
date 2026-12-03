import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const assetsHandler = new Hono().get(
  '/assets/:id',
  sValidator('param', type({ id: 'string' })),
  sValidator(
    'query',
    type({
      'key?': 'string',
      'transforms?': 'string',
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
