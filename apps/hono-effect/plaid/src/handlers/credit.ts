import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('json', Schema.toStandardSchemaV1(CreditAuditCopyTokenUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/sessions/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditSessionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/create',
    sValidator('json', Schema.toStandardSchemaV1(CreditAuditCopyTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/audit_copy_token/remove',
    sValidator('json', Schema.toStandardSchemaV1(CreditAuditCopyTokenRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/asset_report/freddie_mac/get',
    sValidator('json', Schema.toStandardSchemaV1(AssetReportFreddieGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/freddie_mac/reports/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditFreddieMacReportsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankIncomePDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/refresh',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_income/webhook/update',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankIncomeWebhookUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/parsing_config/update',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CreditPayrollIncomeParsingConfigUpdateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/bank_statements/uploads/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditBankStatementsUploadsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditPayrollIncomeGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/risk_signals/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditPayrollIncomeRiskSignalsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/precheck',
    sValidator('json', Schema.toStandardSchemaV1(CreditPayrollIncomePrecheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/employment/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditEmploymentGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/payroll_income/refresh',
    sValidator('json', Schema.toStandardSchemaV1(CreditPayrollIncomeRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/create',
    sValidator('json', Schema.toStandardSchemaV1(CreditRelayCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditRelayGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/pdf/get',
    sValidator('json', Schema.toStandardSchemaV1(CreditRelayPDFGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/refresh',
    sValidator('json', Schema.toStandardSchemaV1(CreditRelayRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/credit/relay/remove',
    sValidator('json', Schema.toStandardSchemaV1(CreditRelayRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
