import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateWorkspaceSchema } from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces/list', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/allowed_domain_auto_invite', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/session_workspace_status',
    sValidator('json', type({ workspace_ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/session_workspace_retention',
    sValidator('json', type({ workspace_ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/list_as_superadmin',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/create', sValidator('json', CreateWorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .post('/workspaces/exists', sValidator('json', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/exists_username',
    sValidator('json', type({ id: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/unarchive/:workspace',
    sValidator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/delete/:workspace',
    sValidator('param', type({ workspace: 'string' })),
    sValidator(
      'query',
      type({
        'only_delete_forks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
