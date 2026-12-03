import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatePollBodySchema, EndPollBodySchema } from '../components'

export const pollsHandler = new Hono()
  .get(
    '/polls',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/polls', tbValidator('json', CreatePollBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/polls', tbValidator('json', EndPollBodySchema), (c) => { throw new Error('Not implemented') })
