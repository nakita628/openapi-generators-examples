import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  tbValidator(
    'query',
    Type.Object({ number: Type.String(), 'country-code': Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
