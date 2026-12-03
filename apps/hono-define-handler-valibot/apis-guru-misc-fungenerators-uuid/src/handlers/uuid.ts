import { Hono } from 'hono'
import { getUuidHandler, postUuidHandler, getUuidVersionVersionHandler } from '../routes'

export const uuidHandler = new Hono()
  .get(
    '/uuid',
    getUuidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uuid',
    postUuidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uuid/version/:version',
    getUuidVersionVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
