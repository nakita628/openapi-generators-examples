import { Hono } from 'hono'
import { getWaybackV1AvailableHandler, postWaybackV1AvailableHandler } from '../routes'

export const waybackHandler = new Hono()
  .get(
    '/wayback/v1/available',
    getWaybackV1AvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wayback/v1/available',
    postWaybackV1AvailableHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
