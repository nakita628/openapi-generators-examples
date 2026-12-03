import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({
          description:
            'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
        }),
      ),
      file: Type.Optional(Type.String({ description: 'File to add star to.' })),
      file_comment: Type.Optional(Type.String({ description: 'File comment to add star to.' })),
      timestamp: Type.Optional(
        Type.String({ description: 'Timestamp of the message to add star to.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
