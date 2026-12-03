import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  sValidator(
    'json',
    v.pipe(
      v.strictObject({ cache_id: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.metadata({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
