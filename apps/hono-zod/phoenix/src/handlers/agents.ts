import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  sValidator('param', z.object({ session_id: z.string() })),
  sValidator('json', LegacyChatRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
