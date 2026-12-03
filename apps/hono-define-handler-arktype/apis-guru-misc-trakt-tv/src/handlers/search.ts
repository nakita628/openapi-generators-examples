import { Hono } from 'hono'
import { getSearchIdTypeIdHandler, getSearchTypeHandler } from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    getSearchIdTypeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/:type',
    getSearchTypeHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
