import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApplicationSchema, AppExportSchema, NameSearchSchema } from '../components'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    sValidator('header', type({ 'x-budibase-app-id': 'string' })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/applications/:appId', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/applications/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', ApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/applications/:appId', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/applications/:appId/unpublish', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/applications/:appId/publish', sValidator('param', type({ appId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/applications/:appId/import',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'form',
      type({
        'encryptedPassword?': type('string').describe(
          'Password for the export if it is encrypted.',
        ),
        appExport: type('File').describe('The app export to import.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/applications/:appId/export',
    sValidator('param', type({ appId: 'string' })),
    sValidator('json', AppExportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/applications/search', sValidator('json', NameSearchSchema), (c) => { throw new Error('Not implemented') })
