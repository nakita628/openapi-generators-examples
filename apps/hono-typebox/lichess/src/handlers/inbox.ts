import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  tbValidator('param', Type.Object({ username: Type.String({ examples: ['someplayer'] }) })),
  tbValidator(
    'form',
    Type.Object({ text: Type.String({ examples: ['Thank you for the game!'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
