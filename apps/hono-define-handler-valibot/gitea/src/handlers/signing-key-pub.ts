import { Hono } from 'hono'
import { getSigningKeyPubHandler } from '../routes'

export const signingKeyPubHandler = new Hono().get(
  '/signing-key.pub',
  getSigningKeyPubHandler(async (c) => { throw new Error('Not implemented') }),
)
