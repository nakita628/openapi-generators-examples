import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DisbursementInfoUpdateSchema, GrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator('query', v.object({ counterpartyAccountHolderId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/grants', sValidator('json', GrantInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/grants/:grantId', sValidator('param', v.object({ grantId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grants/:grantId/disbursements',
    sValidator('param', v.object({ grantId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator('param', v.object({ grantId: v.string(), disbursementId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator(
      'param',
      v.object({
        grantId: v.pipe(v.string(), v.minCodePoints(1)),
        disbursementId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
    sValidator('json', DisbursementInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
