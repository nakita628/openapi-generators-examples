import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tokensHandler = new Hono()
  .get('/tokens/list/scopes', (c) => { throw new Error('Not implemented') })
  .get(
    '/tokens/introspect',
    sValidator('query', type({ 'workspace?': 'string', 'path?': 'string', 'method?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tokens/admin_reliance',
    sValidator(
      'json',
      type({ 'workspace_ids?': 'string[]', 'scopes?': 'string[]', 'read_only?': 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
