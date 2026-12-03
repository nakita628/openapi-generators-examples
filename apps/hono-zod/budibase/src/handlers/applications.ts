import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApplicationSchema, AppExportSchema, NameSearchSchema } from '../components'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    sValidator('header', z.object({ 'x-budibase-app-id': z.string().default('{{appId}}') })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:appId',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/applications/:appId',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/applications/:appId',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/unpublish',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/publish',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/import',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    sValidator(
      'form',
      z.object({
        encryptedPassword: z
          .string()
          .meta({ description: 'Password for the export if it is encrypted.' })
          .exactOptional(),
        appExport: z.file().meta({ description: 'The app export to import.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    sValidator('param', z.object({ appId: z.string().default('{{appId}}') })),
    sValidator('json', AppExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/applications/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
