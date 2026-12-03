import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({
          description: 'Channel where the message to remove reaction from was posted.',
        }),
      ),
      file: Type.Optional(Type.String({ description: 'File to remove reaction from.' })),
      file_comment: Type.Optional(
        Type.String({ description: 'File comment to remove reaction from.' }),
      ),
      name: Type.String({ description: 'Reaction (emoji) name.' }),
      timestamp: Type.Optional(
        Type.String({ description: 'Timestamp of the message to remove reaction from.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
