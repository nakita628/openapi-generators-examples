import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WorkspaceSchema, WorkspaceExportSchema, NameSearchSchema } from '../components'

export const workspacesHandler = new Hono()
  .post('/workspaces', sValidator('json', WorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .get('/workspaces/:workspaceId', sValidator('param', type({ workspaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/workspaces/:workspaceId',
    sValidator('param', type({ workspaceId: 'string' })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    sValidator('param', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    sValidator('param', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    sValidator('param', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    sValidator('param', type({ workspaceId: 'string' })),
    sValidator(
      'form',
      type({
        'encryptedPassword?': type('string').describe('Password for the file if it is encrypted.'),
        file: type('File').describe('The export to import.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    sValidator('param', type({ workspaceId: 'string' })),
    sValidator('json', WorkspaceExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    sValidator('param', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
