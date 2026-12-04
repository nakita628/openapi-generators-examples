import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountV2Schema,
  AddressCountryEnumSchema,
  CreditorAccountSchema,
  CreditorAccountWriteSchema,
  CreditorAccountWriteRequestSchema,
  EndUserAgreementSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  ExecutionRuleEnumSchema,
  FrequencyEnumSchema,
  InstructedAmountRequestSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentProductEnumSchema,
  PaymentReadSchema,
  PaymentWriteSchema,
  PaymentWriteRequestSchema,
  RequisitionV2Schema,
  RequisitionV2RequestSchema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
  TypeEnumSchema,
} from '../components'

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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['premium'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountV2Schema)) },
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(PaginatedEndUserAgreementListSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndUserAgreementSchema)),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('json', Schema.toStandardSchemaV1(EndUserAgreementRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_scope: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Unknown.pipe(
                        Schema.withDecodingDefaultType(
                          Effect.succeed(['balances', 'details', 'transactions']),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ).annotate({
            description:
              "Array containing one or several values of ['balances', 'details', 'transactions']",
          }),
          access_valid_for_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(90))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
            .annotate({
              description: 'Number of days from acceptance that the access can be used.',
            }),
          institution_id: Schema.String.annotate({ description: 'an Institution ID for this EUA' }),
          max_historical_days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(730),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(90)))
            .annotate({ description: 'Maximum number of days of transaction data to retrieve.' }),
        }).annotate({ description: 'EndUserAgreement.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndUserAgreementSchema)),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EndUserAgreementSchema)),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(EnduserAcceptanceDetailsRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(IntegrationSchema))),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          payments_enabled: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(IntegrationSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPaymentReadListSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentWriteSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('json', Schema.toStandardSchemaV1(PaymentWriteRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditor_account: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Registered creditor account',
          }),
          custom_payment_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 35, {
                expected: 'a string of at most 35 characters',
              }),
            ).annotate({ description: 'Payment Custom Payment ID' }),
          ),
          debtor_account: Schema.Struct({
            account: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ).annotate({ description: 'Debtor account type identifier' }),
            ),
            address_country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2, {
                  expected: 'a string of at most 2 characters',
                }),
              ).annotate({ description: 'Debtor account address country' }),
            ),
            address_street: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ).annotate({ description: 'Debtor account address street' }),
            ),
            currency: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 3, {
                  expected: 'a string of at most 3 characters',
                }),
              ).annotate({ description: 'Debtor account currency' }),
            ),
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 70, {
                expected: 'a string of at most 70 characters',
              }),
            ).annotate({ description: 'Debtor account name' }),
            post_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ).annotate({ description: 'Debtor account post code' }),
            ),
            type: TypeEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('IBAN')),
            ).annotate({ description: 'Debtor account type' }),
            type_number: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ).annotate({ description: 'Debtor account type identifier' }),
            ),
          })
            .annotate({ description: 'Debtor account write serializer.' })
            .annotate({ description: 'Debtor account', writeOnly: true }),
          description: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('GOCARDLESS')),
          ).annotate({ description: 'Payment description' }),
          institution_id: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('SWEDBANK_SANDBOX_SANDLV22')),
          ).annotate({ description: 'Institution ID for Payment', writeOnly: true }),
          instructed_amount: InstructedAmountRequestSchema.annotate({
            description: 'Instructed amount',
          }),
          payment_product: PaymentProductEnumSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ISCT')),
          ).annotate({ description: 'Payment product' }),
          periodic_payment: Schema.Struct({
            day_of_execution: Schema.optionalKey(Schema.String),
            end_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            execution_rule: ExecutionRuleEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('following')),
            ).annotate({ description: 'Behavior when periodic payment dates fall on holiday.' }),
            frequency: FrequencyEnumSchema.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('Monthly')),
            ),
            start_date: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          }).annotate({ description: 'Periodic Payment Serializer.' }),
          redirect: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({ description: 'Redirect URL to your application after payment is done' }),
          requested_execution_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'Payment Execution date (for periodic payments)' }),
          ),
        }).annotate({ description: 'PaymentWriteSerializer.' }),
      ),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CreditorAccountSchema))),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
              schema: resolver(Schema.toStandardSchemaV1(PaginatedCreditorAccountListSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          agent: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          type: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(CreditorAccountWriteSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreditorAccountWriteRequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Creditor account type identifier' }),
          address_country: Schema.optionalKey(AddressCountryEnumSchema),
          address_street: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Creditor account address street' }),
          ),
          agent: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Creditor account BICFI Identifier' }),
          ),
          agent_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({ description: 'Creditor account agent name' }),
          ),
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 3, {
              expected: 'a string of at most 3 characters',
            }),
          ).annotate({ description: 'Creditor account currency' }),
          institution_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'an Institution ID for this CreditorAccount' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 70, {
              expected: 'a string of at most 70 characters',
            }),
          ).annotate({ description: 'Creditor account name' }),
          post_code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Creditor account address post code' }),
          ),
          type: TypeEnumSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('IBAN')),
          ).annotate({ description: 'Creditor account type' }),
        }).annotate({ description: 'Creditor account write serializer.' }),
      ),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreditorAccountSchema)),
            },
          },
          description: '',
        },
      },
      tags: ['payments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentReadSchema)) },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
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
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRequisitionV2ListSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
              schema: resolver(Schema.toStandardSchemaV1(SpectacularRequisitionV2Schema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('json', Schema.toStandardSchemaV1(RequisitionV2RequestSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_selection: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ description: 'option to enable account selection view for the end user' }),
          agreement: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'EUA associated with this requisition',
            }),
          ),
          institution_id: Schema.String.annotate({
            description: 'an Institution ID for this Requisition',
          }),
          redirect: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ).annotate({
            description: 'redirect URL to your application after end-user authorization with ASPSP',
          }),
          redirect_immediate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'enable redirect back to the client after account list received',
            }),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'additional ID to identify the end user' }),
          ),
          ssn: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'optional SSN field to verify ownership of the account' }),
          ),
          user_language: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 5, {
                expected: 'a string of at most 5 characters',
              }),
            ).annotate({ description: 'A two-letter country code (ISO 639-1)' }),
          ),
        }).annotate({ description: 'RequisitionV2Serializer.' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RequisitionV2Schema)),
            },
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(SpectacularJWTObtainSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('json', Schema.toStandardSchemaV1(JWTObtainPairRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(JWTObtainPairRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SpectacularJWTRefreshSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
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
    validator('json', Schema.toStandardSchemaV1(JWTRefreshRequestSchema)),
    validator('form', Schema.toStandardSchemaV1(JWTRefreshRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
