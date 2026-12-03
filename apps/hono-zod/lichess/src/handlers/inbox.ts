import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inboxHandler = new Hono().post(
  '/inbox/:username',
  sValidator('param', z.object({ username: z.string().meta({ examples: ['someplayer'] }) })),
  sValidator(
    'form',
    z.object({ text: z.string().meta({ examples: ['Thank you for the game!'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
