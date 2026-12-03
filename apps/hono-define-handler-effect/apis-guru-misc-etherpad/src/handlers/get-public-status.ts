import { Hono } from 'hono'
import { getGetPublicStatusHandler, postGetPublicStatusHandler } from '../routes'

export const getPublicStatusHandler = new Hono()
  .get(
    '/getPublicStatus',
    getGetPublicStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getPublicStatus',
    postGetPublicStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
