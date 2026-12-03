import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  tbValidator('param', Type.Object({ session_id: Type.String() })),
  tbValidator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
