import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(EnableTwoStepRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/settings/account/two-step', (c) => { throw new Error('Not implemented') })
  .get('/settings/application', (c) => { throw new Error('Not implemented') })
  .delete('/settings/application', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/application',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/application/media/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/application/media/providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(MediaProviderSchema).annotate({ description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/application/media/providers/:ProviderName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ProviderName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/backup',
    sValidator('json', Schema.toStandardSchemaV1(BackupSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/business/profile', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/business/profile',
    sValidator('json', Schema.toStandardSchemaV1(BusinessProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/settings/profile/about', (c) => { throw new Error('Not implemented') })
  .patch(
    '/settings/profile/about',
    sValidator('json', Schema.toStandardSchemaV1(ProfileAboutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/profile/photo',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/settings/profile/photo',
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/settings/profile/photo', (c) => { throw new Error('Not implemented') })
  .post(
    '/settings/restore',
    sValidator('json', Schema.toStandardSchemaV1(RestoreSettingsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
