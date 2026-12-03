import { Hono } from 'hono'
import {
  getUserSettingsHandler,
  postUserSettingsHandler,
  getUserSettingsViewUserSettingIdHandler,
  postUserSettingsSetSettingUserIdUserSettingNameHandler,
  getUserSettingsGetSettingUserIdUserSettingNameHandler,
  deleteUserSettingsDeleteUserSettingIdHandler,
} from '../routes'

export const userSettingsHandler = new Hono()
  .get(
    '/user_settings',
    getUserSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_settings',
    postUserSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_settings/view/:userSettingId',
    getUserSettingsViewUserSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    postUserSettingsSetSettingUserIdUserSettingNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_settings/getSetting/:userId/:userSettingName',
    getUserSettingsGetSettingUserIdUserSettingNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    deleteUserSettingsDeleteUserSettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
