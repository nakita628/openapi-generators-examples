import { Hono } from 'hono'
import {
  getMiscRefreshExtensionSettingsHandler,
  postMiscRefreshExtensionSettingsHandler,
} from '../routes'

export const miscHandler = new Hono()
  .get(
    '/misc/refreshExtensionSettings',
    getMiscRefreshExtensionSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/misc/refreshExtensionSettings',
    postMiscRefreshExtensionSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
