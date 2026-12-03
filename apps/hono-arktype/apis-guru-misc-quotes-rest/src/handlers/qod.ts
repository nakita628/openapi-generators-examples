import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const qodHandler = new Hono()
  .get(
    '/qod',
    sValidator('query', type({ 'category?': 'string', 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qod/categories',
    sValidator(
      'query',
      type({
        'language?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qod/languages', (c) => { throw new Error('Not implemented') })
