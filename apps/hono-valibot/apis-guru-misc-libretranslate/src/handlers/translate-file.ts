import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  sValidator(
    'form',
    v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
