import { Hono } from 'hono'
import { getSpinsHandler, postSpinsHandler, getSpinsIdHandler } from '../routes'

export const spinsHandler = new Hono()
  .get(
    '/spins',
    getSpinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/spins',
    postSpinsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/spins/:id',
    getSpinsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
