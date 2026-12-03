import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('json', ProtectUserInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/protect/report/create', sValidator('json', ProtectReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/protect/cash_advance/decision/create',
    sValidator('json', ProtectCashAdvanceDecisionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/repayment/create',
    sValidator('json', ProtectCashAdvanceRepaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/feedback/upload',
    sValidator('json', ProtectCashAdvanceFeedbackUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/protect/compute', sValidator('json', ProtectComputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/protect/event/send', sValidator('json', ProtectEventSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/protect/event/get', sValidator('json', ProtectEventGetRequestSchema), (c) => { throw new Error('Not implemented') })
