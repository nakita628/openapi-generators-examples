import { Hono } from 'hono'
import {
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler,
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/theming/api/v1/theme/:themeId/enable',
    putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/theming/api/v1/theme/:themeId',
    deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
