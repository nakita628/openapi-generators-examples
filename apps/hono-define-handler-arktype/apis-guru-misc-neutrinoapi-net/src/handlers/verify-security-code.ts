import { Hono } from 'hono'
import { getVerifySecurityCodeHandler } from '../routes'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  getVerifySecurityCodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
