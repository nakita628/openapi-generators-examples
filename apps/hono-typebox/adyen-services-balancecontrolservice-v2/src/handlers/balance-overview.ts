import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    tbValidator('param', Type.Object({ companyAccountCode: Type.String() })),
    tbValidator('query', Type.Object({ currency: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    tbValidator('param', Type.Object({ merchantAccountCode: Type.String() })),
    tbValidator('query', Type.Object({ currency: Type.String({ minLength: 1 }) })),
    (c) => { throw new Error('Not implemented') },
  )
