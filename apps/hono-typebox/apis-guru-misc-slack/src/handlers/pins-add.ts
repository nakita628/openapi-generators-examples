import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.String({ description: 'Channel to pin the item in.' }),
      timestamp: Type.Optional(Type.String({ description: 'Timestamp of the message to pin.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
