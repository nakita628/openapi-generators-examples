import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendWhisperBodySchema } from '../components'

export const whispersHandler = new Hono().post(
  '/whispers',
  sValidator('query', type({ from_user_id: 'string', to_user_id: 'string' })),
  sValidator('json', SendWhisperBodySchema),
  (c) => { throw new Error('Not implemented') },
)
