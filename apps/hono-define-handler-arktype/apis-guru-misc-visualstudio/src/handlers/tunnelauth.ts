import { Hono } from 'hono'
import { getTunnelauthHandler, postTunnelauthHandler } from '../routes'

export const tunnelauthHandler = new Hono()
  .get(
    '/tunnelauth',
    getTunnelauthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tunnelauth',
    postTunnelauthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
