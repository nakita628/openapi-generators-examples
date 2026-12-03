import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const streamsHandler = new Hono().post(
  '/streams',
  tbValidator(
    'query',
    Type.Object({
      callbackUrl: Type.String({ format: 'uri', examples: ['https://tonys-server.com'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
