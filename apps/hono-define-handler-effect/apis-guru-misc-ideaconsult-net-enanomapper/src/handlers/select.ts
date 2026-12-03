import { Hono } from 'hono'
import { getSelectHandler, postSelectHandler } from '../routes'

export const selectHandler = new Hono()
  .get(
    '/select',
    getSelectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/select',
    postSelectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
