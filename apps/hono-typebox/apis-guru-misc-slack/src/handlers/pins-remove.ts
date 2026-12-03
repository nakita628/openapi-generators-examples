import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.String({ description: 'Channel where the item is pinned to.' }),
      timestamp: Type.Optional(Type.String({ description: 'Timestamp of the message to un-pin.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
