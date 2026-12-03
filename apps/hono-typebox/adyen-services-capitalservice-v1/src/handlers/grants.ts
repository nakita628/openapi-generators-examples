import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DisbursementInfoUpdateSchema, GrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    tbValidator('query', Type.Object({ counterpartyAccountHolderId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/grants', tbValidator('json', GrantInfoSchema), (c) => { throw new Error('Not implemented') })
  .get('/grants/:grantId', tbValidator('param', Type.Object({ grantId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/grants/:grantId/disbursements',
    tbValidator('param', Type.Object({ grantId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    tbValidator('param', Type.Object({ grantId: Type.String(), disbursementId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    tbValidator(
      'param',
      Type.Object({
        grantId: Type.String({ minLength: 1 }),
        disbursementId: Type.String({ minLength: 1 }),
      }),
    ),
    tbValidator('json', DisbursementInfoUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
