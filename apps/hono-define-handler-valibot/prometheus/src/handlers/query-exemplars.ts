import { Hono } from 'hono'
import { getQueryExemplarsHandler, postQueryExemplarsHandler } from '../routes'

export const queryExemplarsHandler = new Hono()
  .get(
    '/query_exemplars',
    getQueryExemplarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/query_exemplars',
    postQueryExemplarsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
