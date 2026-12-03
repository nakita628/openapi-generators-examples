import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SendWhisperBodySchema } from '../components'

export const whispersHandler = new Hono().post(
  '/whispers',
  sValidator('query', v.object({ from_user_id: v.string(), to_user_id: v.string() })),
  sValidator('json', SendWhisperBodySchema),
  (c) => { throw new Error('Not implemented') },
)
