import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateWorkspaceSchema } from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces/list', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/allowed_domain_auto_invite', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/session_workspace_status',
    sValidator('json', v.object({ workspace_ids: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/session_workspace_retention',
    sValidator('json', v.object({ workspace_ids: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/list_as_superadmin',
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/create', sValidator('json', CreateWorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .post('/workspaces/exists', sValidator('json', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/exists_username',
    sValidator('json', v.object({ id: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/unarchive/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/delete/:workspace',
    sValidator('param', v.object({ workspace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          only_delete_forks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
