import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    tbValidator('query', Type.Object({ Code: Type.String({ examples: ['HFIHA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    tbValidator(
      'json',
      Type.Object({
        Code: Type.Optional(Type.String({ examples: ['OJFOA'] })),
        Secret: Type.Optional(Type.String({ examples: [123456] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
