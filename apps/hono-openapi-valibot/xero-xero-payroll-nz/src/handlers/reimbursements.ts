import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemSchema,
  ReimbursementsSchema,
  ReimbursementObjectSchema,
  ReimbursementSchema,
} from '../components'

export const reimbursementsHandler = new Hono()
  .get(
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getReimbursements',
      summary: 'Retrieves reimbursements',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(ReimbursementsSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T21:59:44.5592312',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                problem: null,
                reimbursements: [
                  {
                    reimbursementID: 'ddf9b572-5861-4f97-a109-9d612df52242',
                    name: 'Mileage',
                    accountID: '36d33c5d-7dea-4911-9ed0-7fccc16f2b5f',
                    currentRecord: true,
                    standardAmount: null,
                    standardTypeOfUnits: 'km',
                    standardRatePerUnit: 0.79,
                    reimbursementCategory: 'NoGST',
                    calculationType: 'RatePerUnit',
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
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createReimbursement',
      summary: 'Creates a new reimbursement',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(ReimbursementObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T23:25:30.5238274',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: 'c7a8e7fd-b4f1-4f7b-9256-1b3edaa72de7',
                  name: 'My new Reimburse',
                  accountID: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  currentRecord: true,
                  standardAmount: null,
                  standardTypeOfUnits: null,
                  standardRatePerUnit: null,
                  reimbursementCategory: 'GSTInclusive',
                  calculationType: 'FixedAmount',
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
    validator('json', ReimbursementSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reimbursements/:ReimbursementID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getReimbursement',
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(ReimbursementObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T21:59:46.5643076',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: '0d4e5476-1147-4a2c-9db4-ab6a15f81f1d',
                  name: 'GST',
                  accountID: null,
                  currentRecord: true,
                  standardAmount: null,
                  standardTypeOfUnits: null,
                  standardRatePerUnit: null,
                  reimbursementCategory: 'GST',
                  calculationType: null,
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
        ReimbursementID: v.pipe(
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
