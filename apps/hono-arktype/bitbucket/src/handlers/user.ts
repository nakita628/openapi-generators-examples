import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get('/user/emails/:email', sValidator('param', type({ email: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/workspaces',
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'administrator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permission',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    sValidator('param', type({ workspace: 'string' })),
    sValidator('query', type({ 'q?': 'string', 'sort?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
