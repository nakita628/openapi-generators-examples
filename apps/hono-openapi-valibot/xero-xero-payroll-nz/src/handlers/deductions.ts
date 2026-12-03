import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemSchema,
  DeductionsSchema,
  DeductionObjectSchema,
  DeductionSchema,
} from '../components'

export const deductionsHandler = new Hono()
  .get(
    '/Deductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getDeductions',
      summary: 'Retrieves deductions for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(DeductionsSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:43:53.931198',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 4 },
                problem: null,
                deductions: [
                  {
                    deductionId: 'a3760fe4-68a4-4e38-8326-fe616af7dc74',
                    deductionName: 'KiwiSaver Voluntary Contributions',
                    deductionCategory: 'KiwiSaverVoluntaryContributions',
                    liabilityAccountId: '26c57f04-0436-40cc-9cd9-1a21185d88bb',
                    currentRecord: true,
                    standardAmount: null,
                  },
                  {
                    deductionId: 'a131596e-2f83-4f6c-9573-99c4cbfcefd1',
                    deductionName: 'Rent',
                    deductionCategory: 'NzOther',
                    liabilityAccountId: '26c57f04-0436-40cc-9cd9-1a21185d88bb',
                    currentRecord: true,
                    standardAmount: 200,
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
  .post(
    '/Deductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createDeduction',
      summary: 'Creates a new deduction for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(DeductionObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:43:54.9563295',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                deduction: {
                  deductionId: '0ee805eb-f5b0-4061-9b35-d9ea550da04e',
                  deductionName: 'My new deduction',
                  deductionCategory: 'NzOther',
                  liabilityAccountId: '568f2e9a-0870-46cc-8678-f83f132ed4e3',
                  currentRecord: true,
                  standardAmount: null,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', DeductionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Deductions/:deductionId',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getDeduction',
      summary: 'Retrieves a single deduction by using a unique deduction ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(DeductionObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:43:54.846821',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                deduction: {
                  deductionId: 'a3760fe4-68a4-4e38-8326-fe616af7dc74',
                  deductionName: 'KiwiSaver Voluntary Contributions',
                  deductionCategory: 'KiwiSaverVoluntaryContributions',
                  liabilityAccountId: '26c57f04-0436-40cc-9cd9-1a21185d88bb',
                  currentRecord: true,
                  standardAmount: null,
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
        deductionId: v.pipe(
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
