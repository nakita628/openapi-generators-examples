import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const webHandler = new Hono()
  .get('/web/ConfigurationPage', sValidator('query', type({ 'name?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/web/ConfigurationPages',
    sValidator(
      'query',
      type({
        'enableInMainMenu?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
