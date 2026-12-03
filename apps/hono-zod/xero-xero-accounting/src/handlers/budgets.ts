import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const budgetsHandler = new Hono()
  .get(
    '/Budgets',
    sValidator(
      'query',
      z.object({
        IDs: z.string().exactOptional(),
        DateTo: z.iso.date().exactOptional(),
        DateFrom: z.iso.date().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Budgets/:BudgetID',
    sValidator('param', z.object({ BudgetID: z.uuid() })),
    sValidator(
      'query',
      z.object({ DateTo: z.iso.date().exactOptional(), DateFrom: z.iso.date().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
