import { Hono } from 'hono'
import {
  getLiteratureHandler,
  getLiteratureSearchHandler,
  postLiteratureSearchHandler,
} from '../routes'

export const literatureHandler = new Hono()
  .get(
    '/literature',
    getLiteratureHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/literature/search',
    getLiteratureSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/literature/search',
    postLiteratureSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
