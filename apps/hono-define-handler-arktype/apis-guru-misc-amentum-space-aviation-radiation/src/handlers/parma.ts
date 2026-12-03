import { Hono } from 'hono'
import {
  getParmaAmbientDoseHandler,
  getParmaDifferentialIntensityHandler,
  getParmaEffectiveDoseHandler,
} from '../routes'

export const parmaHandler = new Hono()
  .get(
    '/parma/ambient_dose',
    getParmaAmbientDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/parma/differential_intensity',
    getParmaDifferentialIntensityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/parma/effective_dose',
    getParmaEffectiveDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
