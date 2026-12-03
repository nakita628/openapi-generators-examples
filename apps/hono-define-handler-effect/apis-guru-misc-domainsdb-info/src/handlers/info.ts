import { Hono } from 'hono'
import {
  getInfoApiHandler,
  getInfoStatIndexHandler,
  getInfoStatZoneHandler,
  getInfoTldIndexHandler,
  getInfoTldZoneHandler,
} from '../routes'

export const infoHandler = new Hono()
  .get(
    '/info/api',
    getInfoApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/stat/',
    getInfoStatIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/stat/:zone',
    getInfoStatZoneHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/tld/',
    getInfoTldIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/info/tld/:zone',
    getInfoTldZoneHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
