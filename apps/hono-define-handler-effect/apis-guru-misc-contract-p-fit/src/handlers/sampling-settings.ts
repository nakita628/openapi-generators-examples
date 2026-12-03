import { Hono } from 'hono'
import {
  getSamplingSettingsHandler,
  getSamplingSettingsScopeHandler,
  deleteSamplingSettingsScopeHandler,
  patchSamplingSettingsScopeHandler,
} from '../routes'

export const samplingSettingsHandler = new Hono()
  .get(
    '/sampling_settings',
    getSamplingSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sampling_settings/:scope',
    getSamplingSettingsScopeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sampling_settings/:scope',
    deleteSamplingSettingsScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sampling_settings/:scope',
    patchSamplingSettingsScopeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
