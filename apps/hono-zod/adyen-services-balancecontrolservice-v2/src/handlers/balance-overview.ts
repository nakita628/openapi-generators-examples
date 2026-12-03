import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    sValidator('param', z.object({ companyAccountCode: z.string() })),
    sValidator('query', z.object({ currency: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    sValidator('param', z.object({ merchantAccountCode: z.string() })),
    sValidator('query', z.object({ currency: z.string().min(1) })),
    (c) => { throw new Error('Not implemented') },
  )
