import { Hono } from 'hono'
import {
  postCreditAuditCopyTokenUpdateHandler,
  postCreditSessionsGetHandler,
  postCreditAuditCopyTokenCreateHandler,
  postCreditAuditCopyTokenRemoveHandler,
  postCreditAssetReportFreddieMacGetHandler,
  postCreditFreddieMacReportsGetHandler,
  postCreditBankIncomeGetHandler,
  postCreditBankIncomePdfGetHandler,
  postCreditBankIncomeRefreshHandler,
  postCreditBankIncomeWebhookUpdateHandler,
  postCreditPayrollIncomeParsingConfigUpdateHandler,
  postCreditBankStatementsUploadsGetHandler,
  postCreditPayrollIncomeGetHandler,
  postCreditPayrollIncomeRiskSignalsGetHandler,
  postCreditPayrollIncomePrecheckHandler,
  postCreditEmploymentGetHandler,
  postCreditPayrollIncomeRefreshHandler,
  postCreditRelayCreateHandler,
  postCreditRelayGetHandler,
  postCreditRelayPdfGetHandler,
  postCreditRelayRefreshHandler,
  postCreditRelayRemoveHandler,
} from '../routes'

export const creditHandler = new Hono()
  .post(
    '/credit/audit_copy_token/update',
    postCreditAuditCopyTokenUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/sessions/get',
    postCreditSessionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/audit_copy_token/create',
    postCreditAuditCopyTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/audit_copy_token/remove',
    postCreditAuditCopyTokenRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/asset_report/freddie_mac/get',
    postCreditAssetReportFreddieMacGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/freddie_mac/reports/get',
    postCreditFreddieMacReportsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/bank_income/get',
    postCreditBankIncomeGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/bank_income/pdf/get',
    postCreditBankIncomePdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/bank_income/refresh',
    postCreditBankIncomeRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/bank_income/webhook/update',
    postCreditBankIncomeWebhookUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/payroll_income/parsing_config/update',
    postCreditPayrollIncomeParsingConfigUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/bank_statements/uploads/get',
    postCreditBankStatementsUploadsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/payroll_income/get',
    postCreditPayrollIncomeGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/payroll_income/risk_signals/get',
    postCreditPayrollIncomeRiskSignalsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/payroll_income/precheck',
    postCreditPayrollIncomePrecheckHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/employment/get',
    postCreditEmploymentGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/payroll_income/refresh',
    postCreditPayrollIncomeRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/relay/create',
    postCreditRelayCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/relay/get',
    postCreditRelayGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/relay/pdf/get',
    postCreditRelayPdfGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/relay/refresh',
    postCreditRelayRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit/relay/remove',
    postCreditRelayRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
