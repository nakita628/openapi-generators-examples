import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ExpenseClaimsSchema, HistoryRecordsSchema } from '../components'

export const expenseClaimsHandler = new Hono()
  .get(
    '/ExpenseClaims',
    sValidator(
      'query',
      z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ExpenseClaimsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID',
    sValidator('param', z.object({ ExpenseClaimID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ExpenseClaims/:ExpenseClaimID',
    sValidator('param', z.object({ ExpenseClaimID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', ExpenseClaimsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ExpenseClaims/:ExpenseClaimID/History',
    sValidator('param', z.object({ ExpenseClaimID: z.uuid() })),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ExpenseClaims/:ExpenseClaimID/History',
    sValidator('param', z.object({ ExpenseClaimID: z.uuid() })),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
