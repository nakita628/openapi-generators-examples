import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get('/users/:user', sValidator('param', v.object({ user: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:user/likes',
    sValidator('param', v.object({ user: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ids: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user/scores',
    sValidator('param', v.object({ user: v.string() })),
    sValidator('query', v.partial(v.object({ parent: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
