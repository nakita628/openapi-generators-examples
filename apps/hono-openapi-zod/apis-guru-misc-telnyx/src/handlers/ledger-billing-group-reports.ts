import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NewLedgerBillingGroupReportSchema,
  CreateLedgerBillingGroupReportResponseResponse,
  GenericErrorResponseResponse,
  RetrieveLedgerBillingGroupReportResponseResponse,
} from '../components'

export const ledgerBillingGroupReportsHandler = new Hono()
  .post(
    '/ledger_billing_group_reports',
    describeRoute({
      operationId: 'createLedgerBillingGroupReport',
      responses: {
        '200': CreateLedgerBillingGroupReportResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a ledger billing group report',
      tags: ['Reports'],
    }),
    validator('json', NewLedgerBillingGroupReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ledger_billing_group_reports/:id',
    describeRoute({
      operationId: 'retrieveLedgerBillingGroupReport',
      responses: {
        '200': RetrieveLedgerBillingGroupReportResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a ledger billing group report',
      tags: ['Reports'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
