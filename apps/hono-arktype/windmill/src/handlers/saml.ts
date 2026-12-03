import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  sValidator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
