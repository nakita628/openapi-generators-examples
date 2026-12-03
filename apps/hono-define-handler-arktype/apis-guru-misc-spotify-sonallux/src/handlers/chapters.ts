import { Hono } from 'hono'
import { getChaptersHandler, getChaptersIdHandler } from '../routes'

export const chaptersHandler = new Hono()
  .get(
    '/chapters',
    getChaptersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chapters/:id',
    getChaptersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
