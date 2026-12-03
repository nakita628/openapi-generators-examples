import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  sValidator('json', type({ source: type('string').describe('String variable or text value') })),
  (c) => { throw new Error('Not implemented') },
)
