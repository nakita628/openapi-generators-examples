import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  tbValidator('query', Type.Object({ text: Type.String({ description: '判定する対象の文字列' }) })),
  (c) => { throw new Error('Not implemented') },
)
