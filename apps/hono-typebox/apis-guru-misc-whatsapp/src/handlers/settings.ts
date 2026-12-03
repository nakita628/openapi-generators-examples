import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .post(
    '/settings/account/two-step',
    tbValidator('json', EnableTwoStepRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/settings/account/two-step', (c) => { throw new Error('Not implemented') })
  .get('/settings/application', (c) => { throw new Error('Not implemented') })
  .delete('/settings/application', (c) => { throw new Error('Not implemented') })
  .patch('/settings/application', tbValidator('json', ApplicationSettingsSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/application/media/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/application/media/providers',
    tbValidator('json', Type.Array(MediaProviderSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/application/media/providers/:ProviderName',
    tbValidator('param', Type.Object({ ProviderName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/backup', tbValidator('json', BackupSettingsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/business/profile', (c) => { throw new Error('Not implemented') })
  .post('/settings/business/profile', tbValidator('json', BusinessProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/profile/about', (c) => { throw new Error('Not implemented') })
  .patch('/settings/profile/about', tbValidator('json', ProfileAboutSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/profile/photo',
    tbValidator('query', Type.Object({ format: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/profile/photo',
    tbValidator('form', Type.Object({ File: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/settings/profile/photo', (c) => { throw new Error('Not implemented') })
  .post('/settings/restore', tbValidator('json', RestoreSettingsRequestBodySchema), (c) => { throw new Error('Not implemented') })
