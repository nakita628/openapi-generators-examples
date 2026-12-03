import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const listSubscribedAddressesHandler = new Hono().post(
  '/listSubscribedAddresses',
  tbValidator(
    'header',
    Type.Object({
      'content-type': Type.String({ examples: ['application/json'] }),
      authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
