import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NewBatchItemResponseSchema,
  ApiErrorSchema,
  PaymentRequestPaymentSchema,
  AccountConfigurationSchema,
  ActivitySchema,
  AddressSchema,
  BusinessServiceSchema,
  FxRateSchema,
  LimitSchema,
  NewPayeesBatchSchema,
  PaymentRequestReportSchema,
  PaymentRequestsSentSchema,
  PublicPaymentRequestSchema,
  ApiErrorV2Schema,
  BatchItemInternationalTransferSchema,
  AccountV2Schema,
  StatusSchema,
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

export const v2Handler = new Hono()
  .get(
    '/v2/accounts',
    describeRoute({
      summary: 'List accounts (V2)',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'getAccountsV2',
      responses: {
        '200': {
          description: 'An array of account objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ activities: Type.Optional(Type.Array(AccountV2Schema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/accounts/:ican',
    describeRoute({
      summary: 'Get details of an account (V2)',
      description:
        'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'getAccountByIdV2',
      responses: {
        '200': {
          description: 'An account information object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountV2Schema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ican: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The ican of the account to retrieve',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican',
    describeRoute({
      summary: 'Update account configuration',
      description:
        'This endpoint changes the name associated with an account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'updateAccountConfig',
      responses: {
        '204': { description: 'The account was updated.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ican: Type.String({ description: 'The unique id for the account', examples: ['12345'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    describeRoute({
      summary: 'Request international account details',
      description:
        'This endpoint will request international account details to be added to your Fire account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT_INTERNATIONALDETAILS to use this endpoint. Please note this feature is currently in pilot testing, and therefore only available to certain customers.',
      tags: ['Accounts'],
      operationId: 'requestInternationalDetails',
      responses: {
        '204': {
          description:
            "No body is returned - “Status 204 No Content” signifies the call was successful. You will need to call 'Get details of an account' to view your international account details.",
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          ican: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The ican of the account to retrieve',
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/activities',
    describeRoute({
      summary: 'Get activity',
      description:
        'This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.',
      tags: ['Accounts'],
      operationId: 'getActivities',
      responses: {
        '200': {
          description: 'An array of activity objects.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ activities: Type.Optional(Type.Array(ActivitySchema)) }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    describeRoute({
      summary: 'Get list of all payment attempts related to a payment request',
      description:
        'This endpoint will retrieve the list of payments attempted against an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS to use this endpoint.\n',
      tags: ['Open Banking'],
      operationId: 'getPaymentRequestPaymentsv2',
      responses: {
        '200': {
          description: 'The Payment Request Payments',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequestPaymentSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentRequestCode: Type.String({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    describeRoute({
      summary: 'Get a report from a payment request',
      description:
        'This endpoint will retrieve a report for an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS to use this endpoint.\n',
      tags: ['Open Banking'],
      operationId: 'getPaymentRequestReportV2',
      responses: {
        '200': {
          description: 'The Payment Request Report',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequestReportSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentRequestCode: Type.String({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/sent',
    describeRoute({
      summary: 'Get a list of payment request transactions',
      description:
        'This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.\n',
      tags: ['Open Banking'],
      operationId: 'getPaymentRequestsSentV2',
      responses: {
        '200': {
          description: 'The list of payment requests sent',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequestsSentSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/public',
    describeRoute({
      summary: 'List details of a public payment request',
      description:
        'This endpoint returns an object of payment request information. You will need to enable PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST to use this endpoint.',
      tags: ['Open Banking'],
      operationId: 'getPublicPaymentRequest',
      responses: {
        '200': {
          description: 'The Payment Request Information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPaymentRequestSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentRequestCode: Type.String({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fx/rate',
    describeRoute({
      summary: 'Get FX rates',
      description:
        'This endpoint returns the exchange rate between two currencies. You will need to enable PERM_BUSINESS_GET_FX_RATE to use this endpoint.',
      tags: ['FX'],
      operationId: 'getFXRates',
      responses: {
        '200': {
          description: 'An object of FX information',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FxRateSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sellCurrency: Type.String({ description: 'The currency the money is currently in' }),
          buyCurrency: Type.String({ description: 'The currency the money is being converted to' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/limits',
    describeRoute({
      summary: 'List all limits',
      description:
        'This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.',
      tags: ['Profile Management'],
      operationId: 'getLimits',
      responses: {
        '200': {
          description: 'An object of limit information',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LimitSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    describeRoute({
      summary: 'Send test webhooks',
      description:
        'This endpoint sends a test webhook response for a selected event to the chosen URL. You will need to enable PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'sendTestWebhook',
      responses: {
        '200': { description: 'Webhook test sent.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webhookId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The ID of the webhook to test',
                  examples: ['32'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
          event: Type.Union(
            [
              Type.Literal('LODGEMENT_RECEIVED'),
              Type.Literal('PAYMENT_RECEIVED'),
              Type.Literal('PAYMENT_REQUEST_PAYMENT_RECEIVED'),
              Type.Literal('ACCOUNT_CREATED'),
              Type.Literal('CARD_CREATED'),
              Type.Literal('CARD_AUTHORISATION'),
              Type.Literal('CARD_SETTLEMENT'),
              Type.Literal('PAYMENT_REQUEST_PAYMENT_AUTHORISED'),
              Type.Literal('PIS_LODGEMENT_RECEIVED'),
            ],
            {
              description:
                'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
              examples: ['CARD_AUTHORISATION'],
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    describeRoute({
      summary: 'List all webhooks',
      description:
        'This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.',
      tags: ['API and Webhooks'],
      operationId: 'getWebhookEvents',
      responses: {
        '200': {
          description: 'An object of information about your webhooks',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/newpayees',
    describeRoute({
      summary: 'List new payees in a batch',
      description:
        'This endpoint will retrieve a list of details of batch items with new payees. You will need to enable PERM_BUSINESS_GET_BATCH_NEWPAYEES to use this endpoint.\n',
      tags: ['Batch Payments'],
      operationId: 'getNewPayeeBatch',
      responses: {
        '200': {
          description: 'New Payee Object',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NewPayeesBatchSchema)) },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The UUID for the batch',
            examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentUuid',
    describeRoute({
      summary: 'Get payment details',
      description:
        "This endpoint will return the details of a specific open banking payment. You will need to enable PERM_BUSINESS_GET_PAYMENT to use this endpoint.\n\nAs your customer goes through the payment submission journey, the payment status will change. The endpoint will return one of the following statuses:\n\n* `AWAITING_AUTHORISATION` - This is the initial status of all payments, indicating that the user has consented to be directed to their ASPSP/Bank's application. Payments remaining at this status may be considered abandoned.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts require dual authorisation for payments.\n* `NOT_AUTHORISED` - This is a final status, and indicates that the payment initiation was cancelled by the customer, rejected by the ASPSP/Bank, an error response returned by the ASPSP/Bank, eg. low balance in the customers account.\n* `PENDING` - The customer has authorised the payment in their app, but their ASPSP/bank may want to carry out an internal check before funding the transaction.\n* `AUTHORISED` - The payment is successfully initiated, having been authorised by your customer and their ASPSP/Bank.\n\nOnce the payment is successfully initiated, ie. `AUTHORISED`, the ASPSP/Bank should settle the funds, which are then applied to your Fire account.\n\n* `FUNDS_CONFIRMED` - This status is currently available for GBP payments only. The payment has been received by Fire and will be applied to your account in the next file run.\n* `SETTLED` - This is a final status, indicating that funds have been applied to your Fire GBP or EUR account.\n",
      tags: ['Open Banking'],
      operationId: 'getPaymentDetailsv2',
      responses: {
        '200': {
          description: 'The Payment Request details object',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentRequestPaymentSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentUuid: Type.String({
            description: 'The unique id for the transaction.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    describeRoute({
      summary: 'List items for an international transfer batch',
      description:
        'Returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'getItemsBatchInternationalTransfer',
      responses: {
        '200': {
          description:
            'A fire.com list object of Batch Items (Internal transfers, Bank transfers or International transfers).',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                    items: Type.Optional(Type.Array(BatchItemInternationalTransferSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description:
                      'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                    examples: ['0'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    description: 'The number of records to return. Defaults to 10 - max is 200.',
                    examples: ['10'],
                    pattern: '^-?\\d+$',
                  }),
                  (value) => BigInt(value) >= -9223372036854775808n,
                  () => 'must be >= -9223372036854775808',
                ),
                (value) => BigInt(value) <= 9223372036854775807n,
                () => 'must be <= 9223372036854775807',
              ),
            )
              .Decode((value) => BigInt(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    describeRoute({
      summary: 'Add an international transfer to a Batch',
      description:
        'This endpoint allows you to add an international transfer to a batch. International transfers must be added to a batch using the Payee ID (**Mode 1**). Payees must be set up using the web application.\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n',
      tags: ['Batch Payments'],
      operationId: 'addInternationalTransferBatchPayment',
      responses: {
        '200': {
          description:
            'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NewBatchItemResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          icanFrom: Type.Optional(
            Type.Integer({
              description: 'The Fire account ID for the fire.com account the funds are taken from.',
              examples: [2001],
            }),
          ),
          payeeId: Type.Optional(
            Type.Integer({ description: 'The ID of the existing payee', examples: [15002] }),
          ),
          amount: Type.Optional(
            Type.Integer({
              description:
                'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
              examples: [500],
            }),
          ),
          myRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction for your records - not shown to the beneficiary.',
              examples: ['Payment to John Smith for Consultancy in device.'],
            }),
          ),
          yourRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              examples: ['ACME LTD - INV 23434'],
            }),
          ),
          paymentReason: Type.Optional(
            Type.String({
              description:
                'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
              examples: ['Invoice Payment, Salary/Dividend Payment'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    describeRoute({
      summary: 'Remove an international transfer from a batch',
      description:
        'This endpoint will remove a payment from an existing Batch (International Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
      tags: ['Batch Payments'],
      operationId: 'deleteInternationalTransferBatchPayment',
      responses: {
        '200': { description: 'Batch payment deleted successfully.' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Type.String({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/address',
    describeRoute({
      summary: 'Get the address of a user',
      description:
        'This endpoint will return the address of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER_ADDRESS to use this endpoint.',
      tags: ['Profile Management'],
      operationId: 'getUserAddress',
      responses: {
        '200': {
          description: "A user's address",
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddressSchema)) } },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userId: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'Lists a specific User',
                  examples: ['14059'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/services',
    describeRoute({
      summary: 'Get service Fees and info',
      description:
        'This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.',
      tags: ['Profile Management'],
      operationId: 'getServiceFees',
      responses: {
        '200': {
          description: 'An object of services information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BusinessServiceSchema))),
            },
          },
        },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    describeRoute({
      summary: 'Update the status of a payment request',
      description:
        'This endpoint will update the status of a payment request. The payment request should be active or removed. You will need to enable PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS to use this endpoint.\n',
      tags: ['Open Banking'],
      operationId: 'updatePaymentRequest',
      responses: {
        '204': { description: '204 no content' },
        '400': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '401': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'An error has occurred. Any 403 errors usually mean your access token is invalid or missing. For other errors, check the validity of your input, and if you are permitted to access this endpoint.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(ApiErrorV2Schema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentRequestCode: Type.String({
            description: 'The code of the payment request to update',
            examples: ['xyzabcde'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
