import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    sValidator('param', type({ companyAccountCode: 'string' })),
    sValidator(
      'query',
      type({
        currency: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    sValidator('param', type({ merchantAccountCode: 'string' })),
    sValidator(
      'query',
      type({
        currency: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
