import { Hono } from 'hono'
import { getGetReadOnlyIDHandler, postGetReadOnlyIDHandler } from '../routes'

export const getReadOnlyIdHandler = new Hono()
  .get(
    '/getReadOnlyID',
    getGetReadOnlyIDHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getReadOnlyID',
    postGetReadOnlyIDHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
