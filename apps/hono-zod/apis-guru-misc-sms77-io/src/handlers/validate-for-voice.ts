import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  sValidator('query', z.object({ number: z.string(), callback: z.url().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
