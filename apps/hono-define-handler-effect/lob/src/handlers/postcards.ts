import { Hono } from 'hono'
import {
  getPostcardsPscIdHandler,
  deletePostcardsPscIdHandler,
  getPostcardsHandler,
  postPostcardsHandler,
} from '../routes'

export const postcardsHandler = new Hono()
  .get(
    '/postcards/:psc_id',
    getPostcardsPscIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/postcards/:psc_id',
    deletePostcardsPscIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/postcards',
    getPostcardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/postcards',
    postPostcardsHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
