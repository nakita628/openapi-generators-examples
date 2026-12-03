import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateForVoiceHandler = new Hono().post(
  '/validate_for_voice',
  sValidator(
    'query',
    v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
