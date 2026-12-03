import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TokenUploadPayloadSchema } from '../components'

export const uploadHandler = new Hono().post(
  '/upload',
  tbValidator('query', Type.Object({ token: Type.String() })),
  tbValidator(
    'header',
    Type.Object({
      'content-range': Type.Optional(Type.String({ pattern: '^bytes [0-9]*-[0-9]*\\/[0-9]*$' })),
    }),
  ),
  tbValidator('form', TokenUploadPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
