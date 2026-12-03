import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BalanceAccountSchema,
  BalanceAccountInfoSchema,
  BalanceAccountUpdateRequestSchema,
  BalanceSweepConfigurationsResponseSchema,
  CreateSweepConfigurationV2Schema,
  PaginatedPaymentInstrumentsResponseSchema,
  RestServiceErrorSchema,
  SweepConfigurationV2Schema,
  TransactionRulesResponseSchema,
  UpdateSweepConfigurationV2Schema,
  ApproveTransferLimitRequestSchema,
  BalanceAccountConfigurationSchema,
  BalanceAccountConfigurationRequestSchema,
  BalanceAccountConfigurationUpdateSchema,
  BalanceAccountConfigurationsSchema,
  CreateRecurringTopUpSchema,
  CreateTransferLimitRequestSchema,
  DefaultErrorResponseEntitySchema,
  LimitStatusSchema,
  PayoutScheduleExecutionsSchema,
  PayoutSweepExecutionsSchema,
  RecurringTopUpSchema,
  RecurringTopUpUpdateSchema,
  RecurringTopUpsResultSchema,
  ScopeSchema,
  TransferLimitSchema,
  TransferLimitListResponseSchema,
  TransferTypeSchema,
} from '../components'

export const balanceAccountsHandler = new Hono()
  .post(
    '/balanceAccounts',
    describeRoute({
      tags: ['Balance accounts'],
      summary: 'Create a balance account',
      description:
        'Creates a balance account that holds the funds of the associated account holder.',
      operationId: 'post-balanceAccounts',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountSchema)),
              examples: {
                createBalanceAccount: {
                  $ref: '#/components/examples/post-balanceAccounts-createBalanceAccount-200',
                },
                createBalanceAccountCAD: {
                  $ref: '#/components/examples/post-balanceAccounts-createBalanceAccountCAD-200',
                },
                createBalanceAccountGBP: {
                  $ref: '#/components/examples/post-balanceAccounts-createBalanceAccountGBP-200',
                },
                createBalanceAccountUSD: {
                  $ref: '#/components/examples/post-balanceAccounts-createBalanceAccountUSD-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(BalanceAccountInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Get all sweeps for a balance account',
      description:
        'Returns a list of the sweeps configured for a balance account.\n\nTo fetch multiple pages, use the query parameters. For example, to limit the page to 5 sweeps and to skip the first 10, use `/balanceAccounts/{balanceAccountId}/sweeps?limit=5&offset=10`.',
      operationId: 'get-balanceAccounts-balanceAccountId-sweeps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceSweepConfigurationsResponseSchema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-balanceAccounts-balanceAccountId-sweeps-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/sweeps',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Create a sweep',
      description:
        'Creates a sweep that results in moving funds from or to a balance account.\n\nA sweep pulls in or pushes out funds based on a defined schedule, amount, currency, and a source or a destination.',
      operationId: 'post-balanceAccounts-balanceAccountId-sweeps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SweepConfigurationV2Schema)),
              examples: {
                'createSweep-pull': {
                  $ref: '#/components/examples/post-balanceAccounts-balanceAccountId-sweeps-createSweep-pull-200',
                },
                'createSweep-push': {
                  $ref: '#/components/examples/post-balanceAccounts-balanceAccountId-sweeps-createSweep-push-200',
                },
                'createSweep-push-priorities': {
                  $ref: '#/components/examples/post-balanceAccounts-balanceAccountId-sweeps-createSweep-push-priorities-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateSweepConfigurationV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Get a sweep',
      description: 'Returns a sweep.',
      operationId: 'get-balanceAccounts-balanceAccountId-sweeps-sweepId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SweepConfigurationV2Schema)),
              examples: {
                success: {
                  $ref: '#/components/examples/get-balanceAccounts-balanceAccountId-sweeps-sweepId-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Delete a sweep',
      description: 'Deletes a sweep for a balance account.',
      operationId: 'delete-balanceAccounts-balanceAccountId-sweeps-sweepId',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'Update a sweep',
      description:
        'Updates a sweep. When updating a sweep resource, note that if a request parameter is not provided, the parameter is left unchanged.',
      operationId: 'patch-balanceAccounts-balanceAccountId-sweeps-sweepId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SweepConfigurationV2Schema)),
              examples: {
                'updateSweep-status': {
                  $ref: '#/components/examples/patch-balanceAccounts-balanceAccountId-sweeps-sweepId-updateSweep-status-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSweepConfigurationV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id',
    describeRoute({
      tags: ['Balance accounts'],
      summary: 'Get a balance account',
      description:
        'Returns a balance account and its balances for the default currency and other currencies with a non-zero balance.',
      operationId: 'get-balanceAccounts-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-balanceAccounts-id-success-200' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:id',
    describeRoute({
      tags: ['Balance accounts'],
      summary: 'Update a balance account',
      description: 'Updates a balance account.',
      operationId: 'patch-balanceAccounts-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountSchema)),
              examples: {
                updateBalanceAccount: {
                  $ref: '#/components/examples/patch-balanceAccounts-id-updateBalanceAccount-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(BalanceAccountUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/paymentInstruments',
    describeRoute({
      tags: ['Balance accounts'],
      summary: 'Get payment instruments linked to a balance account',
      description:
        'Returns a paginated list of the payment instruments associated with a balance account. \n\nTo fetch multiple pages, use the query parameters.For example, to limit the page to 3 payment instruments which are in active status and to skip the first 6, use `/balanceAccounts/{id}/paymentInstruments?limit=3&offset=6&status=active`.',
      operationId: 'get-balanceAccounts-id-paymentInstruments',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedPaymentInstrumentsResponseSchema),
              ),
              examples: {
                success: {
                  $ref: '#/components/examples/get-balanceAccounts-id-paymentInstruments-success-200',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transactionRules',
    describeRoute({
      tags: ['Balance accounts'],
      summary: 'Get all transaction rules for a balance account',
      description: 'Returns a list of transaction rules associated with a balance account.',
      operationId: 'get-balanceAccounts-id-transactionRules',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransactionRulesResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestServiceErrorSchema)),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Get all managed payout schedules on a balance account',
      description:
        'Returns a list of all managed payout schedules that are configured on a balance account. You can use query parameters to filter the elements that are returned in the list.',
      operationId: 'get-balanceAccounts-balanceAccountId-payoutSchedules',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountConfigurationsSchema)),
              examples: {
                'list-payout-schedules': {
                  summary: 'List of managed payout schedules',
                  description:
                    'The response returned when you get all managed payout schedules on a balance account.',
                  value: {
                    balanceAccountPayoutSchedules: [
                      {
                        id: 'PSAC00000000000000000000000001',
                        balancePlatformPayoutScheduleId: 'PSPC00000000000000000000000001',
                        balanceAccountId: 'BA000000000000000000001',
                        transferInstrumentId: 'SE00000000000000000000001',
                        currency: 'EUR',
                        reference: 'Monthly payout',
                        description: 'Scheduled payout to merchant bank account',
                        referenceForBeneficiary: 'PAYOUT-REF-001',
                        retainedAmount: 10000,
                        minPayoutAmount: 1000,
                        maxPayoutAmount: 100000000,
                        createdAt: '2024-01-15T10:30:00Z',
                        enabled: true,
                        frequency: 'monthly',
                        frequencyValue: 1,
                      },
                    ],
                    link: {
                      next: {
                        href: '/balanceAccounts/BA000000000000000000001/payoutSchedules?limit=10',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/payoutSchedules',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Apply a managed payout schedule to a balance account',
      description:
        'Apply a managed payout schedule to a balance account. This payout schedule is based on an existing payout schedule in your balance platform.',
      operationId: 'post-balanceAccounts-balanceAccountId-payoutSchedules',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema)),
              examples: {
                'create-payout-schedule': {
                  summary: 'Managed payout schedule applied',
                  description:
                    'The response returned when you apply a managed payout schedule to a balance account.',
                  value: {
                    id: 'PSAC00000000000000000000000001',
                    balancePlatformPayoutScheduleId: 'PSPC00000000000000000000000001',
                    balanceAccountId: 'BA000000000000000000001',
                    transferInstrumentId: 'SE00000000000000000000001',
                    currency: 'EUR',
                    reference: 'Monthly payout',
                    description: 'Scheduled payout to merchant bank account',
                    referenceForBeneficiary: 'PAYOUT-REF-001',
                    retainedAmount: 10000,
                    minPayoutAmount: 1000,
                    maxPayoutAmount: 100000000,
                    createdAt: '2024-01-15T10:30:00Z',
                    enabled: true,
                    frequency: 'monthly',
                    frequencyValue: 1,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BalanceAccountConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Get a specific managed payout schedule on a balance account',
      description: 'Returns the specified payout schedule.',
      operationId: 'get-balanceAccounts-balanceAccountId-payoutSchedules-id',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema)),
              examples: {
                'get-payout-schedule': {
                  summary: 'Managed payout schedule details',
                  description:
                    'The response returned when you get a specific managed payout schedule.',
                  value: {
                    id: 'PSAC00000000000000000000000001',
                    balancePlatformPayoutScheduleId: 'PSPC00000000000000000000000001',
                    balanceAccountId: 'BA000000000000000000001',
                    transferInstrumentId: 'SE00000000000000000000001',
                    currency: 'EUR',
                    reference: 'Monthly payout',
                    description: 'Scheduled payout to merchant bank account',
                    referenceForBeneficiary: 'PAYOUT-REF-001',
                    retainedAmount: 10000,
                    minPayoutAmount: 1000,
                    maxPayoutAmount: 100000000,
                    createdAt: '2024-01-15T10:30:00Z',
                    enabled: true,
                    frequency: 'monthly',
                    frequencyValue: 1,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Delete a managed payout schedule on a balance account',
      description: 'Delete a payout schedule applied to a balance account.',
      operationId: 'delete-balanceAccounts-balanceAccountId-payoutSchedules-id',
      responses: {
        '204': { description: 'OK - The request has succeeded.' },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'Update a managed payout schedule on a balance account',
      description:
        'Update a managed payout schedule applied to a balance account. If an optional parameter is not included in the request, it remains unchanged.',
      operationId: 'patch-balanceAccounts-balanceAccountId-payoutSchedules-id',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceAccountConfigurationSchema)),
              examples: {
                'update-payout-schedule': {
                  summary: 'Managed payout schedule updated',
                  description: 'The response returned when you update a managed payout schedule.',
                  value: {
                    id: 'PSAC00000000000000000000000001',
                    balancePlatformPayoutScheduleId: 'PSPC00000000000000000000000001',
                    balanceAccountId: 'BA000000000000000000001',
                    transferInstrumentId: 'SE00000000000000000000001',
                    currency: 'EUR',
                    reference: 'Monthly payout',
                    description: 'Updated payout description',
                    referenceForBeneficiary: 'PAYOUT-REF-001',
                    retainedAmount: 20000,
                    minPayoutAmount: 1000,
                    maxPayoutAmount: 100000000,
                    createdAt: '2024-01-15T10:30:00Z',
                    updatedAt: '2024-01-16T14:00:00Z',
                    enabled: false,
                    frequency: 'monthly',
                    frequencyValue: 1,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BalanceAccountConfigurationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/payoutSchedules/:id/executions',
    describeRoute({
      tags: ['Managed payout schedules'],
      summary: 'View executions of a managed payout schedule',
      description:
        'View information about the executions of a managed payout schedule on the specified balance account. An execution is an attempt to make a payout according to the payout schedule. ',
      operationId: 'get-balanceAccounts-balanceAccountId-payoutSchedules-id-executions',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutScheduleExecutionsSchema)),
              examples: {
                'list-payout-schedule-executions': {
                  summary: 'List of payout executions',
                  description: 'The response returned when you view payout schedule executions.',
                  value: {
                    payoutScheduleExecutions: [
                      {
                        id: 'PS0000000000001',
                        result: 'skipped',
                        triggeredAt: '2026-03-11T08:00:00Z',
                        resultDetails: {
                          reasonCode: 'noBalanceToPayOut',
                          reason: 'No balance to pay out',
                        },
                      },
                      {
                        id: 'PS0000000000002',
                        result: 'succeeded',
                        triggeredAt: '2026-03-12T08:00:00Z',
                        resultDetails: { transferId: 'A0A0A0A0A0A0A0A0' },
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10)),
          ),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    describeRoute({
      tags: ['Recurring top ups'],
      summary: 'Get recurring top ups for a specific balanceAccountId',
      description:
        'View all recurring top ups configured for a specific `balanceAccountId`.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).\n',
      operationId: 'get-balanceAccounts-balanceAccountId-recurringTopUps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecurringTopUpsResultSchema)),
              examples: {
                'get-recurring-topups-200': {
                  summary: 'Gets recurring top Ups config for a balanceAccountId',
                  description: 'Get Recurring top ups for a balanceAccountId',
                  value: {
                    recurringTopUps: [
                      {
                        id: 'TUPC0000000000000000000001',
                        counterparty: { transferInstrumentId: 'SE000000000000000000000001' },
                        description: 'My description',
                        topUpAmount: { fixed: { value: 1000, currency: 'EUR' } },
                        trigger: {
                          schedule: { type: 'weekdays' },
                          threshold: { value: 100, currency: 'EUR' },
                        },
                        status: 'active',
                      },
                    ],
                    link: {
                      next: {
                        href: '/balanceAccounts/balanceAccount1/recurringTopUps?limit=10&cursor=nextCursorToken',
                      },
                      previous: {
                        href: '/balanceAccounts/balanceAccount1/recurringTopUps?limit=10&cursor=previousCursorToken',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'unauthorized-error-response': {
                  summary: 'Unauthorized error response',
                  description: 'Error response for unauthorized API requests',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    errorCode: '00_401',
                    title: 'Unauthorized',
                    status: 401,
                    detail: 'Authentication failed',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'access-denied-error-response': {
                  summary: 'Access denied error response',
                  description: 'Error response when access to resource is denied',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    status: 403,
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - the recurring top up was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'not-found-error-response': {
                  summary: 'Not found error response',
                  description: 'Error response when balance account or top-up is not found',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    errorCode: '30_013',
                    title: 'Balance account not found',
                    status: 404,
                    detail: 'Could not find balance account with id SampleUSD.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'internal-server-error-response': {
                  summary: 'Internal server error response',
                  description: 'Error response when an unexpected server error occurs',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    errorCode: '00_500',
                    title: 'Internal Server Error',
                    status: 500,
                    detail: 'An unexpected error occurred while processing the request.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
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
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:balanceAccountId/recurringTopUps',
    describeRoute({
      tags: ['Recurring top ups'],
      summary: 'Create recurring top up',
      description:
        'Create a recurring top up configuration.\n\nFor more information, refer to [Create recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/create-recurring-top-ups).\n',
      operationId: 'post-balanceAccounts-balanceAccountId-recurringTopUps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecurringTopUpSchema)),
              examples: {
                'create-recurring-topup-200': {
                  summary: 'Successfully created recurring topup',
                  description:
                    'Successfully created a new persistent configuration for a recurrent top-up',
                  value: {
                    id: 'TUPC0000000000000000000001',
                    counterparty: { transferInstrumentId: 'SE000000000000000000000001' },
                    description: 'My description',
                    topUpAmount: { fixed: { value: 1000, currency: 'EUR' } },
                    trigger: {
                      schedule: { type: 'weekdays' },
                      threshold: { value: 100, currency: 'EUR' },
                    },
                    status: 'active',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'bad-request-error-response': {
                  summary: 'Bad request error response',
                  description: 'Error response when the request body cannot be parsed',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad Request',
                    status: 400,
                    detail: 'The request could not be processed due to malformed syntax.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'unauthorized-error-response': {
                  summary: 'Unauthorized error response',
                  description: 'Error response for unauthorized API requests',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    errorCode: '00_401',
                    title: 'Unauthorized',
                    status: 401,
                    detail: 'Authentication failed',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'access-denied-error-response': {
                  summary: 'Access denied error response',
                  description: 'Error response when access to resource is denied',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    status: 403,
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'currency-mismatch-error-response': {
                  summary: 'Currency mismatch error response',
                  description: 'Error response when currency mismatch occurs',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'Account top up currency mismatch',
                    requestId: 'req123456789',
                  },
                },
                'feature-disabled-error-response': {
                  summary: 'Feature disabled error response',
                  description: 'Error response when feature is disabled',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'BAP property DirectDebitTopUp is not active for balance account',
                    requestId: 'req123456789',
                  },
                },
                'inactive-account-holder-error-response': {
                  summary: 'Inactive account holder error response',
                  description: 'Error response when account holder is inactive',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'BalanceAccountHolder PeterPanInactive has invalid account status inactive.',
                    requestId: 'req123456789',
                  },
                },
                'invalid-transfer-instrument-error-response': {
                  summary: 'Invalid transfer instrument error response',
                  description: 'Error response when transfer instrument is invalid',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'Invalid Transfer instrument with id 00000000-0000-0000-0000-000000000000',
                    requestId: 'req123456789',
                  },
                },
                'missing-capability-error-response': {
                  summary: 'Missing capability error response',
                  description: 'Error response when required capability is missing',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'Missing Capabilities [receiveFromTransferInstrument] for BalanceAccountHolder.PeterPanWithoutTransferInstrument',
                    requestId: 'req123456789',
                  },
                },
                'validation-error-response': {
                  summary: 'Validation error response',
                  description: 'Error response for request validation failures',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'No routes could be found using the provided sweep.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceAccountId: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateRecurringTopUpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    describeRoute({
      tags: ['Recurring top ups'],
      summary: 'Delete a recurring top up',
      description:
        'Delete a recurring top up configuration by `topUpId`.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).\n',
      operationId: 'delete-balanceAccounts-balanceAccountId-recurringTopUps-topUpId',
      responses: {
        '204': {
          description:
            'No Content - the request has been successfully processed, but there is no additional content.',
          content: { 'application/json': {} },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'bad-request-error-response': {
                  summary: 'Bad request error response',
                  description: 'bad-request-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad Request',
                    status: 400,
                    detail: 'The request could not be processed due to malformed syntax.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'unauthorized-error-response': {
                  summary: 'Unauthorized error response',
                  description: 'unauthorized-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    errorCode: '00_401',
                    title: 'Unauthorized',
                    status: 401,
                    detail: 'Authentication failed',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'access-denied-error-response': {
                  summary: 'Access denied error response',
                  description: 'access-denied-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    status: 403,
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not Found - the recurring top up was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'not-found-error-response': {
                  summary: 'Not found error response',
                  description: 'not-found-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/not-found',
                    errorCode: '30_013',
                    title: 'Balance account not found',
                    status: 404,
                    detail: 'Could not find balance account with id SampleUSD.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'validation-error-response': {
                  summary: 'Validation error response',
                  description: 'validation-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'No routes could be found using the provided sweep.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'internal-server-error-response': {
                  summary: 'Internal server error response',
                  description: 'internal-server-error-response',
                  value: {
                    type: 'https://docs.adyen.com/errors/internal-server-error',
                    errorCode: '00_500',
                    title: 'Internal Server Error',
                    status: 500,
                    detail: 'An unexpected error occurred while processing the request.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/balanceAccounts/:balanceAccountId/recurringTopUps/:topUpId',
    describeRoute({
      tags: ['Recurring top ups'],
      summary: 'Update a RecurringTopUp',
      description:
        'Update the configuration of an existing recurring top up.\n\nFor more information, refer to [Manage recurring top-ups](https://docs.adyen.com/issuing/add-manage-funds/top-ups/manage-recurring-top-ups).',
      operationId: 'patch-balanceAccounts-balanceAccountId-recurringTopUps-topUpId',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RecurringTopUpSchema)),
              examples: {
                'update-recurring-topup-200': {
                  summary: 'Successfully updated recurring topup',
                  description: 'Successfully updated the configuration of a recurring Top up',
                  value: {
                    id: 'TUPC0000000000000000000001',
                    counterparty: { transferInstrumentId: 'SE000000000000000000000001' },
                    description: 'new description',
                    topUpAmount: { fixed: { value: 1000, currency: 'EUR' } },
                    trigger: {
                      schedule: { type: 'weekdays' },
                      threshold: { value: 100, currency: 'EUR' },
                    },
                    status: 'inactive',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'bad-request-error-response': {
                  summary: 'Bad request error response',
                  description: 'Error response when the request body cannot be parsed',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad Request',
                    status: 400,
                    detail: 'The request could not be processed due to malformed syntax.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'unauthorized-error-response': {
                  summary: 'Unauthorized error response',
                  description: 'Error response for unauthorized API requests',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    errorCode: '00_401',
                    title: 'Unauthorized',
                    status: 401,
                    detail: 'Authentication failed',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'access-denied-error-response': {
                  summary: 'Access denied error response',
                  description: 'Error response when access to resource is denied',
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    status: 403,
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'currency-mismatch-error-response': {
                  summary: 'Currency mismatch error response',
                  description: 'Error response when currency mismatch occurs',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'Account top up currency mismatch',
                    requestId: 'req123456789',
                  },
                },
                'feature-disabled-error-response': {
                  summary: 'Feature disabled error response',
                  description: 'Error response when feature is disabled',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'BAP property DirectDebitTopUp is not active for balance account',
                    requestId: 'req123456789',
                  },
                },
                'inactive-account-holder-error-response': {
                  summary: 'Inactive account holder error response',
                  description: 'Error response when account holder is inactive',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'BalanceAccountHolder PeterPanInactive has invalid account status inactive.',
                    requestId: 'req123456789',
                  },
                },
                'invalid-transfer-instrument-error-response': {
                  summary: 'Invalid transfer instrument error response',
                  description: 'Error response when transfer instrument is invalid',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'Invalid Transfer instrument with id 00000000-0000-0000-0000-000000000000',
                    requestId: 'req123456789',
                  },
                },
                'missing-capability-error-response': {
                  summary: 'Missing capability error response',
                  description: 'Error response when required capability is missing',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail:
                      'Missing Capabilities [receiveFromTransferInstrument] for BalanceAccountHolder.PeterPanWithoutTransferInstrument',
                    requestId: 'req123456789',
                  },
                },
                'validation-error-response': {
                  summary: 'Validation error response',
                  description: 'Error response for request validation failures',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    status: 422,
                    detail: 'No routes could be found using the provided sweep.',
                    requestId: 'req123456789',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, topUpId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RecurringTopUpUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:balanceAccountId/sweeps/:sweepId/executions',
    describeRoute({
      tags: ['Custom payout schedules (sweeps)'],
      summary: 'View executions of a custom payout schedule',
      description:
        'Returns a paginated list of executions of a custom payout schedule on a balance account. You can use query parameters to filter the executions that are returned in the list.',
      operationId: 'get-balanceAccounts-balanceAccountId-sweeps-sweepId-executions',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutSweepExecutionsSchema)),
              examples: {
                'list-sweep-executions': {
                  summary: 'Sweep executions retrieved',
                  description: 'Example response when retrieving executions of a sweep.',
                  value: {
                    sweepExecutions: [
                      {
                        id: 'SWPE12345678901234567890123456',
                        triggeredAt: '2026-02-16T08:00:00Z',
                        result: 'succeeded',
                        resultDetails: { transferId: '4VXLNP68FCFE5FQ1' },
                      },
                    ],
                    link: {
                      next: {
                        href: 'https://balanceplatform-api-test.adyen.com/bcl/v2/balanceAccounts/BA000000000000000000001/sweeps/SWPC000000000000000000001/executions?limit=10&cursor=eyJvZmZzZXQiOjEwfQ',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - the resource was not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceAccountId: Schema.String, sweepId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(10))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Filter and view the transfer limits',
      description:
        "Filter and view the transfer limits configured for a balance account using the balance account's unique `id` and the available query parameters.\n",
      operationId: 'get-balanceAccounts-id-transferLimits',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitListResponseSchema)),
              examples: {
                'Response code 200: list of transfer limits': {
                  summary: 'Response code 200: list of transfer limits',
                  description: 'Response code 200: list of transfer limits',
                  value: {
                    transferLimits: [
                      {
                        amount: { currency: 'EUR', value: 10000 },
                        endsAt: '2026-08-13T23:00:00+01:00',
                        id: 'TRLI00000000000000000000000001',
                        limitStatus: 'active',
                        reference: 'Your reference for the transfer limit',
                        scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                        scope: 'perTransaction',
                        startsAt: '2025-08-13T23:00:00+01:00',
                        transferType: 'instant',
                      },
                      {
                        amount: { currency: 'EUR', value: 20000 },
                        endsAt: '2026-08-13T23:00:00+01:00',
                        id: 'TRLI00000000000000000000000002',
                        limitStatus: 'active',
                        reference: 'Your reference for the transfer limit',
                        scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                        scope: 'perTransaction',
                        startsAt: '2025-08-13T23:00:00+01:00',
                        transferType: 'all',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
          status: Schema.optionalKey(LimitStatusSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Create a transfer limit',
      description:
        'Create a transfer limit for your balance account using the unique `id` of your balance account.\n',
      operationId: 'post-balanceAccounts-id-transferLimits',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitSchema)),
              examples: {
                'Create a transfer limit response': {
                  summary: 'Create a transfer limit response',
                  description: 'Create a transfer limit response',
                  value: {
                    amount: { currency: 'EUR', value: 10000 },
                    endsAt: '2026-08-13T23:00:00+01:00',
                    id: 'TRLI00000000000000000000000001',
                    limitStatus: 'pendingSCA',
                    reference: 'Your reference for the transfer limit',
                    scaInformation: { status: 'pending' },
                    scope: 'perTransaction',
                    startsAt: '2025-08-15T06:36:20+01:00',
                    transferType: 'all',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'Bad Request - The input is invalid, or no registered device for SCA was found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description:
            'Unauthorized - Authentication required via Strong Customer Authentication (SCA). The client must resolve the provided challenge.',
          headers: {
            'WWW-Authenticate': {
              description:
                'SCA challenge header containing the details necessary for completing authentication. The client should solve the challenge contained.',
              required: true,
              style: 'simple',
              explode: false,
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/balanceAccounts/:id/transferLimits/approve',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Approve pending transfer limits',
      description: 'Approve transfer limits that are pending SCA authentication.\n',
      operationId: 'post-balanceAccounts-id-transferLimits-approve',
      responses: {
        '204': { description: 'No Content - The request has succeeded.' },
        '401': {
          description:
            'Unauthorized - Authentication required via Strong Customer Authentication (SCA). The client must resolve the provided challenge.',
          headers: {
            'WWW-Authenticate': {
              description:
                'SCA challenge header containing the details necessary for completing authentication. The client should solve the challenge contained.',
              required: true,
              style: 'simple',
              explode: false,
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'www-authenticate': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ApproveTransferLimitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/current',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Get all current transfer limits',
      description:
        'Get all transfer limits that currently apply to a balance account using the unique `id` of the balance account.\n',
      operationId: 'get-balanceAccounts-id-transferLimits-current',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitListResponseSchema)),
              examples: {
                'Response code 200: list of current transfer limits': {
                  summary: 'Response code 200: list of current transfer limits',
                  description: 'Response code 200: list of current transfer limits',
                  value: {
                    transferLimits: [
                      {
                        amount: { currency: 'EUR', value: 10000 },
                        endsAt: '2026-08-13T23:00:00+01:00',
                        id: 'TRLI00000000000000000000000001',
                        limitStatus: 'active',
                        reference: 'Your reference for the transfer limit',
                        scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                        scope: 'perDay',
                        startsAt: '2025-08-13T23:00:00+01:00',
                        transferType: 'instant',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Get the details of a transfer limit',
      description: 'Get the details of a transfer limit using its unique `transferLimitId`.\n',
      operationId: 'get-balanceAccounts-id-transferLimits-transferLimitId',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferLimitSchema)),
              examples: {
                'Response code 200: transfer limit details': {
                  summary: 'Response code 200: transfer limit details',
                  description: 'Response code 200: transfer limit details',
                  value: {
                    amount: { currency: 'EUR', value: 10000 },
                    endsAt: '2026-08-13T23:00:00+01:00',
                    id: 'TRLI00000000000000000000000001',
                    limitStatus: 'active',
                    reference: 'Your reference for the transfer limit',
                    scaInformation: { exemption: 'initialLimit', status: 'notPerformed' },
                    scope: 'perTransaction',
                    startsAt: '2025-08-13T23:00:00+01:00',
                    transferType: 'all',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/balanceAccounts/:id/transferLimits/:transferLimitId',
    describeRoute({
      tags: ['Transfer limits - balance account level'],
      summary: 'Delete a scheduled or pending transfer limit',
      description:
        'Delete a scheduled or pending transfer limit using its unique `transferLimitId`. You cannot delete an active limit.\n',
      operationId: 'delete-balanceAccounts-id-transferLimits-transferLimitId',
      responses: {
        '204': { description: 'No Content - The request has succeeded.' },
        '404': {
          description: 'Not found - One of the transfer limits could not be found.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Content - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
