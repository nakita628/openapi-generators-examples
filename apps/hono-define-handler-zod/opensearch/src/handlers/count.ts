import { Hono } from 'hono'
import { getCountHandler, postCountHandler } from '../routes'

export const countHandler = new Hono()
  .get(
    '/_count',
    getCountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_count',
    postCountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
