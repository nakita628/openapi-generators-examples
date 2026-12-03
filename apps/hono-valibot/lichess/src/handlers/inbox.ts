import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  sValidator(
    'param',
    v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['someplayer'] })) }),
  ),
  sValidator(
    'form',
    v.object({ text: v.pipe(v.string(), v.metadata({ examples: ['Thank you for the game!'] })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
