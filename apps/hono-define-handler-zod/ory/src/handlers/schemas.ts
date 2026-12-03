import { Hono } from 'hono'
import { getSchemasHandler, getSchemasIdHandler } from '../routes'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    getSchemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schemas/:id',
    getSchemasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
