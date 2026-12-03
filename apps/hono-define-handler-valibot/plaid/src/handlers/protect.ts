import { Hono } from 'hono'
import {
  postProtectUserInsightsGetHandler,
  postProtectReportCreateHandler,
  postProtectCashAdvanceDecisionCreateHandler,
  postProtectCashAdvanceRepaymentCreateHandler,
  postProtectCashAdvanceFeedbackUploadHandler,
  postProtectComputeHandler,
  postProtectEventSendHandler,
  postProtectEventGetHandler,
} from '../routes'

export const protectHandler = new Hono()
  .post(
    '/protect/user/insights/get',
    postProtectUserInsightsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/report/create',
    postProtectReportCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/cash_advance/decision/create',
    postProtectCashAdvanceDecisionCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/cash_advance/repayment/create',
    postProtectCashAdvanceRepaymentCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/cash_advance/feedback/upload',
    postProtectCashAdvanceFeedbackUploadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/compute',
    postProtectComputeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/event/send',
    postProtectEventSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/protect/event/get',
    postProtectEventGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
