import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  sValidator('query', type({ 'security-code': 'string', 'limit-by?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
