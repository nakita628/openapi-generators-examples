import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const budgetsHandler = new Hono()
  .get(
    '/Budgets',
    tbValidator(
      'query',
      Type.Object({
        IDs: Type.Optional(Type.String()),
        DateTo: Type.Optional(Type.String({ format: 'date' })),
        DateFrom: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Budgets/:BudgetID',
    tbValidator('param', Type.Object({ BudgetID: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        DateTo: Type.Optional(Type.String({ format: 'date' })),
        DateFrom: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
