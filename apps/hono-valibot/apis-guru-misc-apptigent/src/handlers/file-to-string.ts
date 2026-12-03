import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  sValidator(
    'form',
    v.object({ file: v.pipe(v.file(), v.description('Source file (10MB limit)')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
