import { Hono } from 'hono'
import {
  postIncomeVerificationCreateHandler,
  postIncomeVerificationDocumentsDownloadHandler,
  postIncomeVerificationPaystubsGetHandler,
  postIncomeVerificationPrecheckHandler,
  postIncomeVerificationTaxformsGetHandler,
} from '../routes'

export const incomeHandler = new Hono()
  .post(
    '/income/verification/create',
    postIncomeVerificationCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/income/verification/documents/download',
    postIncomeVerificationDocumentsDownloadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/income/verification/paystubs/get',
    postIncomeVerificationPaystubsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/income/verification/precheck',
    postIncomeVerificationPrecheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/income/verification/taxforms/get',
    postIncomeVerificationTaxformsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
