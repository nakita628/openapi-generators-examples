import { Hono } from 'hono'
import { getSetPublicStatusHandler, postSetPublicStatusHandler } from '../routes'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    getSetPublicStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setPublicStatus',
    postSetPublicStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
