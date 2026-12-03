import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ExpenseClaimsSchema, HistoryRecordsSchema } from '../components'

export const expenseClaimsHandler = new Hono()
  .get(
    '/ExpenseClaims',
    tbValidator(
      'query',
      Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ExpenseClaimsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID',
    tbValidator('param', Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ExpenseClaims/:ExpenseClaimID',
    tbValidator('param', Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ExpenseClaimsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID/History',
    tbValidator('param', Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims/:ExpenseClaimID/History',
    tbValidator('param', Type.Object({ ExpenseClaimID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
