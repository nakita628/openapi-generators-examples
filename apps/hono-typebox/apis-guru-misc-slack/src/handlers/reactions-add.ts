import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.String({
        description: 'Channel where the message to add reaction to was posted.',
      }),
      name: Type.String({ description: 'Reaction (emoji) name.' }),
      timestamp: Type.String({ description: 'Timestamp of the message to add reaction to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
