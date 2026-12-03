import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  tbValidator(
    'query',
    Type.Object({ 'security-code': Type.String(), 'limit-by': Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
