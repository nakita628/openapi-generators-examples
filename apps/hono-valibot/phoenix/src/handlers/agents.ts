import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  sValidator('param', v.object({ session_id: v.string() })),
  sValidator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
