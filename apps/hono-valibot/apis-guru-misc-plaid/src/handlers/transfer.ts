import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('json', TransferAuthorizationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/cancel', sValidator('json', TransferCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/capabilities/get',
    sValidator('json', TransferCapabilitiesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/create', sValidator('json', TransferCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/event/list', sValidator('json', TransferEventListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/event/sync', sValidator('json', TransferEventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/get', sValidator('json', TransferGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/intent/create', sValidator('json', TransferIntentCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/intent/get', sValidator('json', TransferIntentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/list', sValidator('json', TransferListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/migrate_account',
    sValidator('json', TransferMigrateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    sValidator('json', TransferOriginatorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    sValidator('json', TransferOriginatorGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    sValidator('json', TransferOriginatorListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    sValidator('json', TransferQuestionnaireCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    sValidator('json', TransferRecurringCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    sValidator('json', TransferRecurringCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/recurring/get', sValidator('json', TransferRecurringGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/recurring/list',
    sValidator('json', TransferRecurringListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/refund/cancel', sValidator('json', TransferRefundCancelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/refund/create', sValidator('json', TransferRefundCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/refund/get', sValidator('json', TransferRefundGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/transfer/repayment/list',
    sValidator('json', TransferRepaymentListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    sValidator('json', TransferRepaymentReturnListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/transfer/sweep/get', sValidator('json', TransferSweepGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/transfer/sweep/list', sValidator('json', TransferSweepListRequestSchema), (c) => { throw new Error('Not implemented') })
