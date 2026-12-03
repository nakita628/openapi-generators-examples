import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  sValidator('form', v.partial(v.object({ file: v.file() }))),
  (c) => { throw new Error('Not implemented') },
)
