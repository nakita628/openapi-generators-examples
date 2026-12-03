import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bookmarkHandler = new Hono().post(
  '/bookmark/:gameId',
  sValidator('param', type({ gameId: 'string' })),
  sValidator(
    'query',
    type({
      'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
