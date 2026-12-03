import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SlackMessageRequestSchema } from '../components'

export const slackHandler = new Hono()
  .get(
    '/slack',
    tbValidator(
      'query',
      Type.Object({
        channel: Type.String(),
        message: Type.Optional(Type.String()),
        base64_message: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/slack',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', SlackMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
