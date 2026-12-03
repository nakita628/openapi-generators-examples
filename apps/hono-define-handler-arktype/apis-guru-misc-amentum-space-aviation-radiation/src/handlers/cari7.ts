import { Hono } from 'hono'
import { getCari7AmbientDoseHandler, getCari7EffectiveDoseHandler } from '../routes'

export const cari7Handler = new Hono()
  .get(
    '/cari7/ambient_dose',
    getCari7AmbientDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cari7/effective_dose',
    getCari7EffectiveDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
