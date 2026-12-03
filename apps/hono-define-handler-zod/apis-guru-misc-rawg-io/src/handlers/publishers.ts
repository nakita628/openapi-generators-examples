import { Hono } from 'hono'
import { getPublishersHandler, getPublishersIdHandler } from '../routes'

export const publishersHandler = new Hono()
  .get(
    '/publishers',
    getPublishersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/publishers/:id',
    getPublishersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
