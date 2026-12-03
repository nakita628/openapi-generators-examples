import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  AssetReportFreddieGetRequestSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditEmploymentGetRequestSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRemoveRequestSchema,
  CreditSessionsGetRequestSchema,
} from '../components'

export const creditHandler = new Hono()
  .post(
    '/credit/asset_report/freddie_mac/get',
    sValidator('json', AssetReportFreddieGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/create',
    sValidator('json', CreditAuditCopyTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/remove',
    sValidator('json', CreditAuditCopyTokenRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/update',
    sValidator('json', CreditAuditCopyTokenUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/bank_income/get', sValidator('json', CreditBankIncomeGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/credit/bank_income/pdf/get',
    sValidator('json', CreditBankIncomePDFGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/refresh',
    sValidator('json', CreditBankIncomeRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/employment/get', sValidator('json', CreditEmploymentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/credit/freddie_mac/reports/get',
    sValidator('json', CreditFreddieMacReportsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/get',
    sValidator('json', CreditPayrollIncomeGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/precheck',
    sValidator('json', CreditPayrollIncomePrecheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/refresh',
    sValidator('json', CreditPayrollIncomeRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/relay/create', sValidator('json', CreditRelayCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/get', sValidator('json', CreditRelayGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/refresh', sValidator('json', CreditRelayRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/remove', sValidator('json', CreditRelayRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/sessions/get', sValidator('json', CreditSessionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
