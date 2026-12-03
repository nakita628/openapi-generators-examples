import { Hono } from 'hono'
import { getShowsHandler, getShowsIdHandler } from '../routes'

export const showsHandler = new Hono()
  .get(
    '/shows',
    getShowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shows/:id',
    getShowsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
