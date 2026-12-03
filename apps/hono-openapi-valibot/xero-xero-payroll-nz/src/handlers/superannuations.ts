import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemSchema,
  SuperannuationsSchema,
  SuperannuationObjectSchema,
  BenefitSchema,
} from '../components'

export const superannuationsHandler = new Hono()
  .get(
    '/Superannuations',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getSuperannuations',
      summary: 'Retrieves superannuations',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SuperannuationsSchema),
              example: {
                id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-14T22:35:14.6806088',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                benefits: [
                  {
                    id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                    name: 'KiwiSaver',
                    category: 'KiwiSaver',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    expenseAccountId: 'b343c3b0-5941-4166-82b4-dd926622e0e2',
                    standardAmount: 5,
                    percentage: 3,
                    calculationTypeNZ: 'PercentageOfTaxableEarnings',
                    currentRecord: true,
                    companyMax: 2,
                  },
                  {
                    id: '00000000-0000-0000-0000-000000000000',
                    name: 'SidSaver',
                    category: 'Other',
                    liabilityAccountId: '568f2e9a-0870-46cc-8678-f83f132ed4e3',
                    expenseAccountId: 'e4eb36f6-97e3-4427-a394-dd4e1b355c2e',
                    standardAmount: 10,
                    percentage: 4,
                    calculationTypeNZ: 'FixedAmount',
                    currentRecord: true,
                    companyMax: 4,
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
    '/Superannuations',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createSuperannuation',
      summary: 'Creates a new superannuation',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SuperannuationObjectSchema),
              example: {
                id: '8905a754-7ce8-40e2-9fa5-f819deb7adce',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-11T00:36:31.7680431',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: '8905a754-7ce8-40e2-9fa5-f819deb7adce',
                  name: 'SidSaver',
                  category: 'Other',
                  liabilityAccountId: '568f2e9a-0870-46cc-8678-f83f132ed4e3',
                  expenseAccountId: 'e4eb36f6-97e3-4427-a394-dd4e1b355c2e',
                  standardAmount: 10,
                  percentage: null,
                  calculationTypeNZ: 'FixedAmount',
                  currentRecord: true,
                  companyMax: null,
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
    validator('json', BenefitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Superannuations/:SuperannuationID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getSuperannuation',
      summary: 'Retrieves a specific superannuation using a unique superannuation ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SuperannuationObjectSchema),
              example: {
                id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-11T00:36:29.5745157',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                  name: 'KiwiSaver',
                  category: 'KiwiSaver',
                  liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  expenseAccountId: 'b343c3b0-5941-4166-82b4-dd926622e0e2',
                  standardAmount: null,
                  percentage: 3,
                  calculationTypeNZ: 'PercentageOfTaxableEarnings',
                  currentRecord: true,
                  companyMax: null,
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
        SuperannuationID: v.pipe(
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
