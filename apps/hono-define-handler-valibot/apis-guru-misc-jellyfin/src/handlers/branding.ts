import { Hono } from 'hono'
import {
  getBrandingConfigurationHandler,
  getBrandingCssHandler,
  getBrandingCssCssHandler,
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
