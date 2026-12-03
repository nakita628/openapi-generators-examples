import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisbursementInfoUpdateSchema, GrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get('/grants', sValidator('query', type({ counterpartyAccountHolderId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/grants', sValidator('json', GrantInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/grants/:grantId', sValidator('param', type({ grantId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grants/:grantId/disbursements',
    sValidator('param', type({ grantId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator('param', type({ grantId: 'string', disbursementId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator(
      'param',
      type({
        grantId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        disbursementId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator('json', DisbursementInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
