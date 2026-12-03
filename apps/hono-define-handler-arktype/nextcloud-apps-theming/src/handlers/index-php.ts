import { Hono } from 'hono'
import {
  getIndexPhpAppsThemingThemeThemeIdCssHandler,
  getIndexPhpAppsThemingImageKeyHandler,
  getIndexPhpAppsThemingManifestAppHandler,
  getIndexPhpAppsThemingFaviconAppHandler,
  getIndexPhpAppsThemingIconAppHandler,
  getIndexPhpAppsThemingImgAppImageHandler,
  getIndexPhpAppsThemingBackgroundHandler,
  postIndexPhpAppsThemingBackgroundTypeHandler,
  deleteIndexPhpAppsThemingBackgroundCustomHandler,
} from '../routes'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/theming/theme/:themeId.css',
    getIndexPhpAppsThemingThemeThemeIdCssHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/image/:key',
    getIndexPhpAppsThemingImageKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/manifest/:app',
    getIndexPhpAppsThemingManifestAppHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/favicon/:app',
    getIndexPhpAppsThemingFaviconAppHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/icon/:app',
    getIndexPhpAppsThemingIconAppHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/img/:app/:image',
    getIndexPhpAppsThemingImgAppImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/index.php/apps/theming/background',
    getIndexPhpAppsThemingBackgroundHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/index.php/apps/theming/background/:type',
    postIndexPhpAppsThemingBackgroundTypeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/index.php/apps/theming/background/custom',
    deleteIndexPhpAppsThemingBackgroundCustomHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
