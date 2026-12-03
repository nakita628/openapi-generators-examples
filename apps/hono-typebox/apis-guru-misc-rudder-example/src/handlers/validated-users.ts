import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    tbValidator(
      'json',
      Type.Object({
        validatedUsers: Type.Array(Type.String({ examples: ['John Do'] }), {
          description: 'list of user to put in validated list',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
