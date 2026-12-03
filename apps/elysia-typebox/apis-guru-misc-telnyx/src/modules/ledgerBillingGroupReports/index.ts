import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  LedgerBillingGroupReportSchema,
  NewLedgerBillingGroupReportSchema,
} from '../../components/schemas'
import { LedgerBillingGroupReportsModel } from './model'

export const ledgerBillingGroupReports = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    LedgerBillingGroupReport: LedgerBillingGroupReportSchema,
    NewLedgerBillingGroupReport: NewLedgerBillingGroupReportSchema,
  })
  .post('/ledger_billing_group_reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewLedgerBillingGroupReport',
    response: {
      200: LedgerBillingGroupReportsModel.createLedgerBillingGroupReportResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Create a ledger billing group report',
      operationId: 'createLedgerBillingGroupReport',
    },
  })
  .get('/ledger_billing_group_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LedgerBillingGroupReportsModel.retrieveLedgerBillingGroupReportParams,
    response: {
      200: LedgerBillingGroupReportsModel.retrieveLedgerBillingGroupReportResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Reports'],
      summary: 'Retrieve a ledger billing group report',
      operationId: 'retrieveLedgerBillingGroupReport',
    },
  })
