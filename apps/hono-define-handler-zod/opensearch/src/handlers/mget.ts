import { Hono } from 'hono'
import { getMgetHandler, postMgetHandler } from '../routes'

export const mgetHandler = new Hono()
  .get(
    '/_mget',
    getMgetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_mget',
    postMgetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
