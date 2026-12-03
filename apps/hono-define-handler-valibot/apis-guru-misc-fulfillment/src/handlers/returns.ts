import { Hono } from 'hono'
import { getReturnsHandler, putReturnsHandler } from '../routes'

export const returnsHandler = new Hono()
  .get(
    '/returns',
    getReturnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/returns',
    putReturnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
