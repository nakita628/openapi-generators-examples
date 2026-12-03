import { Hono } from 'hono'
import { getListsHandler, getListsIdHandler } from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists',
    getListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:id',
    getListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
