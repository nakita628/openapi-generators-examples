import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  sValidator('query', type({ text: type('string').describe('判定する対象の文字列') })),
  (c) => { throw new Error('Not implemented') },
)
