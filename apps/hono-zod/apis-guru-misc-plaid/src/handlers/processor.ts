import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorTokenCreateRequestSchema,
} from '../components'

export const processorHandler = new Hono()
  .post(
    '/processor/apex/processor_token/create',
    sValidator('json', ProcessorApexProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/auth/get', sValidator('json', ProcessorAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/processor/balance/get', sValidator('json', ProcessorBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/bank_transfer/create',
    sValidator('json', ProcessorBankTransferCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/identity/get', sValidator('json', ProcessorIdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/signal/decision/report',
    sValidator('json', ProcessorSignalDecisionReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    sValidator('json', ProcessorSignalEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    sValidator('json', ProcessorSignalReturnReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    sValidator('json', ProcessorStripeBankAccountTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/token/create', sValidator('json', ProcessorTokenCreateRequestSchema), (c) => { throw new Error('Not implemented') })
