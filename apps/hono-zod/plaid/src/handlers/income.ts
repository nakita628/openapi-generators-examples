import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('json', IncomeVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/paystubs/get',
    sValidator('json', IncomeVerificationPaystubsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/documents/download',
    sValidator('json', IncomeVerificationDocumentsDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/taxforms/get',
    sValidator('json', IncomeVerificationTaxformsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/precheck',
    sValidator('json', IncomeVerificationPrecheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
