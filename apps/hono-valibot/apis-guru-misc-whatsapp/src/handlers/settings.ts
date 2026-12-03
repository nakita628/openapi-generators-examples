import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApplicationSettingsSchema,
  BackupSettingsRequestBodySchema,
  BusinessProfileSchema,
  EnableTwoStepRequestBodySchema,
  MediaProviderSchema,
  ProfileAboutSchema,
  RestoreSettingsRequestBodySchema,
} from '../components'

export const settingsHandler = new Hono()
  .post('/settings/account/two-step', sValidator('json', EnableTwoStepRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete('/settings/account/two-step', (c) => { throw new Error('Not implemented') })
  .get('/settings/application', (c) => { throw new Error('Not implemented') })
  .delete('/settings/application', (c) => { throw new Error('Not implemented') })
  .patch('/settings/application', sValidator('json', ApplicationSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/application/media/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/application/media/providers',
    sValidator('json', v.pipe(v.array(MediaProviderSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/application/media/providers/:ProviderName',
    sValidator('param', v.object({ ProviderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/backup', sValidator('json', BackupSettingsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/business/profile', (c) => { throw new Error('Not implemented') })
  .post('/settings/business/profile', sValidator('json', BusinessProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/profile/about', (c) => { throw new Error('Not implemented') })
  .patch('/settings/profile/about', sValidator('json', ProfileAboutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/profile/photo',
    sValidator('query', v.partial(v.object({ format: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/profile/photo', sValidator('form', v.object({ File: v.file() })), (c) => { throw new Error('Not implemented') })
  .delete('/settings/profile/photo', (c) => { throw new Error('Not implemented') })
  .post('/settings/restore', sValidator('json', RestoreSettingsRequestBodySchema), (c) => { throw new Error('Not implemented') })
