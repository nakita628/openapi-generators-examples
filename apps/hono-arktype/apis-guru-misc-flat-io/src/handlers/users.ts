import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get('/users/:user', sValidator('param', type({ user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user/likes',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'ids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/scores',
    sValidator('param', type({ user: 'string' })),
    sValidator('query', type({ 'parent?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
