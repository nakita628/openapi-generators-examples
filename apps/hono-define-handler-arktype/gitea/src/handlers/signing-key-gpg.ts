import { Hono } from 'hono'
import { getSigningKeyGpgHandler } from '../routes'

export const signingKeyGpgHandler = new Hono().get(
  '/signing-key.gpg',
  getSigningKeyGpgHandler(async (c) => { throw new Error('Not implemented') }),
)
