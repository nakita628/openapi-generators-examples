import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  sValidator('query', z.object({ text: z.string().meta({ description: '判定する対象の文字列' }) })),
  (c) => { throw new Error('Not implemented') },
)
