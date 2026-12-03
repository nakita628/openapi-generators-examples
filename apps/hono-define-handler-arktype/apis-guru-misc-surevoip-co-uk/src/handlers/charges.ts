import { Hono } from 'hono'
import { getChargesHandler, postChargesHandler } from '../routes'

export const chargesHandler = new Hono()
  .get(
    '/charges',
    getChargesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/charges',
    postChargesHandler(async (c) => { throw new Error('Not implemented') }),
  )
