import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  TransferAuthorizationCreateRequestSchema,
  TransferCancelRequestSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCreateRequestSchema,
  TransferEventListRequestSchema,
  TransferEventSyncRequestSchema,
  TransferGetRequestSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentGetRequestSchema,
  TransferListRequestSchema,
  TransferMigrateAccountRequestSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorListRequestSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringListRequestSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundGetRequestSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferSweepGetRequestSchema,
  TransferSweepListRequestSchema,
} from '../components'

export const transferHandler = new Hono()
  .post(
    '/transfer/authorization/create',
    tbValidator('json', TransferAuthorizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/cancel', tbValidator('json', TransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/capabilities/get',
    tbValidator('json', TransferCapabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/create', tbValidator('json', TransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/event/list', tbValidator('json', TransferEventListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/event/sync', tbValidator('json', TransferEventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/get', tbValidator('json', TransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/intent/create',
    tbValidator('json', TransferIntentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/intent/get', tbValidator('json', TransferIntentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/list', tbValidator('json', TransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/migrate_account',
    tbValidator('json', TransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    tbValidator('json', TransferOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    tbValidator('json', TransferOriginatorGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    tbValidator('json', TransferOriginatorListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    tbValidator('json', TransferQuestionnaireCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    tbValidator('json', TransferRecurringCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    tbValidator('json', TransferRecurringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/get',
    tbValidator('json', TransferRecurringGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/list',
    tbValidator('json', TransferRecurringListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/cancel',
    tbValidator('json', TransferRefundCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    tbValidator('json', TransferRefundCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/refund/get', tbValidator('json', TransferRefundGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/repayment/list',
    tbValidator('json', TransferRepaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    tbValidator('json', TransferRepaymentReturnListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/sweep/get', tbValidator('json', TransferSweepGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/list', tbValidator('json', TransferSweepListRequestSchema), (c) => { throw new Error('Not implemented') })
