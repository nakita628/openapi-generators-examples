import { Hono } from 'hono'
import { getElementHandler, getElementSearchHandler, postElementSearchHandler } from '../routes'

export const elementHandler = new Hono()
  .get(
    '/element',
    getElementHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/element/search',
    getElementSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/element/search',
    postElementSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
