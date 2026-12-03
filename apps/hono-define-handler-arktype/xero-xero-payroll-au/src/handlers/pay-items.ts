import { Hono } from 'hono'
import { getPayItemsHandler, postPayItemsHandler } from '../routes'

export const payItemsHandler = new Hono()
  .get(
    '/PayItems',
    getPayItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PayItems',
    postPayItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
