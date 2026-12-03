import { Hono } from 'hono'
import { getAuthenticationOptionsHandler, putAuthenticationOptionsHandler } from '../routes'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    getAuthenticationOptionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authentication-options',
    putAuthenticationOptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
