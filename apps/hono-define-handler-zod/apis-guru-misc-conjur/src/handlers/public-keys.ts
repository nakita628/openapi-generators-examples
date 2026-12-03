import { Hono } from 'hono'
import { getPublicKeysAccountKindIdentifierHandler } from '../routes'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  getPublicKeysAccountKindIdentifierHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
