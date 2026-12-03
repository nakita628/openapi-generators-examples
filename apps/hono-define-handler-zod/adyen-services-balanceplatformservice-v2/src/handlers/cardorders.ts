import { Hono } from 'hono'
import { getCardordersHandler, getCardordersIdItemsHandler } from '../routes'

export const cardordersHandler = new Hono()
  .get(
    '/cardorders',
    getCardordersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cardorders/:id/items',
    getCardordersIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
