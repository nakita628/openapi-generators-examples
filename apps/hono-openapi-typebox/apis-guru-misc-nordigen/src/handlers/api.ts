import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountV2Schema,
  CreditorAccountSchema,
  CreditorAccountWriteSchema,
  CreditorAccountWriteRequestSchema,
  EndUserAgreementSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentReadSchema,
  PaymentWriteSchema,
  PaymentWriteRequestSchema,
  RequisitionV2Schema,
  RequisitionV2RequestSchema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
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

export const apiHandler = new Hono()
  .get(
    '/api/v2/accounts/premium/:id/transactions/',
    describeRoute({
      description: 'Access account premium transactions.',
      operationId: 'retrieve account transactions v2',
      responses: {
        '200': { description: 'No response body' },
        '400': {
          content: {
            'application/json': {
              examples: {
                DateRangeError: {
                  description: 'Incorrect date range in query parameters',
                  summary: 'Date range error',
                  value: {
                    detail:
                      "Starting date '2023-03-13' is greater than end date '2023-03-03'. When specifying date range, starting date must precede the end date",
                    status_code: 400,
                    summary: 'Incorrect date range',
                  },
                },
                InvalidID: {
                  description: 'Invalid Account ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '$ACCOUNT_ID is not a valid Account UUID. ',
                    status_code: 400,
                    summary: 'Invalid Account ID',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                AccessExpiredError: {
                  description: "Couldn't update account transactions",
                  summary: 'Access Expired Error',
                  value: {
                    detail:
                      'Access has expired or it has been revoked. To restore access reconnect the account.',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'AccessExpiredError',
                  },
                },
                AccountInactiveError: {
                  description: "Couldn't update account transactions",
                  summary: 'Account Inactive Error',
                  value: {
                    detail: 'Account has been deactivated or it no longer exists.',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'AccountInactiveError',
                  },
                },
                FailedAuthentication: {
                  description: "Couldn't update account transactions",
                  summary: 'Failed Authentication',
                  value: {
                    detail: 'SSN Verification has failed',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'FailedAuthentication',
                  },
                },
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                AccountAccessForbidden: {
                  description: "Couldn't update account transactions",
                  summary: 'Account Access Forbidden',
                  value: {
                    detail:
                      'Access to account is forbidden. The user might not have the necessary permissions.',
                    status_code: 403,
                    summary: "Couldn't update account transactions",
                    type: 'AccountAccessForbidden',
                  },
                },
                AccountEUAScopeError: {
                  description: "EUA doesn't allow access to account transactions.",
                  summary: 'Account EUA scope error',
                  value: {
                    detail:
                      "EUA doesn't allow access to account transactions. Check EUA access scope. Or create new EUA with correct access scope",
                    status_code: 403,
                    summary: 'End User Agreement (EUA) access scope error',
                  },
                },
                AccountValidEUAError: {
                  description: 'Account has no valid End User Agreement',
                  summary: 'Account valid EUA error',
                  value: {
                    detail:
                      'Account exists but there is no valid End User Agreement permitting you to access it',
                    status_code: 403,
                    summary: 'No valid End User Agreement',
                  },
                },
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AccountNotFoundError: {
                  description: 'Account not found',
                  summary: 'Account not found error',
                  value: {
                    detail: 'Please check whether you specified a valid Account ID',
                    status_code: 404,
                    summary: 'Account ID $ACC_ID not found',
                  },
                },
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                AccountStateError: {
                  description: 'Account state does not support this operation',
                  summary: 'Account state error',
                  value: {
                    aspsp_identifier: 'string',
                    created: '2023-03-03 17:05:05.270281+00:00',
                    iban: 'string',
                    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    last_accessed: '2023-03-03 17:05:05.270299+00:00',
                    status: 'ERROR',
                  },
                },
                AccountSuspendedError: {
                  description: 'Account or its requisition suspended',
                  summary: 'Account suspended error',
                  value: {
                    detail:
                      'This account or its requisition was suspended due to numerous errors that occurred while accessing it.',
                    status_code: 409,
                    summary: 'Account suspended',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                RateLimitError: {
                  description: "Couldn't update account transactions",
                  summary: 'Rate Limit Error',
                  value: {
                    detail: 'Daily request limit set by the Institution has been exceeded.',
                    status_code: 429,
                    summary: "Couldn't update account transactions",
                    type: 'RateLimitError',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                UnknownRequestError: {
                  description: "Couldn't update account transactions",
                  summary: 'Unknown Request Error',
                  value: {
                    detail: 'Request to Institution returned an error',
                    status_code: 500,
                    summary: "Couldn't update account transactions",
                    type: 'UnknownRequestError',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '503': {
          content: {
            'application/json': {
              examples: {
                ConnectionError: {
                  description: "Couldn't update account transactions",
                  summary: 'Connection Error',
                  value: {
                    detail: "Couldn't connect to Institution",
                    status_code: 503,
                    summary: "Couldn't update account transactions",
                    type: 'ConnectionError',
                  },
                },
                ServiceError: {
                  description: "Couldn't update account transactions",
                  summary: 'Service Error',
                  value: {
                    detail: 'Institution service unavailable',
                    status_code: 503,
                    summary: "Couldn't update account transactions",
                    type: 'ServiceError',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
      },
      tags: ['premium'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country: Type.Optional(Type.String()),
          date_from: Type.Optional(Type.String({ format: 'date' })),
          date_to: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/',
    describeRoute({
      description:
        'Access account metadata.\n\nInformation about the account record, such as the processing status and IBAN.\n\nAccount status is recalculated based on the error count in the latest req.',
      operationId: 'retrieve account metadata',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountV2Schema)) },
          },
          description: 'sample account metadata',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Any()))),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AccountNotFoundError: {
                  description: 'Account not found',
                  summary: 'Account not found error',
                  value: {
                    detail: 'Please check whether you specified a valid Account ID',
                    status_code: 404,
                    summary: 'Account ID $ACC_ID not found',
                  },
                },
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account not found',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/balances/',
    describeRoute({
      description:
        'Access account balances.\n\nBalances will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_balances_retrieve',
      responses: {
        '400': {
          content: {
            'application/json': {
              examples: {
                DateRangeError: {
                  description: 'Incorrect date range in query parameters',
                  summary: 'Date range error',
                  value: {
                    detail:
                      "Starting date '2023-03-13' is greater than end date '2023-03-03'. When specifying date range, starting date must precede the end date",
                    status_code: 400,
                    summary: 'Incorrect date range',
                  },
                },
                InvalidID: {
                  description: 'Invalid Account ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '$ACCOUNT_ID is not a valid Account UUID. ',
                    status_code: 400,
                    summary: 'Invalid Account ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Date range error',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                AccessExpiredError: {
                  description: "Couldn't update account balances",
                  summary: 'Access Expired Error',
                  value: {
                    detail:
                      'Access has expired or it has been revoked. To restore access reconnect the account.',
                    status_code: 401,
                    summary: "Couldn't update account balances",
                    type: 'AccessExpiredError',
                  },
                },
                AccountInactiveError: {
                  description: "Couldn't update account balances",
                  summary: 'Account Inactive Error',
                  value: {
                    detail: 'Account has been deactivated or it no longer exists.',
                    status_code: 401,
                    summary: "Couldn't update account balances",
                    type: 'AccountInactiveError',
                  },
                },
                FailedAuthentication: {
                  description: "Couldn't update account balances",
                  summary: 'Failed Authentication',
                  value: {
                    detail: 'SSN Verification has failed',
                    status_code: 401,
                    summary: "Couldn't update account balances",
                    type: 'FailedAuthentication',
                  },
                },
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Failed Authentication',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                AccountAccessForbidden: {
                  description: "Couldn't update account balances",
                  summary: 'Account Access Forbidden',
                  value: {
                    detail:
                      'Access to account is forbidden. The user might not have the necessary permissions.',
                    status_code: 403,
                    summary: "Couldn't update account balances",
                    type: 'AccountAccessForbidden',
                  },
                },
                AccountEUAScopeError: {
                  description: "EUA doesn't allow access to account balances.",
                  summary: 'Account EUA scope error',
                  value: {
                    detail:
                      "EUA doesn't allow access to account balances. Check EUA access scope. Or create new EUA with correct access scope",
                    status_code: 403,
                    summary: 'End User Agreement (EUA) access scope error',
                  },
                },
                AccountValidEUAError: {
                  description: 'Account has no valid End User Agreement',
                  summary: 'Account valid EUA error',
                  value: {
                    detail:
                      'Account exists but there is no valid End User Agreement permitting you to access it',
                    status_code: 403,
                    summary: 'No valid End User Agreement',
                  },
                },
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account Access Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AccountNotFoundError: {
                  description: 'Account not found',
                  summary: 'Account not found error',
                  value: {
                    detail: 'Please check whether you specified a valid Account ID',
                    status_code: 404,
                    summary: 'Account ID $ACC_ID not found',
                  },
                },
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account not found error',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                AccountStateError: {
                  description: 'Account state does not support this operation',
                  summary: 'Account state error',
                  value: {
                    aspsp_identifier: 'string',
                    created: '2023-03-03 17:05:05.270281+00:00',
                    iban: 'string',
                    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    last_accessed: '2023-03-03 17:05:05.270299+00:00',
                    status: 'ERROR',
                  },
                },
                AccountSuspendedError: {
                  description: 'Account or its requisition suspended',
                  summary: 'Account suspended error',
                  value: {
                    detail:
                      'This account or its requisition was suspended due to numerous errors that occurred while accessing it.',
                    status_code: 409,
                    summary: 'Account suspended',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account state error',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                RateLimitError: {
                  description: "Couldn't update account balances",
                  summary: 'Rate Limit Error',
                  value: {
                    detail: 'Daily request limit set by the Institution has been exceeded.',
                    status_code: 429,
                    summary: "Couldn't update account balances",
                    type: 'RateLimitError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Rate Limit Error',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                UnknownRequestError: {
                  description: "Couldn't update account balances",
                  summary: 'Unknown Request Error',
                  value: {
                    detail: 'Request to Institution returned an error',
                    status_code: 500,
                    summary: "Couldn't update account balances",
                    type: 'UnknownRequestError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Request Error',
        },
        '503': {
          content: {
            'application/json': {
              examples: {
                ConnectionError: {
                  description: "Couldn't update account balances",
                  summary: 'Connection Error',
                  value: {
                    detail: "Couldn't connect to Institution",
                    status_code: 503,
                    summary: "Couldn't update account balances",
                    type: 'ConnectionError',
                  },
                },
                ServiceError: {
                  description: "Couldn't update account balances",
                  summary: 'Service Error',
                  value: {
                    detail: 'Institution service unavailable',
                    status_code: 503,
                    summary: "Couldn't update account balances",
                    type: 'ServiceError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Connection Error',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/details/',
    describeRoute({
      description:
        'Access account details.\n\nAccount details will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_details_retrieve',
      responses: {
        '400': {
          content: {
            'application/json': {
              examples: {
                DateRangeError: {
                  description: 'Incorrect date range in query parameters',
                  summary: 'Date range error',
                  value: {
                    detail:
                      "Starting date '2023-03-13' is greater than end date '2023-03-03'. When specifying date range, starting date must precede the end date",
                    status_code: 400,
                    summary: 'Incorrect date range',
                  },
                },
                InvalidID: {
                  description: 'Invalid Account ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '$ACCOUNT_ID is not a valid Account UUID. ',
                    status_code: 400,
                    summary: 'Invalid Account ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Date range error',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                AccessExpiredError: {
                  description: "Couldn't update account details",
                  summary: 'Access Expired Error',
                  value: {
                    detail:
                      'Access has expired or it has been revoked. To restore access reconnect the account.',
                    status_code: 401,
                    summary: "Couldn't update account details",
                    type: 'AccessExpiredError',
                  },
                },
                AccountInactiveError: {
                  description: "Couldn't update account details",
                  summary: 'Account Inactive Error',
                  value: {
                    detail: 'Account has been deactivated or it no longer exists.',
                    status_code: 401,
                    summary: "Couldn't update account details",
                    type: 'AccountInactiveError',
                  },
                },
                FailedAuthentication: {
                  description: "Couldn't update account details",
                  summary: 'Failed Authentication',
                  value: {
                    detail: 'SSN Verification has failed',
                    status_code: 401,
                    summary: "Couldn't update account details",
                    type: 'FailedAuthentication',
                  },
                },
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Failed Authentication',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                AccountAccessForbidden: {
                  description: "Couldn't update account details",
                  summary: 'Account Access Forbidden',
                  value: {
                    detail:
                      'Access to account is forbidden. The user might not have the necessary permissions.',
                    status_code: 403,
                    summary: "Couldn't update account details",
                    type: 'AccountAccessForbidden',
                  },
                },
                AccountEUAScopeError: {
                  description: "EUA doesn't allow access to account details.",
                  summary: 'Account EUA scope error',
                  value: {
                    detail:
                      "EUA doesn't allow access to account details. Check EUA access scope. Or create new EUA with correct access scope",
                    status_code: 403,
                    summary: 'End User Agreement (EUA) access scope error',
                  },
                },
                AccountValidEUAError: {
                  description: 'Account has no valid End User Agreement',
                  summary: 'Account valid EUA error',
                  value: {
                    detail:
                      'Account exists but there is no valid End User Agreement permitting you to access it',
                    status_code: 403,
                    summary: 'No valid End User Agreement',
                  },
                },
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account Access Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AccountNotFoundError: {
                  description: 'Account not found',
                  summary: 'Account not found error',
                  value: {
                    detail: 'Please check whether you specified a valid Account ID',
                    status_code: 404,
                    summary: 'Account ID $ACC_ID not found',
                  },
                },
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account not found error',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                AccountStateError: {
                  description: 'Account state does not support this operation',
                  summary: 'Account state error',
                  value: {
                    aspsp_identifier: 'string',
                    created: '2023-03-03 17:05:05.270281+00:00',
                    iban: 'string',
                    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    last_accessed: '2023-03-03 17:05:05.270299+00:00',
                    status: 'ERROR',
                  },
                },
                AccountSuspendedError: {
                  description: 'Account or its requisition suspended',
                  summary: 'Account suspended error',
                  value: {
                    detail:
                      'This account or its requisition was suspended due to numerous errors that occurred while accessing it.',
                    status_code: 409,
                    summary: 'Account suspended',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account state error',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                RateLimitError: {
                  description: "Couldn't update account details",
                  summary: 'Rate Limit Error',
                  value: {
                    detail: 'Daily request limit set by the Institution has been exceeded.',
                    status_code: 429,
                    summary: "Couldn't update account details",
                    type: 'RateLimitError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Rate Limit Error',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                UnknownRequestError: {
                  description: "Couldn't update account details",
                  summary: 'Unknown Request Error',
                  value: {
                    detail: 'Request to Institution returned an error',
                    status_code: 500,
                    summary: "Couldn't update account details",
                    type: 'UnknownRequestError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Request Error',
        },
        '503': {
          content: {
            'application/json': {
              examples: {
                ConnectionError: {
                  description: "Couldn't update account details",
                  summary: 'Connection Error',
                  value: {
                    detail: "Couldn't connect to Institution",
                    status_code: 503,
                    summary: "Couldn't update account details",
                    type: 'ConnectionError',
                  },
                },
                ServiceError: {
                  description: "Couldn't update account details",
                  summary: 'Service Error',
                  value: {
                    detail: 'Institution service unavailable',
                    status_code: 503,
                    summary: "Couldn't update account details",
                    type: 'ServiceError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Connection Error',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/accounts/:id/transactions/',
    describeRoute({
      description:
        'Access account transactions.\n\nTransactions will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_transactions_retrieve',
      responses: {
        '400': {
          content: {
            'application/json': {
              examples: {
                DateRangeError: {
                  description: 'Incorrect date range in query parameters',
                  summary: 'Date range error',
                  value: {
                    detail:
                      "Starting date '2023-03-13' is greater than end date '2023-03-03'. When specifying date range, starting date must precede the end date",
                    status_code: 400,
                    summary: 'Incorrect date range',
                  },
                },
                InvalidID: {
                  description: 'Invalid Account ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '$ACCOUNT_ID is not a valid Account UUID. ',
                    status_code: 400,
                    summary: 'Invalid Account ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Date range error',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                AccessExpiredError: {
                  description: "Couldn't update account transactions",
                  summary: 'Access Expired Error',
                  value: {
                    detail:
                      'Access has expired or it has been revoked. To restore access reconnect the account.',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'AccessExpiredError',
                  },
                },
                AccountInactiveError: {
                  description: "Couldn't update account transactions",
                  summary: 'Account Inactive Error',
                  value: {
                    detail: 'Account has been deactivated or it no longer exists.',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'AccountInactiveError',
                  },
                },
                FailedAuthentication: {
                  description: "Couldn't update account transactions",
                  summary: 'Failed Authentication',
                  value: {
                    detail: 'SSN Verification has failed',
                    status_code: 401,
                    summary: "Couldn't update account transactions",
                    type: 'FailedAuthentication',
                  },
                },
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Failed Authentication',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                AccountAccessForbidden: {
                  description: "Couldn't update account transactions",
                  summary: 'Account Access Forbidden',
                  value: {
                    detail:
                      'Access to account is forbidden. The user might not have the necessary permissions.',
                    status_code: 403,
                    summary: "Couldn't update account transactions",
                    type: 'AccountAccessForbidden',
                  },
                },
                AccountEUAScopeError: {
                  description: "EUA doesn't allow access to account transactions.",
                  summary: 'Account EUA scope error',
                  value: {
                    detail:
                      "EUA doesn't allow access to account transactions. Check EUA access scope. Or create new EUA with correct access scope",
                    status_code: 403,
                    summary: 'End User Agreement (EUA) access scope error',
                  },
                },
                AccountValidEUAError: {
                  description: 'Account has no valid End User Agreement',
                  summary: 'Account valid EUA error',
                  value: {
                    detail:
                      'Account exists but there is no valid End User Agreement permitting you to access it',
                    status_code: 403,
                    summary: 'No valid End User Agreement',
                  },
                },
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account Access Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AccountNotFoundError: {
                  description: 'Account not found',
                  summary: 'Account not found error',
                  value: {
                    detail: 'Please check whether you specified a valid Account ID',
                    status_code: 404,
                    summary: 'Account ID $ACC_ID not found',
                  },
                },
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account not found error',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                AccountStateError: {
                  description: 'Account state does not support this operation',
                  summary: 'Account state error',
                  value: {
                    aspsp_identifier: 'string',
                    created: '2023-03-03 17:05:05.270281+00:00',
                    iban: 'string',
                    id: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    last_accessed: '2023-03-03 17:05:05.270299+00:00',
                    status: 'ERROR',
                  },
                },
                AccountSuspendedError: {
                  description: 'Account or its requisition suspended',
                  summary: 'Account suspended error',
                  value: {
                    detail:
                      'This account or its requisition was suspended due to numerous errors that occurred while accessing it.',
                    status_code: 409,
                    summary: 'Account suspended',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Account state error',
        },
        '429': {
          content: {
            'application/json': {
              examples: {
                RateLimitError: {
                  description: "Couldn't update account transactions",
                  summary: 'Rate Limit Error',
                  value: {
                    detail: 'Daily request limit set by the Institution has been exceeded.',
                    status_code: 429,
                    summary: "Couldn't update account transactions",
                    type: 'RateLimitError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Rate Limit Error',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                UnknownRequestError: {
                  description: "Couldn't update account transactions",
                  summary: 'Unknown Request Error',
                  value: {
                    detail: 'Request to Institution returned an error',
                    status_code: 500,
                    summary: "Couldn't update account transactions",
                    type: 'UnknownRequestError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Request Error',
        },
        '503': {
          content: {
            'application/json': {
              examples: {
                ConnectionError: {
                  description: "Couldn't update account transactions",
                  summary: 'Connection Error',
                  value: {
                    detail: "Couldn't connect to Institution",
                    status_code: 503,
                    summary: "Couldn't update account transactions",
                    type: 'ConnectionError',
                  },
                },
                ServiceError: {
                  description: "Couldn't update account transactions",
                  summary: 'Service Error',
                  value: {
                    detail: 'Institution service unavailable',
                    status_code: 503,
                    summary: "Couldn't update account transactions",
                    type: 'ServiceError',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Connection Error',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_from: Type.Optional(Type.String({ format: 'date' })),
          date_to: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/',
    describeRoute({
      description: 'Retrieve all end user agreements belonging to the company',
      operationId: 'retrieve all EUAs for an end user v2',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedEndUserAgreementListSchema)),
            },
          },
          description: 'Retrieve all end user agreements',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['agreements'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/agreements/enduser/',
    describeRoute({
      description: 'Create an end user agreement',
      operationId: 'create EUA v2',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndUserAgreementSchema)) },
          },
          description: 'Create enduser agreement',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                AccessScopeFieldErrors: {
                  description: "Errors related to 'access_scope' field.",
                  summary: 'Access scope field errors',
                  value: {
                    access_scope: [
                      {
                        detail:
                          "Choose one or several from ['balances', 'details', 'transactions']",
                        summary: "Unknown value '$SCOPE' in access_scope",
                      },
                      {
                        detail:
                          "For this institution the following scopes are required together: ['balances', 'details']",
                        summary: 'Institution access scope dependencies error',
                      },
                      {
                        detail:
                          "The following scopes are mandatory for this institution: ['transactions']",
                        summary: 'Institution access scope dependencies error',
                      },
                    ],
                    status_code: 400,
                  },
                },
                AccessValidForDaysFieldErrors: {
                  description: "Errors related to 'access_valid_for_days' field.",
                  summary: 'Access valid for days field errors',
                  value: {
                    access_valid_for_days: [
                      {
                        detail: 'access_valid_for_days must be > 0 and <= 90',
                        summary: 'Incorrect access_valid_for_days',
                      },
                    ],
                    status_code: 400,
                  },
                },
                AgreementFieldErrors: {
                  description: "Errors related to 'agreement' field.",
                  summary: 'Agreement field errors',
                  value: {
                    agreement: {
                      detail:
                        "Provided Institution ID: '$INSTITUTION_ID' for requisition does not match EUA institution ID '$EUA_INSTITUTION_ID'. Please provide correct institution ID: '$EUA_INSTITUTION_ID'",
                      summary: 'Incorrect Institution ID $INSTITUTION_ID',
                    },
                    status_code: 400,
                  },
                },
                InstitutionFieldErrors: {
                  description: "Errors related to 'institution' field.",
                  summary: 'Institution field errors',
                  value: {
                    institution_id: {
                      detail: 'Get Institution IDs from /institutions/?country={$COUNTRY_CODE}',
                      summary: 'Unknown Institution ID $INSTITUTION_ID',
                    },
                    status_code: 400,
                  },
                },
                MaxHistoricalDaysFieldErrors: {
                  description: "Errors related to 'max_historical_days' field.",
                  summary: 'Max historical days field errors',
                  value: {
                    max_historical_days: [
                      {
                        detail:
                          'max_historical_days must be > 0 and <= N26_NTSBDEB1 transaction_total_days (730)',
                        summary: 'Incorrect max_historical_days',
                      },
                    ],
                    status_code: 400,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Agreement field errors',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['agreements'],
    }),
    validator('json', toStandardSchemaV1(EndUserAgreementRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            access_scope: Type.Optional(
              Type.Array(
                Type.Array(
                  Type.Optional(Type.Any({ default: ['balances', 'details', 'transactions'] })),
                ),
                {
                  description:
                    "Array containing one or several values of ['balances', 'details', 'transactions']",
                },
              ),
            ),
            access_valid_for_days: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({
                        description: 'Number of days from acceptance that the access can be used.',
                        pattern: '^-?(?:0|[1-9]\\d*)$',
                        default: '90',
                      }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 90,
                  () => 'must be <= 90',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            institution_id: Type.String({ description: 'an Institution ID for this EUA' }),
            max_historical_days: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({
                        description: 'Maximum number of days of transaction data to retrieve.',
                        pattern: '^-?(?:0|[1-9]\\d*)$',
                        default: '90',
                      }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                  (value) => Number(value) <= 730,
                  () => 'must be <= 730',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { description: 'EndUserAgreement.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/agreements/enduser/:id/',
    describeRoute({
      description: 'Retrieve end user agreement by ID',
      operationId: 'retrieve EUA by id v2',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndUserAgreementSchema)) },
          },
          description: 'Retrieve end user agreement by ID',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['agreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/agreements/enduser/:id/',
    describeRoute({
      description: 'Delete an end user agreement',
      operationId: 'delete EUA by id v2',
      responses: {
        '400': {
          content: {
            'application/json': {
              examples: {
                CannotDeleteEUA: {
                  description: 'Cannot delete End User Agreement',
                  summary: 'Cannot delete EUA',
                  value: {
                    detail:
                      'Cannot delete accepted End User Agreement: $EUA_ID. Only non accepted agreements can be deleted',
                    status_code: 400,
                    summary: 'Cannot delete End User Agreement',
                  },
                },
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['agreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/agreements/enduser/:id/accept/',
    describeRoute({
      description: 'Accept an end-user agreement via the API',
      operationId: 'accept EUA',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EndUserAgreementSchema)) },
          },
          description: 'EUA',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
                InsufficientPermissions: {
                  description: "Company doesn't have permission to accept EUA",
                  summary: 'Insufficient permissions',
                  value: {
                    detail:
                      "Your company doesn't have permission to accept EUA. You'll have to use our default form for this action.",
                    status_code: 403,
                    summary: 'Insufficient permissions',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
        '405': {
          content: {
            'application/json': {
              examples: {
                EUAAccepted: {
                  description: 'End User Agreements cannot be accepted more than once',
                  summary: 'EUA accepted',
                  value: {
                    detail: 'End User Agreements cannot be accepted more than once',
                    status_code: 405,
                    summary: 'EUA cannot be accepted more than once',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'EUA accepted',
        },
      },
      tags: ['agreements'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
    validator('form', toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/',
    describeRoute({
      description: 'List all available institutions',
      operationId: 'retrieve all supported Institutions in a given country',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                SupportedInstitutions: {
                  description: 'some of supported Institutions',
                  summary: 'Supported Institutions',
                  value: [
                    {
                      bic: 'NTSBDEB1',
                      countries: [
                        'GB',
                        'NO',
                        'SE',
                        'FI',
                        'DK',
                        'EE',
                        'LV',
                        'LT',
                        'NL',
                        'CZ',
                        'ES',
                        'PL',
                        'BE',
                        'DE',
                        'AT',
                        'BG',
                        'HR',
                        'CY',
                        'FR',
                        'GR',
                        'HU',
                        'IS',
                        'IE',
                        'IT',
                        'LI',
                        'LU',
                        'MT',
                        'PT',
                        'RO',
                        'SK',
                        'SI',
                      ],
                      id: 'N26_NTSBDEB1',
                      logo: 'https://cdn.nordigen.com/ais/N26_SANDBOX_NTSBDEB1.png',
                      name: 'N26 Bank',
                      transaction_total_days: '90',
                    },
                    {
                      bic: 'FTSBDEFAXXX',
                      countries: ['DE'],
                      id: 'ABNAMRO_FTSBDEFAXXX',
                      logo: 'https://cdn.nordigen.com/ais/ABNAMRO_FTSBDEFAXXX.png',
                      name: 'ABN AMRO Bank Commercial',
                      transaction_total_days: '558',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(IntegrationSchema))),
            },
          },
          description: 'list of supported Institutions in the country',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                NotAValidChoice: {
                  description: 'Provided country is not valid',
                  summary: 'Not a valid choice',
                  value: {
                    country: ['GBA is not a valid choice.'],
                    status_code: 400,
                    summary: 'Invalid country choice.',
                  },
                },
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['institutions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          country: Type.Optional(Type.String()),
          payments_enabled: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/institutions/:id/',
    describeRoute({
      description: 'Get details about a specific Institution',
      operationId: 'retrieve institution',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                ABNAMROBank: {
                  description: 'ABN AMRO Bank',
                  summary: 'ABN AMRO Bank',
                  value: {
                    bic: 'FTSBDEFAXXX',
                    countries: ['DE'],
                    id: 'ABNAMRO_FTSBDEFAXXX',
                    logo: 'https://cdn.nordigen.com/ais/ABNAMRO_FTSBDEFAXXX.png',
                    name: 'ABN AMRO Bank Commercial',
                    transaction_total_days: '558',
                  },
                },
                N26Bank: {
                  description: 'N26 Bank',
                  summary: 'N26 Bank',
                  value: {
                    bic: 'NTSBDEB1',
                    countries: [
                      'GB',
                      'NO',
                      'SE',
                      'FI',
                      'DK',
                      'EE',
                      'LV',
                      'LT',
                      'NL',
                      'CZ',
                      'ES',
                      'PL',
                      'BE',
                      'DE',
                      'AT',
                      'BG',
                      'HR',
                      'CY',
                      'FR',
                      'GR',
                      'HU',
                      'IS',
                      'IE',
                      'IT',
                      'LI',
                      'LU',
                      'MT',
                      'PT',
                      'RO',
                      'SK',
                      'SI',
                    ],
                    id: 'N26_NTSBDEB1',
                    logo: 'https://cdn.nordigen.com/ais/N26_SANDBOX_NTSBDEB1.png',
                    name: 'N26 Bank',
                    transaction_total_days: '90',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(IntegrationSchema)),
            },
          },
          description: 'Retrieve institution by id',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['institutions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/',
    describeRoute({
      description: 'Retrieve all payments belonging to the company',
      operationId: 'list payments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedPaymentReadListSchema)),
            },
          },
          description: 'List payments',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/',
    describeRoute({
      description: 'Create payment',
      operationId: 'create payment',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentWriteSchema)) },
          },
          description: 'Create payment',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['payments'],
    }),
    validator('json', toStandardSchemaV1(PaymentWriteRequestSchema)),
    validator('form', toStandardSchemaV1(PaymentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/account/',
    describeRoute({
      description: 'Retrieve all payment creditor accounts',
      operationId: 'retrieve all payment creditor accounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CreditorAccountSchema))),
            },
          },
          description: 'Retrieve all payment creditor accounts',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['payments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/',
    describeRoute({
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedCreditorAccountListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          account: Type.Optional(Type.String()),
          address_country: Type.Optional(Type.String()),
          agent: Type.Optional(Type.String()),
          currency: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/payments/creditors/',
    describeRoute({
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditorAccountWriteSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator('json', toStandardSchemaV1(CreditorAccountWriteRequestSchema)),
    validator('form', toStandardSchemaV1(CreditorAccountWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/creditors/:id/',
    describeRoute({
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_retrieve',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CreditorAccountSchema)) },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/creditors/:id/',
    describeRoute({
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_destroy',
      responses: { '204': { description: 'No response body' } },
      tags: ['payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/fields/:institution_id/',
    describeRoute({
      description: 'List minimum required fields for institution',
      operationId: 'list minimum required fields for institution',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                MinimumRequiredFields: {
                  description: 'Fields to be used in API request for specific Institution',
                  summary: 'Minimum required fields',
                  value: {
                    'single-payment': {
                      SCT: {
                        creditor_account: '<creditor_account_id>',
                        custom_payment_id: '<custom_payment_id>',
                        description: '<payment_description>',
                        institution_id: '<institution_id>',
                        instructed_amount: { amount: 10, currency: 'EUR' },
                        payment_product: 'SCT',
                        redirect: '<https://example.com>',
                      },
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Minimum required fields',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['payments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ institution_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/payments/:id/',
    describeRoute({
      description: 'Retrieve payment',
      operationId: 'retrieve payment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentReadSchema)) },
          },
          description: 'Retrieve payment information',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/payments/:id/',
    describeRoute({
      description: 'Delete periodic payment',
      operationId: 'delete periodic payment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                PaymentDeleted: {
                  description: 'Periodic payment is deleted',
                  summary: 'Payment deleted',
                  value: {
                    detail: "Periodic payment '$PAYMENT_ID' deleted",
                    summary: 'Periodic payment deleted',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Payment deleted',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
        '409': {
          content: {
            'application/json': {
              examples: {
                PaymentDeleteError: {
                  description: 'Periodic payment cannot be deleted',
                  summary: 'Payment delete error',
                  value: {
                    detail:
                      "Periodic payment '$PAYMENT_ID' cannot be deleted at this moment. Please try again later.",
                    status_code: 409,
                    summary: 'Periodic payment cannot be deleted',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Payment delete error',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'Unique entry ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/',
    describeRoute({
      description: 'Retrieve all requisitions belonging to the company',
      operationId: 'retrieve all requisitions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequisitionV2ListSchema)),
            },
          },
          description: 'Retrieve all requisitions',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Unknown Fields',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['requisitions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/requisitions/',
    describeRoute({
      description: 'Create a new requisition',
      operationId: 'requisition created',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpectacularRequisitionV2Schema)),
            },
          },
          description: 'Requisition has been successfully created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                AccountSelectionFieldErrors: {
                  description: "Errors related to 'account_selection' field.",
                  summary: 'Account selection field errors',
                  value: {
                    account_selection: {
                      detail: 'Account selection not supported for $INSTITUTION_ID',
                      summary: 'Account selection not supported',
                    },
                    status_code: 400,
                  },
                },
                AgreementFieldErrors: {
                  description: "Errors related to 'agreement' field.",
                  summary: 'Agreement field errors',
                  value: {
                    agreement: [
                      {
                        detail: 'Get Institution IDs from /institutions/?country={$COUNTRY_CODE}',
                        summary: 'Unknown Institution ID $ASPSP_ID',
                      },
                      {
                        detail:
                          '$AGREEMENT_ID is not a valid EndUserAgreement UUID.  Please specify valid agreement from /api/agreements/enduser/?={$ENDUSER_ID} or create a new one',
                        summary: 'Invalid EndUserAgreement ID',
                      },
                    ],
                    status_code: 400,
                  },
                },
                FieldsRequired: {
                  description: 'Field is required',
                  summary: 'Fields required',
                  value: {
                    institution_id: ['This field is required.'],
                    redirect: ['This field is required.'],
                    status_code: 400,
                  },
                },
                InstitutionFieldErrors: {
                  description: "Errors related to 'institution' field.",
                  summary: 'Institution field errors',
                  value: {
                    institution_id: {
                      detail: 'Get Institution IDs from /institutions/?country={$COUNTRY_CODE}',
                      summary: 'Unknown Institution ID $INSTITUTION_ID',
                    },
                    status_code: 400,
                  },
                },
                RedirectFieldErrors: {
                  description: "Errors related to 'redirect' field.",
                  summary: 'Redirect field errors',
                  value: {
                    redirect: [
                      {
                        detail:
                          'Where an end user will be redirected after finishing authentication in ASPSP',
                        summary: 'Redirect URL is required',
                      },
                      {
                        detail: 'Redirect URI must have a valid URI structure',
                        summary: 'Invalid redirect URI',
                      },
                    ],
                    status_code: 400,
                  },
                },
                ReferenceFieldErrors: {
                  description: "Errors related to 'reference' field.",
                  summary: 'Reference field errors',
                  value: {
                    reference: {
                      detail: 'Client reference: $REFERENCE_ID already exists',
                      summary: 'Client reference must be unique',
                    },
                    status_code: 400,
                  },
                },
                SSNFieldErrors: {
                  description: "Errors related to 'ssn' field.",
                  summary: 'SSN field errors',
                  value: {
                    ssn: {
                      detail: 'SSN verification not supported for $INSTITUTION_ID',
                      summary: 'SSN verification not supported',
                    },
                    status_code: 400,
                  },
                },
                UnknownFields: {
                  description: 'Unknown Fields',
                  summary: 'Unknown Fields',
                  value: {
                    detail: 'Unknown fields {${FIELD}} in {${LOCATION}}',
                    status_code: 400,
                    summary: 'Unknown fields',
                  },
                },
                UserLanguageFieldErrors: {
                  description: "Errors related to 'user_language' field.",
                  summary: 'User language field errors',
                  value: {
                    status_code: 400,
                    user_language: {
                      detail: "'$LNG_CODE' is an invalid or unsupported language",
                      summary: 'Provided user_language is invalid or not supported',
                    },
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Fields required',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                AgreementNotFoundErrors: {
                  description: "Errors related to 'agreement' field.",
                  summary: 'Agreement not found errors',
                  value: {
                    agreement: {
                      detail: 'Please check whether you specified a valid ID',
                      summary: 'ID $AGREEMENT_ID not found',
                    },
                    status_code: 404,
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Agreement not found errors',
        },
      },
      tags: ['requisitions'],
    }),
    validator('json', toStandardSchemaV1(RequisitionV2RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            account_selection: Type.Optional(
              Codec(
                Type.String({
                  description: 'option to enable account selection view for the end user',
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            agreement: Type.Optional(
              Type.String({ format: 'uuid', description: 'EUA associated with this requisition' }),
            ),
            institution_id: Type.String({ description: 'an Institution ID for this Requisition' }),
            redirect: Type.Union([
              Type.String({
                format: 'uri',
                maxLength: 1024,
                description:
                  'redirect URL to your application after end-user authorization with ASPSP',
              }),
              Type.Null(),
            ]),
            redirect_immediate: Type.Optional(
              Codec(
                Type.String({
                  description: 'enable redirect back to the client after account list received',
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            reference: Type.Optional(
              Type.String({
                maxLength: 256,
                description: 'additional ID to identify the end user',
              }),
            ),
            ssn: Type.Optional(
              Type.String({
                maxLength: 64,
                description: 'optional SSN field to verify ownership of the account',
              }),
            ),
            user_language: Type.Optional(
              Type.String({ maxLength: 5, description: 'A two-letter country code (ISO 639-1)' }),
            ),
          },
          { description: 'RequisitionV2Serializer.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/requisitions/:id/',
    describeRoute({
      description: 'Retrieve a requisition by ID',
      operationId: 'requisition by id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequisitionV2Schema)) },
          },
          description: 'Get requisition by ID',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['requisitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/requisitions/:id/',
    describeRoute({
      description: 'Delete requisition and its end user agreement',
      operationId: 'delete requisition by id v2',
      responses: {
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidID: {
                  description: 'Invalid ID',
                  summary: 'Invalid ID',
                  value: {
                    detail: '272785d5-de45-4efb-aa1a-f8157ffa94 is not a valid UUID.',
                    status_code: 400,
                    summary: 'Invalid ID',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid ID',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                NotFoundError: {
                  description: 'Not found error',
                  summary: 'Not found error',
                  value: { detail: 'Not found.', status_code: 404, summary: 'Not found.' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Not found error',
        },
      },
      tags: ['requisitions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/new/',
    describeRoute({
      description: 'Obtain JWT pair',
      operationId: 'JWT Obtain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpectacularJWTObtainSchema)),
            },
          },
          description: 'Obtain JWT response.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                AuthenticationFailed: {
                  description: 'Incorrect secret key or id',
                  summary: 'Authentication failed',
                  value: {
                    detail: 'No active account found with the given credentials',
                    status_code: 401,
                    summary: 'Authentication failed',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Authentication failed',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['token'],
    }),
    validator('json', toStandardSchemaV1(JWTObtainPairRequestSchema)),
    validator('form', toStandardSchemaV1(JWTObtainPairRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/token/refresh/',
    describeRoute({
      description: 'Refresh access token',
      operationId: 'JWT Refresh',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpectacularJWTRefreshSchema)),
            },
          },
          description: 'Refresh access token.',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                InvalidToken: {
                  description: 'Token is invalid or expired',
                  summary: 'Invalid token',
                  value: {
                    detail: 'Token is invalid or expired',
                    status_code: 401,
                    summary: 'Invalid token',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'Invalid token',
        },
        '403': {
          content: {
            'application/json': {
              examples: {
                IPAccessDenied: {
                  description: 'IP address not whitelisted',
                  summary: 'IP Access denied',
                  value: {
                    detail: "Your IP $IP_ADDRESS isn't whitelisted to perform this action",
                    status_code: 403,
                    summary: 'IP address access denied',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Any(), {
                    description: 'Unspecified response body',
                  }),
                ),
              ),
            },
          },
          description: 'IP Access denied',
        },
      },
      tags: ['token'],
    }),
    validator('json', toStandardSchemaV1(JWTRefreshRequestSchema)),
    validator('form', toStandardSchemaV1(JWTRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
