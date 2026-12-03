import { Hono } from 'hono'
import { getApisHandler, getApisApiVersionRestHandler } from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis',
    getApisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/:api/:version/rest',
    getApisApiVersionRestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
