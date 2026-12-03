import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
    tbValidator('json', ProcessorApexProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/processor/auth/get', tbValidator('json', ProcessorAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/processor/balance/get', tbValidator('json', ProcessorBalanceGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/processor/bank_transfer/create',
    tbValidator('json', ProcessorBankTransferCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    tbValidator('json', ProcessorIdentityGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    tbValidator('json', ProcessorSignalDecisionReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    tbValidator('json', ProcessorSignalEvaluateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    tbValidator('json', ProcessorSignalReturnReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    tbValidator('json', ProcessorStripeBankAccountTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/create',
    tbValidator('json', ProcessorTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
