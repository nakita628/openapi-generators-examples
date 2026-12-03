import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get('/predictor_settings', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/predictor_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/predictor_settings/:scope', sValidator('param', type({ scope: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/predictor_settings/:scope',
    sValidator('param', type({ scope: 'string' })),
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', PredictorSettingModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
