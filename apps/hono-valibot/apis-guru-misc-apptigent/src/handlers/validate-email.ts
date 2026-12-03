import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  sValidator(
    'json',
    v.pipe(
      v.object({ source: v.pipe(v.string(), v.description('String variable or text value')) }),
      v.metadata({ examples: [{ source: 'some user @ bademail-com' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
