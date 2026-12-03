import { Hono } from 'hono'
import {
  getBookletsBookletIdHandler,
  deleteBookletsBookletIdHandler,
  getBookletsHandler,
  postBookletsHandler,
} from '../routes'

export const bookletsHandler = new Hono()
  .get(
    '/booklets/:booklet_id',
    getBookletsBookletIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/booklets/:booklet_id',
    deleteBookletsBookletIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/booklets',
    getBookletsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/booklets',
    postBookletsHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
