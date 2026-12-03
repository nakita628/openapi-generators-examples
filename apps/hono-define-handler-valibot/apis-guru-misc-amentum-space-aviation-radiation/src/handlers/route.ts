import { Hono } from 'hono'
import { getRouteAmbientDoseHandler, getRouteEffectiveDoseHandler } from '../routes'

export const routeHandler = new Hono()
  .get(
    '/route/ambient_dose',
    getRouteAmbientDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/route/effective_dose',
    getRouteEffectiveDoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
