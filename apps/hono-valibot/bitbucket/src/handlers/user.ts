import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get('/user/emails/:email', sValidator('param', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/workspaces',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.string(),
          administrator: v.pipe(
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
    '/user/workspaces/:workspace/permission',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
