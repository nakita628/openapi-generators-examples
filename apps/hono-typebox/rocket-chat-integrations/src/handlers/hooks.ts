import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    tbValidator('param', Type.Object({ integrationId: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    tbValidator('param', Type.Object({ integrationId: Type.String(), token: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ text: Type.String({ description: 'The message text to post.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
