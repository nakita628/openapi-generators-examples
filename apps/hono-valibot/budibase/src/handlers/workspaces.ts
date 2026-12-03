import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { WorkspaceSchema, WorkspaceExportSchema, NameSearchSchema } from '../components'

export const workspacesHandler = new Hono()
  .post('/workspaces', sValidator('json', WorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspaceId',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    sValidator(
      'form',
      v.object({
        encryptedPassword: v.optional(
          v.pipe(v.string(), v.description('Password for the file if it is encrypted.')),
        ),
        file: v.pipe(v.file(), v.description('The export to import.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    sValidator('json', WorkspaceExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    sValidator('param', v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
