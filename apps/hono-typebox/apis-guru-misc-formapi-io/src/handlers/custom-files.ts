import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  tbValidator(
    'json',
    Type.Object(
      { cache_id: Type.String({ minLength: 1 }) },
      { additionalProperties: false, examples: [{ cache_id: '00000000000000001.pdf' }] },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
