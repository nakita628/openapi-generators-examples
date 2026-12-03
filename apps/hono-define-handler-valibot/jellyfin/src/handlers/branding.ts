import { Hono } from 'hono'
import {
  getBrandingConfigurationHandler,
  getBrandingCssHandler,
  getBrandingCssCssHandler,
  getBrandingSplashscreenHandler,
  postBrandingSplashscreenHandler,
  deleteBrandingSplashscreenHandler,
} from '../routes'

export const brandingHandler = new Hono()
  .get(
    '/Branding/Configuration',
    getBrandingConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Branding/Css',
    getBrandingCssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Branding/Css.css',
    getBrandingCssCssHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Branding/Splashscreen',
    getBrandingSplashscreenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Branding/Splashscreen',
    postBrandingSplashscreenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Branding/Splashscreen',
    deleteBrandingSplashscreenHandler(async (c) => { throw new Error('Not implemented') }),
  )
