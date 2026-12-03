import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({
          description:
            'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
        }),
      ),
      file: Type.Optional(Type.String({ description: 'File to remove star from.' })),
      file_comment: Type.Optional(
        Type.String({ description: 'File comment to remove star from.' }),
      ),
      timestamp: Type.Optional(
        Type.String({ description: 'Timestamp of the message to remove star from.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
