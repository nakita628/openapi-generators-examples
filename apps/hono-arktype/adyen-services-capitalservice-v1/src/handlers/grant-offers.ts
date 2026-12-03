import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const grantOffersHandler = new Hono()
  .get(
    '/grantOffers',
    sValidator(
      'query',
      type({
        accountHolderId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/grantOffers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
