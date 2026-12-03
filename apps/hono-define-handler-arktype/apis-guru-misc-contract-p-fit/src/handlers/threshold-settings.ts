import { Hono } from 'hono'
import {
  getThresholdSettingsHandler,
  getThresholdSettingsScopeHandler,
  deleteThresholdSettingsScopeHandler,
  patchThresholdSettingsScopeHandler,
} from '../routes'

export const thresholdSettingsHandler = new Hono()
  .get(
    '/threshold_settings',
    getThresholdSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/threshold_settings/:scope',
    getThresholdSettingsScopeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/threshold_settings/:scope',
    deleteThresholdSettingsScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/threshold_settings/:scope',
    patchThresholdSettingsScopeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
