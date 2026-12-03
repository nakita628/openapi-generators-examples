import { Hono } from 'hono'
import { getPresencesHandler, getPresencesIdHandler } from '../routes'

export const presencesHandler = new Hono()
  .get(
    '/presences',
    getPresencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/presences/:id',
    getPresencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
