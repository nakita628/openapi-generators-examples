import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

export const publicKeysHandler = new Hono().get(
  '/public_keys/:account/:kind/:identifier',
  tbValidator(
    'param',
    Type.Object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
