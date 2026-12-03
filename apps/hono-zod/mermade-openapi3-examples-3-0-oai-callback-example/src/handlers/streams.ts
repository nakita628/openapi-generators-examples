import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const streamsHandler = new Hono().post(
  '/streams',
  sValidator(
    'query',
    z.object({ callbackUrl: z.url().meta({ examples: ['https://tonys-server.com'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
