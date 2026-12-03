import { Hono } from 'hono'
import { getGetSubUserKeysHandler } from '../routes'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  getGetSubUserKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
