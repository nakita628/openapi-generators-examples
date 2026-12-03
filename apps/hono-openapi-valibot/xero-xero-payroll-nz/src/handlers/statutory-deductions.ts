import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StatutoryDeductionsSchema, StatutoryDeductionObjectSchema } from '../components'

export const statutoryDeductionsHandler = new Hono()
  .get(
    '/StatutoryDeductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getStatutoryDeductions',
      summary: 'Retrieves statutory deductions',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(StatutoryDeductionsSchema),
              example: {
                id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T23:46:21.0212854',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 8 },
                problem: null,
                statutoryDeductions: [
                  {
                    id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                    name: 'Child Support',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    statutoryDeductionCategory: 'ChildSupport',
                    currentRecord: true,
                  },
                  {
                    id: '00000000-0000-0000-0000-000000000000',
                    name: 'Student Loan',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    statutoryDeductionCategory: 'StudentLoan',
                    currentRecord: true,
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
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StatutoryDeductions/:id',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getStatutoryDeduction',
      summary: 'Retrieves a specific statutory deduction by using a unique statutory deductions id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(StatutoryDeductionObjectSchema),
              example: {
                id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T00:01:57.6562992',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutoryDeduction: {
                  id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                  name: 'Child Support',
                  liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  statutoryDeductionCategory: 'ChildSupport',
                  currentRecord: true,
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
        id: v.pipe(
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
