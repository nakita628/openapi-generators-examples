import { Hono } from 'hono'
import { getGrantsHandler, postGrantsHandler, getGrantsIdHandler } from '../routes'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    getGrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grants',
    postGrantsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grants/:id',
    getGrantsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
