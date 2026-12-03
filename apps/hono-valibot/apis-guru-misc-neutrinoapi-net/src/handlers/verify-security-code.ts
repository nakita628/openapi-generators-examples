import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  sValidator(
    'query',
    v.object({ 'security-code': v.string(), 'limit-by': v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
