import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DiscordMessageRequestSchema } from '../components'

export const discordHandler = new Hono()
  .get(
    '/discord',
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
    '/discord',
    tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
    tbValidator('json', DiscordMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
