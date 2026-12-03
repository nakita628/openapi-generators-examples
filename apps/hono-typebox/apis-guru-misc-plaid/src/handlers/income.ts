import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationTaxformsGetRequestSchema,
} from '../components'

export const incomeHandler = new Hono()
  .post(
    '/income/verification/create',
    tbValidator('json', IncomeVerificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/documents/download',
    tbValidator('json', IncomeVerificationDocumentsDownloadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/paystubs/get',
    tbValidator('json', IncomeVerificationPaystubsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/precheck',
    tbValidator('json', IncomeVerificationPrecheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/taxforms/get',
    tbValidator('json', IncomeVerificationTaxformsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
