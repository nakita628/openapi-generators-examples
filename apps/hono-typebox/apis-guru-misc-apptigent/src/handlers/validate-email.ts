import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  tbValidator(
    'json',
    Type.Object(
      { source: Type.String({ description: 'String variable or text value' }) },
      { examples: [{ source: 'some user @ bademail-com' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
