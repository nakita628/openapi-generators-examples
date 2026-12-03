import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/auth/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/balance/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorIdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/create',
    sValidator('json', Schema.toStandardSchemaV1(ProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
