import { Hono } from 'hono'
import { getPublicKeyHandler } from '../routes'

export const publicKeyHandler = new Hono().get(
  '/publicKey',
  getPublicKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
