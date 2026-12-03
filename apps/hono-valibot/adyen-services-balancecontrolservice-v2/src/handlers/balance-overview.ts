import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    sValidator('param', v.object({ companyAccountCode: v.string() })),
    sValidator('query', v.object({ currency: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    sValidator('param', v.object({ merchantAccountCode: v.string() })),
    sValidator('query', v.object({ currency: v.pipe(v.string(), v.minCodePoints(1)) })),
    (c) => { throw new Error('Not implemented') },
  )
