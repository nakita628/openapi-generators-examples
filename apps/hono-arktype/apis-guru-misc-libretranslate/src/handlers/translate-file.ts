import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const translateFileHandler = new Hono().post(
  '/translate_file',
  sValidator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
