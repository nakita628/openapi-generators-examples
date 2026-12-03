import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  tbValidator('query', Type.Object({ trackToken: Type.Optional(Type.String({ examples: [''] })) })),
  (c) => { throw new Error('Not implemented') },
)
