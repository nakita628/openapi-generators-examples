import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  DefaultErrorResponseEntitySchema,
  IdealPaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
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

export const paymentsHandler = new Hono()
  .post(
    '/payments/cancel',
    describeRoute({
      tags: ['Payments'],
      summary: 'Cancel payment',
      description: 'Cancels the payment. Returns a URL for user redirection.',
      operationId: 'post-payments-cancel',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CancelPaymentResponseSchema)),
              examples: {
                'Cancel payment response.': {
                  summary: 'Cancel payment response.',
                  description:
                    'Specifies the link to where the user should be redirected to. Will always only contain a `cancel` link.',
                  value: { links: { cancel: { href: 'https://cancelUrl.com' } } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_003': {
                  summary: '1069_003 - Token invalid.',
                  description: 'Unprocessable entity, token is invalid.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_003',
                    title: 'The payment token provided in the request is invalid',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_004': {
                  summary: '1069_004 - Payment expired.',
                  description: 'Unprocessable entity, payment has expired.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_004',
                    title: 'Payment has expired and is no longer available',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_005': {
                  summary: '1069_005 - Payment in final state.',
                  description: 'Unprocessable entity, payment is in final state.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_005',
                    title: 'The payment is in a final state and cannot be processed.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_006': {
                  summary: '1069_006 - Payment method returned unprocessable entity error',
                  description:
                    'Unprocessable entity, payment method returned an unprocessable entity error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_006',
                    title: 'he payment method returned an unprocessable entity error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '29_001': {
                  summary: '29_001 - Request has missing or invalid fields.',
                  description: 'Unprocessable entity, request has missing or invalid fields.',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                    invalidFields: [
                      { name: 'payload', value: 'null', message: 'must not be null' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CancelPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/confirm',
    describeRoute({
      tags: ['Payments'],
      summary: 'Confirm payment',
      description:
        '    Confirms the payment using Strong Customer Authentication (SCA).\n\n    To confirm a payment you must make this request two times:\n\n    1. Make this request to initiate SCA and receive the WWW-Authenticate header.\n    2. After the user completes the SCA challenge, make this request again, including the updated WWW-Authenticate header.\n\n    The second response provides a redirection URL that guides the user to a payment success or failure page.\nFor more information, see our [documentation](https://docs.adyen.com/business-accounts/send-funds-ideal-integration).',
      operationId: 'post-payments-confirm',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConfirmPaymentResponseSchema)),
              examples: {
                'Confirm payment response.': {
                  summary: 'Confirm payment response.',
                  description:
                    'Specifies the link to where the user should be redirected to. Will contain a `success` link if payment was made succesfully, and a `cancel` if it failed.',
                  value: { links: { success: { href: 'https://successUrl.com' } } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '401': {
          description:
            'Unauthorized - The API credential used in the request is invalid or does not have the right permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_401': {
                  summary: '00_401 - Unauthorized',
                  description:
                    'User needs to perform SCA before continuing with this operation. There will be a WWW-Authenticate header included with this response with the SCA challenge. For more info on SCA check this documentation: https://docs.adyen.com/business-accounts/implement-sca/',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    errorCode: '00_401',
                    title: 'Unauthorized',
                    detail: 'User needs to perform SCA',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 401,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_422': {
                  summary: '00_422 - Unprocessable entity.',
                  description: 'Unprocessable entity.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '00_422',
                    title: 'SCA Challenge invalid.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_003': {
                  summary: '1069_003 - Token invalid.',
                  description: 'Unprocessable entity, token is invalid.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_003',
                    title: 'The payment token provided in the request is invalid',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_004': {
                  summary: '1069_004 - Payment expired.',
                  description: 'Unprocessable entity, payment has expired.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_004',
                    title: 'Payment has expired and is no longer available',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_005': {
                  summary: '1069_005 - Payment in final state.',
                  description: 'Unprocessable entity, payment is in final state.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_005',
                    title: 'The payment is in a final state and cannot be processed.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_006': {
                  summary: '1069_006 - Payment method returned unprocessable entity error',
                  description:
                    'Unprocessable entity, payment method returned an unprocessable entity error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_006',
                    title: 'he payment method returned an unprocessable entity error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '29_001': {
                  summary: '29_001 - Request has missing or invalid fields.',
                  description: 'Unprocessable entity, request has missing or invalid fields.',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                    invalidFields: [
                      { name: 'payload', value: 'null', message: 'must not be null' },
                    ],
                  },
                },
                '30_013': {
                  summary: '30_013 - Balance account not found',
                  description: 'Not found, the requested balance account could not be not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '30_013',
                    title: 'Balance account not found',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_500': {
                  summary: '00_500 - Internal error.',
                  description: 'Internal error (generic).',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal',
                    errorCode: '00_500',
                    title: 'An internal error happened',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'www-authenticate': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ConfirmPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payments/details',
    describeRoute({
      tags: ['Payments'],
      summary: 'Retrieve payment details',
      description:
        'Returns the details of an open payment, which you must show to the user. Also provides a token required to [confirm](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/confirm) or [cancel](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/cancel) the payment.',
      operationId: 'post-payments-details',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentDetailsResponseSchema)),
              examples: {
                'Retrieve payment details response.': {
                  summary: 'Open payment details and token.',
                  description:
                    'Returns a details object with the amount, counterparty, description and expiration of the payment, and a token required for the requests to confirm or cancel the payment.',
                  value: {
                    details: {
                      amount: { currency: 'EUR', value: 200 },
                      counterparty: {
                        accountHolder: { fullName: 'Test company' },
                        accountIdentification: { iban: 'NL29ADYX0000000000', type: 'iban' },
                      },
                      description: 'MyStoreDemo-Donation-1754056596388',
                      expiresAt: '2025-08-01T14:16:42.887Z',
                    },
                    token: 'TOKEN_PLACEHOLDER',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_004': {
                  summary: '1069_004 - Payment expired.',
                  description: 'Unprocessable entity, payment has expired.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_004',
                    title: 'Payment has expired and is no longer available',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_005': {
                  summary: '1069_005 - Payment in final state.',
                  description: 'Unprocessable entity, payment is in final state.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_005',
                    title: 'The payment is in a final state and cannot be processed.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_006': {
                  summary: '1069_006 - Payment method returned unprocessable entity error',
                  description:
                    'Unprocessable entity, payment method returned an unprocessable entity error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_006',
                    title: 'he payment method returned an unprocessable entity error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '29_001': {
                  summary: '29_001 - Request has missing or invalid fields.',
                  description: 'Unprocessable entity, request has missing or invalid fields.',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                    invalidFields: [
                      { name: 'payload', value: 'null', message: 'must not be null' },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(IdealPaymentDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
