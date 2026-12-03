import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApplicationSchema, AppExportSchema, NameSearchSchema } from '../components'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    sValidator('header', v.object({ 'x-budibase-app-id': v.optional(v.string(), '{{appId}}') })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:appId',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/applications/:appId',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/applications/:appId',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/unpublish',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/publish',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/import',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    sValidator(
      'form',
      v.object({
        encryptedPassword: v.optional(
          v.pipe(v.string(), v.description('Password for the export if it is encrypted.')),
        ),
        appExport: v.pipe(v.file(), v.description('The app export to import.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    sValidator('param', v.object({ appId: v.optional(v.string(), '{{appId}}') })),
    sValidator('json', AppExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/applications/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
