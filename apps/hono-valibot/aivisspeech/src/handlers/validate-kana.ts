import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  sValidator(
    'query',
    v.object({ text: v.pipe(v.string(), v.description('判定する対象の文字列')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
