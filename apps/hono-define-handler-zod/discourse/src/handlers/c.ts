import { Hono } from 'hono'
import { getCSlugIdJsonHandler, getCIdShowJsonHandler } from '../routes'

export const cHandler = new Hono()
  .get(
    '/c/:slug/:id.json',
    getCSlugIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/c/:id/show.json',
    getCIdShowJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
