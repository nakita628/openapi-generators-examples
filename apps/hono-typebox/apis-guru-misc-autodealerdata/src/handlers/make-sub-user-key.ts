import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EndpointListSchema } from '../components'

export const makeSubUserKeyHandler = new Hono().post(
  '/makeSubUserKey',
  tbValidator(
    'query',
    Type.Object({
      apiID: Type.String(),
      apiKey: Type.String(),
      siteName: Type.Optional(Type.String({ default: 'localhost' })),
    }),
  ),
  tbValidator('json', EndpointListSchema),
  (c) => { throw new Error('Not implemented') },
)
