import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const unpackHandler = new Hono().post(
  '/unpack',
  sValidator('form', v.object({ file: v.pipe(v.file(), v.description('file')) })),
  (c) => { throw new Error('Not implemented') },
)
