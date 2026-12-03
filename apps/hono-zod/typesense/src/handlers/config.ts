import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configHandler = new Hono().post(
  '/config',
  sValidator(
    'json',
    z
      .object({ 'log-slow-requests-time-ms': z.int() })
      .meta({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
