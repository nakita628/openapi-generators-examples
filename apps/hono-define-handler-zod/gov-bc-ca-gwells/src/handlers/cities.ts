import { Hono } from 'hono'
import { getCitiesDrillersIndexHandler, getCitiesInstallersIndexHandler } from '../routes'

export const citiesHandler = new Hono()
  .get(
    '/cities/drillers/',
    getCitiesDrillersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cities/installers/',
    getCitiesInstallersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
