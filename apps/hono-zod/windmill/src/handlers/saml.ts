import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  sValidator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
