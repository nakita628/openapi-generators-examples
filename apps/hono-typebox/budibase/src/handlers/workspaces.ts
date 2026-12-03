import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WorkspaceSchema, WorkspaceExportSchema, NameSearchSchema } from '../components'

export const workspacesHandler = new Hono()
  .post('/workspaces', tbValidator('json', WorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    tbValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    tbValidator(
      'form',
      Type.Object({
        encryptedPassword: Type.Optional(
          Type.String({ description: 'Password for the file if it is encrypted.' }),
        ),
        file: Type.String({ description: 'The export to import.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    tbValidator('json', WorkspaceExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    tbValidator(
      'param',
      Type.Object({ workspaceId: Type.Optional(Type.String({ default: '{{workspaceId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/search', tbValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
