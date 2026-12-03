import { Hono } from 'hono'
import {
  getMeHandler,
  getMeSettingsHandler,
  putMeSettingsCategoryHandler,
  deleteMeSettingsCategoryHandler,
  postMeDashboardsResetHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/settings',
    getMeSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/settings/:category',
    putMeSettingsCategoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/settings/:category',
    deleteMeSettingsCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/dashboards/reset',
    postMeDashboardsResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
