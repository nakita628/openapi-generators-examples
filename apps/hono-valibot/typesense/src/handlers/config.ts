import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configHandler = new Hono().post(
  '/config',
  sValidator(
    'json',
    v.pipe(
      v.object({ 'log-slow-requests-time-ms': v.pipe(v.number(), v.integer()) }),
      v.metadata({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
