import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  CreditSessionsGetRequestSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeWebhookUpdateRequestSchema,
  CreditBankStatementsUploadsGetRequestSchema,
  CreditPayrollIncomeParsingConfigUpdateRequestSchema,
  CreditPayrollIncomeRiskSignalsGetRequestSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditEmploymentGetRequestSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayGetRequestSchema,
  CreditRelayPDFGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRemoveRequestSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  AssetReportFreddieGetRequestSchema,
  CreditFreddieMacReportsGetRequestSchema,
} from '../components'

export const creditHandler = new Hono()
  .post(
    '/credit/audit_copy_token/update',
    tbValidator('json', CreditAuditCopyTokenUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/sessions/get', tbValidator('json', CreditSessionsGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/credit/audit_copy_token/create',
    tbValidator('json', CreditAuditCopyTokenCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/remove',
    tbValidator('json', CreditAuditCopyTokenRemoveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/asset_report/freddie_mac/get',
    tbValidator('json', AssetReportFreddieGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/freddie_mac/reports/get',
    tbValidator('json', CreditFreddieMacReportsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/bank_income/get', tbValidator('json', CreditBankIncomeGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/credit/bank_income/pdf/get',
    tbValidator('json', CreditBankIncomePDFGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/refresh',
    tbValidator('json', CreditBankIncomeRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/webhook/update',
    tbValidator('json', CreditBankIncomeWebhookUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/parsing_config/update',
    tbValidator('json', CreditPayrollIncomeParsingConfigUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_statements/uploads/get',
    tbValidator('json', CreditBankStatementsUploadsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/get',
    tbValidator('json', CreditPayrollIncomeGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/risk_signals/get',
    tbValidator('json', CreditPayrollIncomeRiskSignalsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/precheck',
    tbValidator('json', CreditPayrollIncomePrecheckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/employment/get', tbValidator('json', CreditEmploymentGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/credit/payroll_income/refresh',
    tbValidator('json', CreditPayrollIncomeRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/credit/relay/create', tbValidator('json', CreditRelayCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/get', tbValidator('json', CreditRelayGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/pdf/get', tbValidator('json', CreditRelayPDFGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/refresh', tbValidator('json', CreditRelayRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/credit/relay/remove', tbValidator('json', CreditRelayRemoveRequestSchema), (c) => { throw new Error('Not implemented') })
