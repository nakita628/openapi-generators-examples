import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ProtectComputeRequestSchema,
  ProtectReportCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectEventSendRequestSchema,
  ProtectEventGetRequestSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
} from '../components'

export const protectHandler = new Hono()
  .post(
    '/protect/user/insights/get',
    sValidator('json', Schema.toStandardSchemaV1(ProtectUserInsightsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/report/create',
    sValidator('json', Schema.toStandardSchemaV1(ProtectReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/decision/create',
    sValidator('json', Schema.toStandardSchemaV1(ProtectCashAdvanceDecisionCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/repayment/create',
    sValidator('json', Schema.toStandardSchemaV1(ProtectCashAdvanceRepaymentCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/feedback/upload',
    sValidator('json', Schema.toStandardSchemaV1(ProtectCashAdvanceFeedbackUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/compute',
    sValidator('json', Schema.toStandardSchemaV1(ProtectComputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/event/send',
    sValidator('json', Schema.toStandardSchemaV1(ProtectEventSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/event/get',
    sValidator('json', Schema.toStandardSchemaV1(ProtectEventGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
