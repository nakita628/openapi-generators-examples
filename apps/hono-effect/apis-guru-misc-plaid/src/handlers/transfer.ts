import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(TransferAuthorizationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/capabilities/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferCapabilitiesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferEventListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/event/sync',
    sValidator('json', Schema.toStandardSchemaV1(TransferEventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferIntentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/intent/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferIntentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/migrate_account',
    sValidator('json', Schema.toStandardSchemaV1(TransferMigrateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/originator/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferOriginatorListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/questionnaire/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferQuestionnaireCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/recurring/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRecurringListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/cancel',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/create',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/refund/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferRefundGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRepaymentListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/repayment/return/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferRepaymentReturnListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/get',
    sValidator('json', Schema.toStandardSchemaV1(TransferSweepGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transfer/sweep/list',
    sValidator('json', Schema.toStandardSchemaV1(TransferSweepListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
