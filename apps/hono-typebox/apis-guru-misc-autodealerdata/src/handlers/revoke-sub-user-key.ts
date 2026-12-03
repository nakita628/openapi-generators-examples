import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  tbValidator(
    'query',
    Type.Object({ apiID: Type.String(), apiKey: Type.String(), subUserKeyUUID: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
