import { Hono } from 'hono'
import { getGetPadIDHandler, postGetPadIDHandler } from '../routes'

export const getPadIdHandler = new Hono()
  .get(
    '/getPadID',
    getGetPadIDHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getPadID',
    postGetPadIDHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
