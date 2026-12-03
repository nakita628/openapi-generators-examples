import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
  DefaultErrorResponseEntitySchema,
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

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    describeRoute({
      tags: ['Account Verification'],
      summary: 'Get account verification report',
      description:
        'Get the account verification report using a unique code from a successful open banking connection. This report provides identity verification and bank account details.',
      operationId: 'get-accountVerification-reports-code',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          headers: {
            'X-State': {
              style: 'simple',
              explode: false,
              schema: {
                description: 'The state provided in the routes generation request.',
                example: '123A-456B-789C-10D',
              },
            },
          },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountVerificationReportResponseSchema)),
              examples: {
                'Account verification report (ACH)': {
                  summary: 'Account verification report for an ACH account',
                  description: 'Provides a detailed report of verified ACH account.',
                  value: {
                    id: 'nJwJE68h6vlSEnk',
                    country: 'US',
                    accounts: [
                      {
                        accountId: 'XvNzLGMpl3fBevllWEwks3jvBvPy88sbkypkP',
                        accountType: 'CURRENT',
                        accountName: 'Plaid Gold Standard 0% Interest Checking',
                        accountNumber: '1111222233330000',
                        currency: 'USD',
                        identifiers: {
                          ach: { accountNumber: '1111222233330000', routingNumber: '011401533' },
                        },
                        parties: [
                          {
                            identity: { fullLegalName: 'Jane Doe', name: 'Jane Doe' },
                            role: 'HOLDER',
                          },
                        ],
                        bankName: 'Wells Fargo',
                      },
                      {
                        accountId: 'XvNzLGMpl3fBevllWEwks3jvBvPy88sbkypkP',
                        accountType: 'CURRENT',
                        accountName: 'Plaid Gold Standard 0% Interest Checking',
                        accountNumber: '3333222211110000',
                        currency: 'USD',
                        identifiers: {
                          ach: { accountNumber: '3333222211110000', routingNumber: '033587521' },
                        },
                        parties: [
                          {
                            identity: { fullLegalName: 'Jane Doe', name: 'Jane Doe' },
                            role: 'HOLDER',
                          },
                        ],
                        bankName: 'Bank of America',
                      },
                    ],
                  },
                },
                'Account verification report (BSB)': {
                  summary: 'Account verification report for a BSB account',
                  description: 'Provides a detailed report of verified BSB account.',
                  value: {
                    id: 'lkumovjdFQFy6JhbSaWTa8sCH79fzJJnFMKpkSST09ism2lCMlsnSEsrjx6XNr4u_kxhSg==',
                    country: 'AU',
                    accounts: [
                      {
                        accountId:
                          'lkumovjdFQFy6JhbSaWTa8sCH79fzJJnFMKpkSST09ism2lCMlsnSEsrjx6XNr4u_kxhSg==',
                        accountType: 'UNKNOWN',
                        accountName: 'Savings Account',
                        accountNumber: '37458052',
                        currency: 'AUD',
                        identifiers: { bsb: { accountNumber: '37458052', bsbCode: '413574' } },
                        parties: [
                          {
                            identity: { fullLegalName: 'Peter Sherman', name: 'Peter' },
                            role: 'HOLDER',
                          },
                        ],
                        bankName: 'Banking Sandbox Data Holder',
                      },
                    ],
                  },
                },
                'Account verification report (EFT)': {
                  summary: 'Account verification report for an EFT account',
                  description: 'Provides a detailed report of verified EFT account.',
                  value: {
                    id: '69ee9452ef824fe092f1417f37535755',
                    country: 'CA',
                    accounts: [
                      {
                        accountId: 'th7681t6j876930300478t246534j8fi',
                        accountType: 'CURRENT',
                        accountName: 'Checking Account 1',
                        accountNumber: '111122220000',
                        currency: 'CAD',
                        identifiers: {
                          eft: {
                            accountNumber: '111122220000',
                            branch: '01533',
                            institution: '114',
                          },
                        },
                        parties: [
                          {
                            identity: { fullLegalName: 'Jessie Dean', name: 'Jessie Dean' },
                            role: 'HOLDER',
                          },
                        ],
                        bankName: 'Plaid Demo Bank',
                      },
                    ],
                  },
                },
                'Account verification report (IBAN)': {
                  summary: 'Account verification report for an IBAN account',
                  description: 'Provides a detailed report of verified IBAN account.',
                  value: {
                    id: '69ee9452ef824fe092f1417f37535755',
                    country: 'ES',
                    accounts: [
                      {
                        accountId: 'ed5080e4f485430290475d246534c8fd',
                        accountType: 'CURRENT',
                        accountName: 'Checking Account 1',
                        accountNumber: 'ES1376230223254275408743',
                        currency: 'EUR',
                        identifiers: {
                          iban: {
                            iban: 'ES1376230223254275408743',
                            bban: '76230223254275408743',
                            bic: 'BIC001',
                          },
                        },
                        parties: [
                          {
                            identity: {
                              fullLegalName: 'Alberta Bobbeth Charleson',
                              name: 'Alberta Bobbeth Charleson',
                            },
                            role: 'HOLDER',
                          },
                        ],
                        bankName: 'Tink Demo Bank',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not in the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description:
            'Unauthorized - The API credential used in the request is invalid or does not have the right permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - The entity was not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Request rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ code: Type.String({ minLength: 1 }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    describeRoute({
      tags: ['Account Verification'],
      summary: 'Create routes for account verification',
      description:
        'Create a list of routes for verifying bank accounts of third-party individuals. Successful connections generate a unique code used for requesting bank reports and verifying identity.',
      operationId: 'post-accountVerification-routes',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountVerificationRoutesResponseSchema)),
              examples: {
                'Account verification routes response': {
                  summary: 'Response detailing available bank routes for account verification',
                  description:
                    'Returns a list of bank providers available for account verification in the specified country, along with their respective redirection URLs to initiate the authentication flow.',
                  value: {
                    routes: [
                      {
                        provider: {
                          name: 'Tink',
                          logoURL:
                            'https://obgateway.adyen.com/obgateway/static/provider/images/tink-logo.svg',
                        },
                        link: 'https://obgateway.adyen.com/obgateway/provider/outgoing/tink/redirect/13ec4802-c987-4f8c-8909-9a75ff567256',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not in the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description:
            'Unauthorized - The API credential used in the request is invalid or does not have the right permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '429': {
          description: 'Too Many Requests - Request rate limit exceeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AccountVerificationRoutesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
