import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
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

export const processorHandler = new Hono()
  .post(
    '/processor/apex/processor_token/create',
    describeRoute({
      description:
        'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
      externalDocs: { url: '/none/' },
      operationId: 'processorApexProcessorTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProcessorTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Apex bank account token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorApexProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/auth/get',
    describeRoute({
      description:
        "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking or savings account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
      externalDocs: { url: '/api/processors/#processorauthget' },
      operationId: 'processorAuthGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    numbers: {
                      ach: {
                        account: '9900009606',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        routing: '011401533',
                        wire_routing: '021000021',
                      },
                      bacs: {
                        account: '31926819',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        sort_code: '601613',
                      },
                      eft: {
                        account: '111122223333',
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        branch: '01140',
                        institution: '021',
                      },
                      international: {
                        account_id: 'vzeNDwK7KQIm4yEog683uElbp9GRLEFXGK98D',
                        bic: 'NWBKGB21',
                        iban: 'GB29NWBK60161331926819',
                      },
                    },
                    request_id: '1zlMf',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorAuthGetResponseSchema)),
            },
          },
          description: 'success',
        },
      },
      summary: 'Retrieve Auth data',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorAuthGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/balance/get',
    describeRoute({
      description:
        "The `/processor/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ",
      externalDocs: { url: '/api/processors/#processorbalanceget' },
      operationId: 'processorBalanceGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'QKKzevvp33HxPWpoqn6rI13BxW4awNSjnw4xv',
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Checking',
                      subtype: 'checking',
                      type: 'depository',
                    },
                    request_id: '1zlMf',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorBalanceGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Balance data',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorBalanceGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/bank_transfer/create',
    describeRoute({
      description:
        'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
      externalDocs: { url: '/api/processors/#bank_transfercreate' },
      operationId: 'processorBankTransferCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bank_transfer: {
                      account_id: '6qL6lWoQkAfNE3mB8Kk5tAnvpX81qefrvvl7B',
                      ach_class: 'ppd',
                      amount: '12.34',
                      cancellable: true,
                      created: '2020-08-06T17:27:15Z',
                      custom_tag: 'my tag',
                      description: 'Testing2',
                      direction: 'outbound',
                      failure_reason: null,
                      id: '460cbe92-2dcc-8eae-5ad6-b37d0ec90fd9',
                      iso_currency_code: 'USD',
                      metadata: { key1: 'value1', key2: 'value2' },
                      network: 'ach',
                      origination_account_id: '11111111-1111-1111-1111-111111111111',
                      status: 'pending',
                      type: 'credit',
                      user: {
                        email_address: 'plaid@plaid.com',
                        legal_name: 'John Smith',
                        routing_number: '111111111',
                      },
                    },
                    request_id: 'saKrIBuEB9qJZno',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorBankTransferCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Create a bank transfer as a processor',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorBankTransferCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/identity/get',
    describeRoute({
      description:
        'The `/processor/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses.',
      externalDocs: { url: '/api/processors/#processoridentityget' },
      operationId: 'processorIdentityGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    account: {
                      account_id: 'XMGPJy4q1gsQoKd5z9R3tK8kJ9EWL8SdkgKMq',
                      balances: {
                        available: 100,
                        current: 110,
                        iso_currency_code: 'USD',
                        limit: null,
                        unofficial_currency_code: null,
                      },
                      mask: '0000',
                      name: 'Plaid Checking',
                      official_name: 'Plaid Gold Standard 0% Interest Checking',
                      owners: [
                        {
                          addresses: [
                            {
                              data: {
                                city: 'Malakoff',
                                country: 'US',
                                postal_code: '14236',
                                region: 'NY',
                                street: '2992 Cameron Road',
                              },
                              primary: true,
                            },
                            {
                              data: {
                                city: 'San Matias',
                                country: 'US',
                                postal_code: '93405-2255',
                                region: 'CA',
                                street: '2493 Leisure Lane',
                              },
                              primary: false,
                            },
                          ],
                          emails: [
                            { data: 'accountholder0@example.com', primary: true, type: 'primary' },
                            {
                              data: 'accountholder1@example.com',
                              primary: false,
                              type: 'secondary',
                            },
                            {
                              data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                              primary: false,
                              type: 'other',
                            },
                          ],
                          names: ['Alberta Bobbeth Charleson'],
                          phone_numbers: [
                            { data: '1112223333', primary: false, type: 'home' },
                            { data: '1112224444', primary: false, type: 'work' },
                            { data: '1112225555', primary: false, type: 'mobile1' },
                          ],
                        },
                      ],
                      subtype: 'checking',
                      type: 'depository',
                    },
                    request_id: 'eOPkBl6t33veI2J',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorIdentityGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Identity data',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorIdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/decision/report',
    describeRoute({
      description:
        'After calling `/processor/signal/evaluate`, call `/processor/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
      externalDocs: { url: '/api/processors/#processorsignaldecisionreport' },
      operationId: 'processorSignalDecisionReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(ProcessorSignalDecisionReportResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Report whether you initiated an ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalDecisionReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/evaluate',
    describeRoute({
      description:
        'Use `/processor/signal/evaluate` to evaluate a planned ACH transaction as a processor to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/processor/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to our error documentation on [item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
      externalDocs: { url: '/api/processors/#processorsignalevaluate' },
      operationId: 'processorSignalEvaluate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    core_attributes: {
                      days_since_first_plaid_connection: 510,
                      is_savings_or_money_market_account: false,
                      plaid_connections_count_30d: 7,
                      plaid_connections_count_7d: 6,
                      total_plaid_connections_count: 15,
                    },
                    request_id: 'mdqfuVxeoza6mhu',
                    scores: {
                      bank_initiated_return_risk: { risk_tier: 7, score: 72 },
                      customer_initiated_return_risk: { risk_tier: 1, score: 9 },
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorSignalEvaluateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Evaluate a planned ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalEvaluateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/signal/return/report',
    describeRoute({
      description:
        'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
      externalDocs: { url: '/api/processors/#processorsignalreturnreport' },
      operationId: 'processorSignalReturnReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: 'mdqfuVxeoza6mhu' } } },
              schema: resolver(toStandardSchemaV1(ProcessorSignalReturnReportResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response.',
        },
      },
      summary: 'Report a return for an ACH transaction',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorSignalReturnReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/stripe/bank_account_token/create',
    describeRoute({
      description:
        "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nBank account tokens can also be revoked, using `/item/remove`.'",
      externalDocs: { url: '/api/processors/#processorstripebank_account_tokencreate' },
      operationId: 'processorStripeBankAccountTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    request_id: 'xrQNYZ7Zoh6R7gV',
                    stripe_bank_account_token: 'btok_5oEetfLzPklE1fwJZ7SG',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Stripe bank account token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorStripeBankAccountTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/processor/token/create',
    describeRoute({
      description:
        "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. Note that Stripe partnerships use bank account tokens instead; see `/processor/stripe/bank_account_token/create` for creating tokens for use with Stripe integrations. Once created, a processor token for a given Item cannot be modified or updated. If the account must be linked to a new or different partner resource, create a new Item by having the user go through the Link flow again; a new processor token can then be created from the new `access_token`. Processor tokens can also be revoked, using `/item/remove`.",
      externalDocs: { url: '/api/processors/#processortokencreate' },
      operationId: 'processorTokenCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    processor_token: 'processor-sandbox-0asd1-a92nc',
                    request_id: 'xrQNYZ7Zoh6R7gV',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProcessorTokenCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create processor token',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(ProcessorTokenCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
