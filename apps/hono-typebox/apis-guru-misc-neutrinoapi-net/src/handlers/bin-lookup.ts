import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  tbValidator(
    'query',
    Type.Object({ 'bin-number': Type.String(), 'customer-ip': Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
