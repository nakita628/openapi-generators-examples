import { Elysia } from 'elysia'
import {
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    GeneralAPISettings: GeneralAPISettingsSchema,
    GeneralAttachmentSettings: GeneralAttachmentSettingsSchema,
    GeneralRepoSettings: GeneralRepoSettingsSchema,
    GeneralUISettings: GeneralUISettingsSchema,
  })
  .get('/settings/api', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GeneralAPISettings' },
    detail: {
      tags: ['settings'],
      summary: "Get instance's global settings for api",
      operationId: 'getGeneralAPISettings',
    },
  })
  .get('/settings/attachment', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GeneralAttachmentSettings' },
    detail: {
      tags: ['settings'],
      summary: "Get instance's global settings for Attachment",
      operationId: 'getGeneralAttachmentSettings',
    },
  })
  .get('/settings/repository', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GeneralRepoSettings' },
    detail: {
      tags: ['settings'],
      summary: "Get instance's global settings for repositories",
      operationId: 'getGeneralRepositorySettings',
    },
  })
  .get('/settings/ui', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GeneralUISettings' },
    detail: {
      tags: ['settings'],
      summary: "Get instance's global settings for ui",
      operationId: 'getGeneralUISettings',
    },
  })
