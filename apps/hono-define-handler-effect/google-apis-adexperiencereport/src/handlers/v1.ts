import { Hono } from 'hono'
import { getV1ViolatingSitesHandler, getV1NameHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/violatingSites',
    getV1ViolatingSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
