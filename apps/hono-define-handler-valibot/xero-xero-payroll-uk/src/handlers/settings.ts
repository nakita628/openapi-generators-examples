import { Hono } from 'hono'
import { getSettingsHandler, getSettingsTrackingCategoriesHandler } from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/Settings',
    getSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Settings/trackingCategories',
    getSettingsTrackingCategoriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
