import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  sValidator('param', type({ session_id: 'string' })),
  sValidator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
