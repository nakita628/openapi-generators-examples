import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationCreateResponseSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPrecheckResponseSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPaystubsGetResponseSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationTaxformsGetRequestSchema,
  IncomeVerificationTaxformsGetResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const incomeHandler = new Hono()
  .post(
    '/income/verification/create',
    describeRoute({
      summary: '(Deprecated) Create an income verification instance',
      tags: ['plaid'],
      deprecated: true,
      externalDocs: { url: '/api/products/income/#incomeverificationcreate' },
      operationId: 'incomeVerificationCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomeVerificationCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    income_verification_id: 'f2a826d7-25cf-483b-a124-c40beb64b732',
                    request_id: 'lMjeOeu9X1VUh1F',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/income/verification/create` begins the income verification process by returning an `income_verification_id`. You can then provide the `income_verification_id` to `/link/token/create` under the `income_verification` parameter in order to create a Link instance that will prompt the user to go through the income verification flow. Plaid will fire an `INCOME` webhook once the user completes the Payroll Income flow, or when the uploaded documents in the Document Income flow have finished processing. ',
    }),
    validator('json', toStandardSchemaV1(IncomeVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/paystubs/get',
    describeRoute({
      summary: '(Deprecated) Retrieve information from the paystubs used for income verification',
      deprecated: true,
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#incomeverificationpaystubsget' },
      operationId: 'incomeVerificationPaystubsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomeVerificationPaystubsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    document_metadata: [
                      {
                        doc_id: '2jkflanbd',
                        doc_type: 'DOCUMENT_TYPE_PAYSTUB',
                        name: 'paystub.pdf',
                        status: 'DOCUMENT_STATUS_PROCESSING_COMPLETE',
                      },
                    ],
                    paystubs: [
                      {
                        deductions: {
                          breakdown: [
                            {
                              current_amount: 123.45,
                              description: 'taxes',
                              iso_currency_code: 'USD',
                              unofficial_currency_code: null,
                              ytd_amount: 246.9,
                            },
                          ],
                          total: {
                            current_amount: 123.45,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                            ytd_amount: 246.9,
                          },
                        },
                        doc_id: '2jkflanbd',
                        earnings: {
                          breakdown: [
                            {
                              canonical_description: 'REGULAR PAY',
                              current_amount: 200.22,
                              description: 'salary earned',
                              hours: 80,
                              iso_currency_code: 'USD',
                              rate: null,
                              unofficial_currency_code: null,
                              ytd_amount: 400.44,
                            },
                            {
                              canonical_description: 'BONUS',
                              current_amount: 100,
                              description: 'bonus earned',
                              hours: null,
                              iso_currency_code: 'USD',
                              rate: null,
                              unofficial_currency_code: null,
                              ytd_amount: 100,
                            },
                          ],
                          total: {
                            current_amount: 300.22,
                            hours: 160,
                            iso_currency_code: 'USD',
                            unofficial_currency_code: null,
                            ytd_amount: 500.44,
                          },
                        },
                        employee: {
                          address: {
                            city: 'SAN FRANCISCO',
                            country: 'US',
                            postal_code: '94133',
                            region: 'CA',
                            street: '2140 TAYLOR ST',
                          },
                          name: 'ANNA CHARLESTON',
                          marital_status: 'single',
                          taxpayer_id: { id_type: 'SSN', id_mask: '3333' },
                        },
                        employer: {
                          name: 'PLAID INC',
                          address: {
                            city: 'SAN FRANCISCO',
                            country: 'US',
                            postal_code: '94111',
                            region: 'CA',
                            street: '1098 HARRISON ST',
                          },
                        },
                        net_pay: {
                          current_amount: 123.34,
                          description: 'TOTAL NET PAY',
                          iso_currency_code: 'USD',
                          unofficial_currency_code: null,
                          ytd_amount: 253.54,
                        },
                        pay_period_details: {
                          check_amount: 1490.21,
                          distribution_breakdown: [
                            {
                              account_name: 'Big time checking',
                              bank_name: 'bank of plaid',
                              current_amount: 176.77,
                              iso_currency_code: 'USD',
                              mask: '1223',
                              type: 'checking',
                              unofficial_currency_code: null,
                            },
                          ],
                          end_date: '2020-12-15',
                          gross_earnings: 4500,
                          pay_date: '2020-12-15',
                          start_date: '2020-12-01',
                          pay_frequency: 'PAY_FREQUENCY_BIWEEKLY',
                        },
                      },
                    ],
                    request_id: '2pxQ59buGdsHRef',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        "`/income/verification/paystubs/get` returns the information collected from the paystubs that were used to verify an end user's income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
    }),
    validator('json', toStandardSchemaV1(IncomeVerificationPaystubsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/documents/download',
    describeRoute({
      deprecated: true,
      summary: '(Deprecated) Download the original documents used for income verification',
      tags: ['plaid'],
      externalDocs: { url: '/api/products/income/#incomeverificationdocumentsdownload' },
      operationId: 'incomeVerificationDocumentsDownload',
      responses: {
        '200': {
          description:
            'A ZIP file containing source documents(s) used as the basis for income verification.',
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/income/verification/documents/download` provides the ability to download the source documents associated with the verification.\n\nIf Document Income was used, the documents will be those the user provided in Link. For Payroll Income, the most recent files available for download from the payroll provider will be available from this endpoint.\n\nThe response to `/income/verification/documents/download` is a ZIP file in binary data. If a `document_id` is passed, a single document will be contained in this file.\nIf not, the response will contain all documents associated with the verification.\n\nThe `request_id` is returned in the `Plaid-Request-ID` header.',
    }),
    validator('json', toStandardSchemaV1(IncomeVerificationDocumentsDownloadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/taxforms/get',
    describeRoute({
      deprecated: true,
      tags: ['plaid'],
      summary:
        '(Deprecated) Retrieve information from the tax documents used for income verification',
      externalDocs: { url: '/api/products/income/#incomeverificationtaxformsget' },
      operationId: 'incomeVerificationTaxformsGet',
      description:
        "`/income/verification/taxforms/get` returns the information collected from forms that were used to verify an end user''s income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomeVerificationTaxformsGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    document_metadata: [
                      {
                        doc_id: 'q5Ypbbr03p',
                        doc_type: 'DOCUMENT_TYPE_US_TAX_W2',
                        name: 'my_w2.pdf',
                        status: 'DOCUMENT_STATUS_PROCESSING_COMPLETE',
                      },
                    ],
                    request_id: '73W7sz8nIP8Mgck',
                    taxforms: [
                      {
                        document_type: 'W2',
                        w2: {
                          allocated_tips: '1000',
                          box_12: [{ amount: '200', code: 'AA' }],
                          box_9: 'box9',
                          dependent_care_benefits: '1000',
                          employee: {
                            address: {
                              city: 'San Francisco',
                              country: 'US',
                              postal_code: '94103',
                              region: 'CA',
                              street: '1234 Grand St',
                            },
                            name: 'Josie Georgia Harrison',
                            marital_status: 'single',
                            taxpayer_id: { id_type: 'SSN', id_mask: '1234' },
                          },
                          employer: {
                            address: {
                              city: 'New York',
                              country: 'US',
                              postal_code: '10010',
                              region: 'NY',
                              street: '456 Main St',
                            },
                            name: 'Acme Inc',
                          },
                          employer_id_number: '12-1234567',
                          federal_income_tax_withheld: '1000',
                          medicare_tax_withheld: '1000',
                          medicare_wages_and_tips: '1000',
                          nonqualified_plans: '1000',
                          other: 'other',
                          retirement_plan: 'CHECKED',
                          social_security_tax_withheld: '1000',
                          social_security_tips: '1000',
                          social_security_wages: '1000',
                          state_and_local_wages: [
                            {
                              employer_state_id_number: '11111111111AAA',
                              local_income_tax: '200',
                              local_wages_tips: '200',
                              locality_name: 'local',
                              state: 'UT',
                              state_income_tax: '200',
                              state_wages_tips: '200',
                            },
                          ],
                          statutory_employee: 'CHECKED',
                          tax_year: '2020',
                          third_party_sick_pay: 'CHECKED',
                          wages_tips_other_comp: '1000',
                        },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(IncomeVerificationTaxformsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/income/verification/precheck',
    describeRoute({
      deprecated: true,
      summary: '(Deprecated) Check digital income verification eligibility and optimize conversion',
      tags: ['plaid'],
      operationId: 'incomeVerificationPrecheck',
      externalDocs: { url: '/api/products/income/#incomeverificationprecheck' },
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomeVerificationPrecheckResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    request_id: 'lMjeOeu9X1VUh1F',
                    precheck_id: 'n9elqYlvYm',
                    confidence: 'HIGH',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
      description:
        '`/income/verification/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification and returns a `precheck_id` that can be provided to `/link/token/create`. If the user is eligible for digital verification, providing the `precheck_id` in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the `precheck_id` can still be provided to `/link/token/create` and the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing either `employer` or `transactions_access_tokens` data will increase the chance of receiving a useful result.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/precheck` instead.',
    }),
    validator('json', toStandardSchemaV1(IncomeVerificationPrecheckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
