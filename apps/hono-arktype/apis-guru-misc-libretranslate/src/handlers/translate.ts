import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const translateHandler = new Hono().post(
  '/translate',
  sValidator('form', type('string')),
  (c) => { throw new Error('Not implemented') },
)
