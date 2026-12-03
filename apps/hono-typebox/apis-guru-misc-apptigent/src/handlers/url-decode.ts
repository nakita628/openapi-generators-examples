import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  tbValidator(
    'json',
    Type.Object(
      { source: Type.String({ description: 'Encoded string variable or text value' }) },
      { examples: [{ source: 'The%20brown%20cow' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
