import { Hono } from 'hono'
import { postSearchHandler, postSearchFuzzyHandler } from '../routes'

export const searchHandler = new Hono()
  .post(
    '/search',
    postSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/fuzzy',
    postSearchFuzzyHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
