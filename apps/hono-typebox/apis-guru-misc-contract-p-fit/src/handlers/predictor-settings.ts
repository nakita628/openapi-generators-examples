import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PredictorSettingModelSchema } from '../components'

export const predictorSettingsHandler = new Hono()
  .get(
    '/predictor_settings',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictor_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/predictor_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/predictor_settings/:scope',
    tbValidator('param', Type.Object({ scope: Type.String() })),
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', PredictorSettingModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
