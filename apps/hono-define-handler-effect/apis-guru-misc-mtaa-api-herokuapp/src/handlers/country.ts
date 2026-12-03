import { Hono } from 'hono'
import {
  getCountryHandler,
  getCountryRegionHandler,
  getCountryRegionDistrictHandler,
  getCountryRegionDistrictWardHandler,
  getCountryRegionDistrictWardStreetHandler,
} from '../routes'

export const countryHandler = new Hono()
  .get(
    '/:country',
    getCountryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:country/:region',
    getCountryRegionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:country/:region/:district',
    getCountryRegionDistrictHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:country/:region/:district/:ward',
    getCountryRegionDistrictWardHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    getCountryRegionDistrictWardStreetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
