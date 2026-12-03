import { Hono } from 'hono'
import { getV4DomainsHandler, getV4DomainsNameHandler } from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/domains',
    getV4DomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/domains/:name',
    getV4DomainsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
