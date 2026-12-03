import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tokensHandler = new Hono()
  .get('/tokens/list/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/introspect',
    sValidator(
      'query',
      v.partial(v.object({ workspace: v.string(), path: v.string(), method: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    sValidator(
      'json',
      v.partial(
        v.object({
          workspace_ids: v.array(v.string()),
          scopes: v.array(v.string()),
          read_only: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
