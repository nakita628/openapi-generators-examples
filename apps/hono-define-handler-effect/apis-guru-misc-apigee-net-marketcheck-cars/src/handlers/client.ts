import { Hono } from 'hono'
import { getClientConfigureGetHandler, postClientConfigureSetHandler } from '../routes'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    getClientConfigureGetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/client/configure/set',
    postClientConfigureSetHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
