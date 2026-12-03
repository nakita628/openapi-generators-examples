import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  sValidator(
    'json',
    z
      .object({ source: z.string().meta({ description: 'String variable or text value' }) })
      .meta({ examples: [{ source: 'some user @ bademail-com' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
