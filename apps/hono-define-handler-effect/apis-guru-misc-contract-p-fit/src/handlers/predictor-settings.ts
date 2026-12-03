import { Hono } from 'hono'
import {
  getPredictorSettingsHandler,
  getPredictorSettingsScopeHandler,
  deletePredictorSettingsScopeHandler,
  patchPredictorSettingsScopeHandler,
} from '../routes'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    getPredictorSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/predictor_settings/:scope',
    getPredictorSettingsScopeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/predictor_settings/:scope',
    deletePredictorSettingsScopeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/predictor_settings/:scope',
    patchPredictorSettingsScopeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
