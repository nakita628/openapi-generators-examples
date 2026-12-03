import { Hono } from 'hono'
import {
  getCrmExtensionsVideoconferencing202609SettingsAppIdHandler,
  putCrmExtensionsVideoconferencing202609SettingsAppIdHandler,
  deleteCrmExtensionsVideoconferencing202609SettingsAppIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    getCrmExtensionsVideoconferencing202609SettingsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    putCrmExtensionsVideoconferencing202609SettingsAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/extensions/videoconferencing/2026-09/settings/:appId',
    deleteCrmExtensionsVideoconferencing202609SettingsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
