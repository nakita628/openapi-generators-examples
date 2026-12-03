import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  sValidator(
    'json',
    type(type({ item: type('string').describe('client IP / MAC / hostname / interface') })).array(),
  ),
  (c) => { throw new Error('Not implemented') },
)
