import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const invoicingHandler = new Hono().get(
  '/invoicing',
  tbValidator(
    'query',
    Type.Object({
      min_date: Type.Optional(Type.String({ format: 'date' })),
      max_date: Type.Optional(Type.String({ format: 'date' })),
      users_synced: Type.Optional(Type.String()),
      users_bank: Type.Optional(Type.String()),
      users_bill: Type.Optional(Type.String()),
      accounts_synced: Type.Optional(Type.String()),
      subscriptions_synced: Type.Optional(Type.String()),
      connections_synced: Type.Optional(Type.String()),
      connections_account: Type.Optional(Type.String()),
      transfers_synced: Type.Optional(Type.String()),
      payments_synced: Type.Optional(Type.String()),
      all: Type.Optional(Type.String()),
      detail: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
