import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PayRunsSchema, PayRunObjectSchema } from '../components'

export const payRunsHandler = new Hono()
  .get(
    '/PayRuns',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPayRuns',
      summary: 'Retrieves pay runs',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PayRunsSchema),
              example: {
                id: 'd748445b-fd11-4832-a85a-905fbfcf3d7c',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T21:55:55.0725037',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                payRuns: [
                  {
                    payRunID: 'e0a59d82-6229-4be4-9d66-49891b4d933e',
                    payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                    periodStartDate: '2020-02-03T00:00:00',
                    periodEndDate: '2020-02-09T00:00:00',
                    paymentDate: '2020-02-10T00:00:00',
                    totalCost: 490.39,
                    totalPay: 376.92,
                    payRunStatus: 'Draft',
                    payRunType: 'Scheduled',
                    calendarType: 'Weekly',
                    postedDateTime: null,
                    payslipMessage: null,
                  },
                  {
                    payRunID: 'ea4f0a14-2c41-4583-9845-9e455972b326',
                    payrollCalendarID: '5e813d9e-949c-461f-8a89-e9ee8955a254',
                    periodStartDate: '2020-02-03T00:00:00',
                    periodEndDate: '2020-03-02T00:00:00',
                    paymentDate: '2020-02-28T00:00:00',
                    totalCost: 1502.08,
                    totalPay: 1294.65,
                    payRunStatus: 'Posted',
                    payRunType: 'Scheduled',
                    calendarType: 'Monthly',
                    postedDateTime: '2020-02-13T16:54:11',
                    payslipMessage: null,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist(['Draft', 'Posted']),
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PayRuns/:PayRunID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPayRun',
      summary: 'Retrieves a specific pay run by using a unique pay run ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PayRunObjectSchema),
              example: {
                id: '84471d62-74b6-4b21-845c-6d1e6f031172',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T21:55:55.745211',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRun: {
                  payRunID: 'e0a59d82-6229-4be4-9d66-49891b4d933e',
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  periodStartDate: '2020-02-03T00:00:00',
                  periodEndDate: '2020-02-09T00:00:00',
                  paymentDate: '2020-02-10T00:00:00',
                  totalCost: 490.39,
                  totalPay: 376.92,
                  payRunStatus: 'Draft',
                  payRunType: 'Scheduled',
                  calendarType: 'Weekly',
                  postedDateTime: null,
                  paySlips: [
                    {
                      paySlipID: 'ed3fb9b3-e9a1-44fa-a224-8be49facbbe8',
                      employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                      lastEdited: null,
                      firstName: 'Mike',
                      lastName: 'Johnpitragibigson',
                      totalEarnings: 480.77,
                      grossEarnings: 480.77,
                      totalPay: 386.54,
                      totalEmployerTaxes: 0,
                      totalEmployeeTaxes: 94.23,
                      totalDeductions: 9.62,
                      totalReimbursements: 0,
                      totalCourtOrders: 0,
                      totalBenefits: 9.62,
                      bacsHash: null,
                      paymentMethod: null,
                    },
                  ],
                  payslipMessage: null,
                  invalidPayeeIDs: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        PayRunID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
