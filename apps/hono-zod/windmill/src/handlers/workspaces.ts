import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateWorkspaceSchema } from '../components'

export const workspacesHandler = new Hono()
  .get('/workspaces/list', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/allowed_domain_auto_invite', (c) => { throw new Error('Not implemented') })
  .get('/workspaces/users', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/session_workspace_status',
    sValidator('json', z.object({ workspace_ids: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/session_workspace_retention',
    sValidator('json', z.object({ workspace_ids: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/list_as_superadmin',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/create', sValidator('json', CreateWorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .post('/workspaces/exists', sValidator('json', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces/exists_username',
    sValidator('json', z.object({ id: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/unarchive/:workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/delete/:workspace',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator('query', z.object({ only_delete_forks: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
