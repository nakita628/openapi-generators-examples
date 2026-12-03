import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cashValidationHandler = new Hono().get(
  '/CashValidation',
  tbValidator(
    'query',
    Type.Object({
      balanceDate: Type.Optional(Type.String()),
      asAtSystemDate: Type.Optional(Type.String()),
      beginDate: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
