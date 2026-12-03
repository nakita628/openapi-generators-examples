import { Hono } from 'hono'
import {
  getTimezoneHandler,
  getTimezoneAreaHandler,
  getTimezoneAreaTxtHandler,
  getTimezoneAreaLocationHandler,
  getTimezoneAreaLocationTxtHandler,
  getTimezoneAreaLocationRegionHandler,
  getTimezoneAreaLocationRegionTxtHandler,
} from '../routes'

export const timezoneHandler = new Hono()
  .get(
    '/timezone',
    getTimezoneHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area',
    getTimezoneAreaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area.txt',
    getTimezoneAreaTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area/:location',
    getTimezoneAreaLocationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area/:location.txt',
    getTimezoneAreaLocationTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area/:location/:region',
    getTimezoneAreaLocationRegionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/timezone/:area/:location/:region.txt',
    getTimezoneAreaLocationRegionTxtHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
