import { Hono } from 'hono'
import { postIdentityGetHandler, postIdentityMatchHandler } from '../routes'

export const identityHandler = new Hono()
  .post(
    '/identity/get',
    postIdentityGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/identity/match',
    postIdentityMatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
