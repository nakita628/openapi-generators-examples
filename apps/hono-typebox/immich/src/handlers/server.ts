import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LicenseKeyDtoSchema } from '../components'

export const serverHandler = new Hono()
  .get('/server/about', (c) => { throw new Error('Not implemented') })
  .get('/server/apk-links', (c) => { throw new Error('Not implemented') })
  .get('/server/config', (c) => { throw new Error('Not implemented') })
  .get('/server/features', (c) => { throw new Error('Not implemented') })
  .get('/server/license', (c) => { throw new Error('Not implemented') })
  .put('/server/license', tbValidator('json', LicenseKeyDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/server/license', (c) => { throw new Error('Not implemented') })
  .get('/server/media-types', (c) => { throw new Error('Not implemented') })
  .get('/server/ping', (c) => { throw new Error('Not implemented') })
  .get('/server/statistics', (c) => { throw new Error('Not implemented') })
  .get('/server/storage', (c) => { throw new Error('Not implemented') })
  .get('/server/version', (c) => { throw new Error('Not implemented') })
  .get('/server/version-check', (c) => { throw new Error('Not implemented') })
  .get('/server/version-history', (c) => { throw new Error('Not implemented') })
