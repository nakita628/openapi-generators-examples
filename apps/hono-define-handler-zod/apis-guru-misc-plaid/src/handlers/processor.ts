import { Hono } from 'hono'
import {
  postProcessorApexProcessorTokenCreateHandler,
  postProcessorAuthGetHandler,
  postProcessorBalanceGetHandler,
  postProcessorBankTransferCreateHandler,
  postProcessorIdentityGetHandler,
  postProcessorSignalDecisionReportHandler,
  postProcessorSignalEvaluateHandler,
  postProcessorSignalReturnReportHandler,
  postProcessorStripeBankAccountTokenCreateHandler,
  postProcessorTokenCreateHandler,
} from '../routes'

export const processorHandler = new Hono()
  .post(
    '/processor/apex/processor_token/create',
    postProcessorApexProcessorTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/auth/get',
    postProcessorAuthGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/balance/get',
    postProcessorBalanceGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/bank_transfer/create',
    postProcessorBankTransferCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/identity/get',
    postProcessorIdentityGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/decision/report',
    postProcessorSignalDecisionReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/evaluate',
    postProcessorSignalEvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/signal/return/report',
    postProcessorSignalReturnReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    postProcessorStripeBankAccountTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/processor/token/create',
    postProcessorTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
