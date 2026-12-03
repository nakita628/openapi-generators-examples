import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
