import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictor_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/predictor_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictor_settings/:scope',
    sValidator('param', v.object({ scope: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', PredictorSettingModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
