import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  sValidator(
    'query',
    z.object({ 'security-code': z.string(), 'limit-by': z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
