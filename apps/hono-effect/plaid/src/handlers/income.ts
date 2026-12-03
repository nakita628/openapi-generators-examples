import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationTaxformsGetRequestSchema,
} from '../components'

export const incomeHandler = new Hono()
  .post(
    '/income/verification/create',
    sValidator('json', Schema.toStandardSchemaV1(IncomeVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/paystubs/get',
    sValidator('json', Schema.toStandardSchemaV1(IncomeVerificationPaystubsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/documents/download',
    sValidator('json', Schema.toStandardSchemaV1(IncomeVerificationDocumentsDownloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/taxforms/get',
    sValidator('json', Schema.toStandardSchemaV1(IncomeVerificationTaxformsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/precheck',
    sValidator('json', Schema.toStandardSchemaV1(IncomeVerificationPrecheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
