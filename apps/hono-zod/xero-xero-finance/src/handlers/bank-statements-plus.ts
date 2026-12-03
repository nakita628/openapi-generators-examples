import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bankStatementsPlusHandler = new Hono().get(
  '/BankStatementsPlus/statements',
  sValidator(
    'query',
    z.object({
      BankAccountID: z.uuid(),
      FromDate: z.string().meta({ examples: ['2020-07-01'] }),
      ToDate: z.string().meta({ examples: ['2021-06-30'] }),
      SummaryOnly: z.stringbool().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
