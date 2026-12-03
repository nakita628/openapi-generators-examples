import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  sValidator('query', type({ number: 'string', 'callback?': 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
