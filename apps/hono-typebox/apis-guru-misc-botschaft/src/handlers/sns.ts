import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SnsMessageRequestSchema } from '../components'

export const snsHandler = new Hono()
  .get(
    '/sns',
    tbValidator(
      'query',
      Type.Object({
        message: Type.Optional(Type.String()),
        base64_message: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sns',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
