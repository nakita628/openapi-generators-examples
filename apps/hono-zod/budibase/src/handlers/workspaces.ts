import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WorkspaceSchema, WorkspaceExportSchema, NameSearchSchema } from '../components'

export const workspacesHandler = new Hono()
  .post('/workspaces', sValidator('json', WorkspaceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/publish',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/import',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    sValidator(
      'form',
      z.object({
        encryptedPassword: z
          .string()
          .meta({ description: 'Password for the file if it is encrypted.' })
          .exactOptional(),
        file: z.file().meta({ description: 'The export to import.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/export',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    sValidator('json', WorkspaceExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/groups',
    sValidator('param', z.object({ workspaceId: z.string().default('{{workspaceId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/workspaces/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
