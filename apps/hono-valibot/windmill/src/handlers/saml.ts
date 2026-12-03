import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  sValidator('json', v.string()),
  (c) => { throw new Error('Not implemented') },
)
