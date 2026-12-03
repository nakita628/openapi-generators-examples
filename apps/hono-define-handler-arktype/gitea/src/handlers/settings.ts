import { Hono } from 'hono'
import {
  getSettingsApiHandler,
  getSettingsAttachmentHandler,
  getSettingsRepositoryHandler,
  getSettingsUiHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/api',
    getSettingsApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/attachment',
    getSettingsAttachmentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/repository',
    getSettingsRepositoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/ui',
    getSettingsUiHandler(async (c) => { throw new Error('Not implemented') }),
  )
