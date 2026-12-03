import { Hono } from 'hono'
import { getWindowshostingsHandler, getWindowshostingsDomainNameHandler } from '../routes'

export const windowshostingsHandler = new Hono()
  .get(
    '/windowshostings',
    getWindowshostingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/windowshostings/:domainName',
    getWindowshostingsDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
