import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DisbursementInfoUpdateSchema, GrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator('query', z.object({ counterpartyAccountHolderId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/grants', sValidator('json', GrantInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/grants/:grantId', sValidator('param', z.object({ grantId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grants/:grantId/disbursements',
    sValidator('param', z.object({ grantId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator('param', z.object({ grantId: z.string(), disbursementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator(
      'param',
      z.object({ grantId: z.string().min(1), disbursementId: z.string().min(1) }),
    ),
    sValidator('json', DisbursementInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
