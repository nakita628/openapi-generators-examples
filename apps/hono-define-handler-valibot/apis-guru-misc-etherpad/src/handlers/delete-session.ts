import { Hono } from 'hono'
import { getDeleteSessionHandler, postDeleteSessionHandler } from '../routes'

export const deleteSessionHandler = new Hono()
  .get(
    '/deleteSession',
    getDeleteSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/deleteSession',
    postDeleteSessionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
