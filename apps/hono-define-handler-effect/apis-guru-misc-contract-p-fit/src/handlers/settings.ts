import { Hono } from 'hono'
import {
  getSettingsDashboardHandler,
  patchSettingsDashboardHandler,
  getSettingsReviewHandler,
  patchSettingsReviewHandler,
} from '../routes'

export const settingsHandler = new Hono()
  .get(
    '/settings/dashboard',
    getSettingsDashboardHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/dashboard',
    patchSettingsDashboardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/settings/review',
    getSettingsReviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/settings/review',
    patchSettingsReviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
