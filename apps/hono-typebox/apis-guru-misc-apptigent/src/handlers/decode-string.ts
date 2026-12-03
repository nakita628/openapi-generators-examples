import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  tbValidator(
    'json',
    Type.Object(
      { source: Type.String({ description: 'Encoded string variable or text value' }) },
      { examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
