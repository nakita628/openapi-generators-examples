import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApplicationSchema, AppExportSchema, NameSearchSchema } from '../components'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    tbValidator(
      'header',
      Type.Object({ 'x-budibase-app-id': Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/applications/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/applications/:appId',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/unpublish',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/publish',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/import',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator(
      'form',
      Type.Object({
        encryptedPassword: Type.Optional(
          Type.String({ description: 'Password for the export if it is encrypted.' }),
        ),
        appExport: Type.String({ description: 'The app export to import.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    tbValidator(
      'param',
      Type.Object({ appId: Type.Optional(Type.String({ default: '{{appId}}' })) }),
    ),
    tbValidator('json', AppExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/applications/search', tbValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
