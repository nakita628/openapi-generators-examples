import { Hono } from 'hono'
import { getPopsHandler, getPopsIdHandler } from '../routes'

export const popsHandler = new Hono()
  .get(
    '/pops',
    getPopsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/pops/:id',
    getPopsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
