import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendWhisperBodySchema } from '../components'

export const whispersHandler = new Hono().post(
  '/whispers',
  sValidator('query', z.object({ from_user_id: z.string(), to_user_id: z.string() })),
  sValidator('json', SendWhisperBodySchema),
  (c) => { throw new Error('Not implemented') },
)
