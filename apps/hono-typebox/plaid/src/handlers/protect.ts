import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', ProtectUserInsightsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/protect/report/create', tbValidator('json', ProtectReportCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/protect/cash_advance/decision/create',
    tbValidator('json', ProtectCashAdvanceDecisionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/repayment/create',
    tbValidator('json', ProtectCashAdvanceRepaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/protect/cash_advance/feedback/upload',
    tbValidator('json', ProtectCashAdvanceFeedbackUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/protect/compute', tbValidator('json', ProtectComputeRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/protect/event/send', tbValidator('json', ProtectEventSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/protect/event/get', tbValidator('json', ProtectEventGetRequestSchema), (c) => { throw new Error('Not implemented') })
