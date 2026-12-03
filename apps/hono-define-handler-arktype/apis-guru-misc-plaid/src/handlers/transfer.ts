import { Hono } from 'hono'
import {
  postTransferAuthorizationCreateHandler,
  postTransferCancelHandler,
  postTransferCapabilitiesGetHandler,
  postTransferCreateHandler,
  postTransferEventListHandler,
  postTransferEventSyncHandler,
  postTransferGetHandler,
  postTransferIntentCreateHandler,
  postTransferIntentGetHandler,
  postTransferListHandler,
  postTransferMigrateAccountHandler,
  postTransferOriginatorCreateHandler,
  postTransferOriginatorGetHandler,
  postTransferOriginatorListHandler,
  postTransferQuestionnaireCreateHandler,
  postTransferRecurringCancelHandler,
  postTransferRecurringCreateHandler,
  postTransferRecurringGetHandler,
  postTransferRecurringListHandler,
  postTransferRefundCancelHandler,
  postTransferRefundCreateHandler,
  postTransferRefundGetHandler,
  postTransferRepaymentListHandler,
  postTransferRepaymentReturnListHandler,
  postTransferSweepGetHandler,
  postTransferSweepListHandler,
} from '../routes'

export const transferHandler = new Hono()
  .post(
    '/transfer/authorization/create',
    postTransferAuthorizationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/cancel',
    postTransferCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/capabilities/get',
    postTransferCapabilitiesGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/create',
    postTransferCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/event/list',
    postTransferEventListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/event/sync',
    postTransferEventSyncHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/get',
    postTransferGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/intent/create',
    postTransferIntentCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/intent/get',
    postTransferIntentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/list',
    postTransferListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/migrate_account',
    postTransferMigrateAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/create',
    postTransferOriginatorCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/get',
    postTransferOriginatorGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/originator/list',
    postTransferOriginatorListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/questionnaire/create',
    postTransferQuestionnaireCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/cancel',
    postTransferRecurringCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/create',
    postTransferRecurringCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/get',
    postTransferRecurringGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/recurring/list',
    postTransferRecurringListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/cancel',
    postTransferRefundCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/create',
    postTransferRefundCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/refund/get',
    postTransferRefundGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/repayment/list',
    postTransferRepaymentListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/repayment/return/list',
    postTransferRepaymentReturnListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/sweep/get',
    postTransferSweepGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfer/sweep/list',
    postTransferSweepListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
