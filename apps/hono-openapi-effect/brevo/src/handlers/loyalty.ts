import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorModelSchema,
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  TransactionSchema,
  LoyaltyProgramSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  ValueResponseSchema,
  TierGroupSchema,
  TierSchema,
} from '../components'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    describeRoute({
      description: 'Returns Active Balances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Total number of active balances.' }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier of the loyalty program.',
                      }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the contact.' }),
                    ),
                    balanceDefinitionId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier of the balance definition.',
                      }),
                    ),
                    activeBalances: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Unique identifier of the balance entry.',
                            }),
                          ),
                          amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'Current balance amount.' }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'Timestamp when the balance was created.' }),
                          ),
                          expiresAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp when the balance expires (if applicable).',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of active balances.' }),
                    ),
                  }).annotate({
                    description:
                      'Active balance response for a specific contact and balance definition.',
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of active balances',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Active Balances API',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sortField: Schema.optionalKey(Schema.Literal('createdAt')),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          contactId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          balanceDefinitionId: Schema.String.check(Schema.isUUID()),
          includeInternal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Returns balance definition page',
      operationId: 'getBalanceDefinitionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(
                      Schema.Array(BalanceDefinitionSchema).annotate({
                        description: 'list of balance definitions',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of balance definition page',
        },
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition list',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sortField: Schema.Literals(['name', 'created_at', 'updated_at']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updated_at')),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    describeRoute({
      description: 'Creates balance definition and returns information',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceDefinitionSchema)),
            },
          },
          description: 'Successful creation of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAvailabilityDurationModifier: Schema.optionalKey(
            Schema.Literals(['noModification', 'startOfPeriod', 'endOfPeriod']).annotate({
              description: 'Defines when the balance expires within the selected duration.',
            }),
          ),
          balanceAvailabilityDurationUnit: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'year']).annotate({
              description: 'Unit of time for balance validity.',
            }),
          ),
          balanceAvailabilityDurationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of time units before the balance expires.',
            }),
          ),
          balanceExpirationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Fixed expiration date (`dd/mm` format) as an alternative to duration-based expiry.',
            }),
          ),
          balanceOptionAmountOvertakingStrategy: Schema.optionalKey(
            Schema.Literals(['strict', 'partial']).annotate({
              description: 'Defines whether partial credit is allowed when reaching max balance.',
            }),
          ),
          balanceOptionCreditRounding: Schema.optionalKey(
            Schema.Literals(['lower', 'upper', 'natural']).annotate({
              description: 'Defines rounding strategy for credit transactions.',
            }),
          ),
          balanceOptionDebitRounding: Schema.optionalKey(
            Schema.Literals(['lower', 'upper', 'natural']).annotate({
              description: 'Defines rounding strategy for debit transactions.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Short description of the balance definition.' }),
          ),
          imageRef: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of an optional image reference.' }),
          ),
          maxAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum allowable balance amount.' }),
          ),
          maxCreditAmountLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum credit allowed per operation.' }),
          ),
          maxDebitAmountLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum debit allowed per operation.' }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({
              isInternal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the balance definition is internal.',
                }),
              ),
            }).annotate({
              description: 'Additional metadata for the balance definition.',
              jsonSchemaExamples: [{ isInternal: true }],
            }),
          ),
          minAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Minimum allowable balance amount.' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Name of the balance definition.' }),
          unit: Schema.Literals([
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          ]).annotate({ description: 'Unit of balance measurement.' }),
        }).annotate({
          description:
            'Payload for creating a new balance definition, specifying expiration rules, rounding strategies, and constraints.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Returns balance definition',
      operationId: 'getBalanceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceDefinitionSchema)),
            },
          },
          description: 'Successful retrieval of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Updates Balance definition',
      operationId: 'updateBalanceDefinition',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BalanceDefinitionSchema)),
            },
          },
          description: 'Successful update of balance definition',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "balance definition doesn't exist",
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceAvailabilityDurationModifier: Schema.optionalKey(
            Schema.Literals(['noModification', 'startOfPeriod', 'endOfPeriod']).annotate({
              description: 'Defines when the balance expires within the selected duration.',
            }),
          ),
          balanceAvailabilityDurationUnit: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'year']).annotate({
              description: 'Unit of time for balance validity.',
            }),
          ),
          balanceAvailabilityDurationValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of time units before the balance expires.',
            }),
          ),
          balanceExpirationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Expiration date (`dd/mm` format) or empty if not applicable.',
            }),
          ),
          balanceOptionAmountOvertakingStrategy: Schema.optionalKey(
            Schema.Literals(['strict', 'partial']).annotate({
              description: 'Defines whether partial credit is allowed when reaching max balance.',
            }),
          ),
          balanceOptionCreditRounding: Schema.optionalKey(
            Schema.Literals(['lower', 'upper', 'natural']).annotate({
              description: 'Rounding strategy for credit transactions.',
            }),
          ),
          balanceOptionDebitRounding: Schema.optionalKey(
            Schema.Literals(['lower', 'upper', 'natural']).annotate({
              description: 'Rounding strategy for debit transactions.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ description: 'Short description of the balance definition.' }),
          ),
          imageRef: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of an optional image reference.' }),
          ),
          maxAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum allowable balance amount.' }),
          ),
          maxCreditAmountLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum credit allowed per operation.' }),
          ),
          maxDebitAmountLimit: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Maximum debit allowed per operation.' }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({
              isInternal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the balance definition is internal.',
                }),
              ),
            }).annotate({
              description: 'Optional metadata for the balance definition.',
              jsonSchemaExamples: [{ isInternal: true }],
            }),
          ),
          minAmount: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Minimum allowable balance amount.' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Name of the balance definition.' }),
          unit: Schema.Literals([
            'POINTS',
            'EUR',
            'USD',
            'MXN',
            'GBP',
            'INR',
            'CAD',
            'SGD',
            'RON',
            'JPY',
            'MYR',
            'CLP',
            'PEN',
            'MAD',
            'AUD',
            'CHF',
            'BRL',
          ]).annotate({ description: 'Unit of balance measurement.' }),
        }).annotate({
          description:
            'Payload for updating an existing balance definition, including expiry rules, rounding strategies, and constraints.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    describeRoute({
      description: 'Delete Balance definition',
      operationId: 'deleteBalanceDefinition',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance definition',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    describeRoute({
      description: 'Creates balance limit and sends the created UUID along with the data',
      operationId: 'createBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful creation of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency Error',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance limits',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          constraintType: Schema.Literals(['transaction', 'amount']).annotate({
            description: 'Defines whether the limit applies to transaction count or amount.',
          }),
          durationUnit: Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description: 'Unit of time for which the limit is applicable.',
          }),
          durationValue: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of time units for the balance limit.',
          }),
          slidingSchedule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the limit resets on a rolling schedule.',
            }),
          ),
          transactionType: Schema.Literals(['credit', 'debit']).annotate({
            description: 'Specifies whether the limit applies to credit or debit transactions.',
          }),
          value: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum allowed value for the specified constraint type.',
          }),
        }).annotate({
          description: 'Payload for setting transaction or amount-based limits on a balance.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Fetches balance limits and send the created UUID along with the data',
      operationId: 'getBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful retrieval of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'balance limit not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance limits',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
          blid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Updates balance limit',
      operationId: 'updateBalanceLimit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(BalanceLimitSchema)) },
          },
          description: 'Successful update of balance limit',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Updates balance limit',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
          blid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          constraintType: Schema.Literals(['transaction', 'amount']).annotate({
            description: 'Defines whether the limit applies to transaction count or amount.',
          }),
          durationUnit: Schema.Literals(['day', 'week', 'month', 'year']).annotate({
            description: 'Unit of time for which the limit is applicable.',
          }),
          durationValue: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of time units for the balance limit.',
          }),
          slidingSchedule: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Determines if the limit resets on a rolling schedule.',
            }),
          ),
          transactionType: Schema.Literals(['credit', 'debit']).annotate({
            description: 'Specifies whether the limit applies to credit or debit transactions.',
          }),
          value: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum allowed value for the specified constraint type.',
          }),
        }).annotate({
          description:
            'Payload for updating an existing balance limit, specifying constraints on transactions or amounts.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    describeRoute({
      description: 'Delete balance limit',
      operationId: 'deleteBalanceLimit',
      responses: {
        '204': { description: 'Successful deletion of balance definition' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete balance limit',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
          blid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    describeRoute({
      description:
        'Returns contact balances for a given balance definition across all subscriptions.',
      operationId: 'getContactBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balanceDefinitionId: Schema.optionalKey(Schema.String),
                    balances: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          contactId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          loyaltySubscriptionId: Schema.optionalKey(Schema.String),
                          updatedAt: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.Number),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    loyaltyProgramId: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription data not found for some contacts',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get balance list',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInternal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          sortField: Schema.optionalKey(Schema.Literals(['updatedAt', 'value'])),
          balanceDefinitionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    describeRoute({
      description: 'Returns created order',
      operationId: 'createBalanceOrder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    amount: Schema.Number.annotate({
                      description: 'Order amount (must not be zero).',
                    }),
                    balanceDefinitionId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Optional unique identifier (UUID) of the associated balance definition.',
                      }),
                    ),
                    contactId: Schema.Number.check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                    ).annotate({
                      description:
                        'Unique identifier of the contact placing the order (must be ≥ 1).',
                    }),
                    createdAt: Schema.String.annotate({
                      description: 'RFC3339 timestamp indicating when the order was created.',
                    }),
                    dueAt: Schema.String.annotate({
                      description:
                        'RFC3339 timestamp specifying when the order is due in the future.',
                    }),
                    expiresAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Optional RFC3339 timestamp defining order expiration in the future.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier for the balance order.',
                      }),
                    ),
                    loyaltyProgramId: Schema.String.annotate({
                      description:
                        'Unique identifier of the loyalty program associated with the order.',
                    }),
                    meta: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description: 'Optional metadata associated with the order.',
                      }),
                    ),
                    processedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Optional RFC3339 timestamp indicating when the order was processed.',
                      }),
                    ),
                    transactionid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Optional reference to the associated transaction ID.',
                      }),
                    ),
                    updatedAt: Schema.String.annotate({
                      description: 'RFC3339 timestamp indicating the last update to the order.',
                    }),
                  }).annotate({
                    description:
                      'Represents an order linked to a balance definition, including amount, due date, and transaction details.',
                  }),
                ),
              ),
            },
          },
          description: 'Successful creation of order',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create balance order',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number.annotate({ description: 'Order amount (must be non-zero).' }),
          balanceDefinitionId: Schema.String.annotate({
            description: 'Unique identifier (UUID) of the associated balance definition.',
          }),
          contactId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate(
            { description: 'Unique identifier of the contact placing the order (must be ≥ 1).' },
          ),
          dueAt: Schema.String.annotate({
            description: 'RFC3339 timestamp specifying when the order is due.',
          }),
          expiresAt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional RFC3339 timestamp defining order expiration.',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional metadata associated with the order.',
            }),
          ),
          source: Schema.Literals(['engine', 'user']).annotate({
            description: 'Specifies the origin of the order.',
          }),
        }).annotate({
          description: 'Payload for creating an order linked to a balance definition.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Returns subscription balances',
      operationId: 'getSubscriptionBalances',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier of the loyalty program.',
                      }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the contact.' }),
                    ),
                    balance: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          balanceDefinitionId: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Balance definition ID.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'Aggregate balance value for this definition.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Aggregate balance per balance definition.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of contact balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get subscription balances',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cid: Schema.String, pid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeInternal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    describeRoute({
      description: 'Creates a balance for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the balance.',
                      }),
                    ),
                    amount: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({ description: 'The current amount available in the balance.' }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Loyalty program ID.',
                      }),
                    ),
                    organizationId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Organization ID.' }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Contact ID.' }),
                    ),
                    balanceDefinitionId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Balance definition ID.',
                      }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp of when the balance was created.' }),
                    ),
                    expiresAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Expiration timestamp of the balance.' }),
                    ),
                    consumedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Timestamp of when the balance was last consumed.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful creation of balance',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'No content',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create subscription balances',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          cid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceDefinitionId: Schema.String.annotate({
            description:
              'Unique identifier (UUID) of the balance definition associated with the new balance.',
          }),
        }).annotate({
          description:
            'Payload for creating a new balance linked to a specific balance definition.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    describeRoute({
      description: 'Returns transaction history',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balanceDefinitionId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier of the associated balance definition.',
                      }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Unique identifier of the contact related to the transactions.',
                      }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of transactions in the history.',
                      }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier of the associated loyalty program.',
                      }),
                    ),
                    transactionHistory: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amount: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({ description: 'The transaction amount.' }),
                          ),
                          transactionType: Schema.optionalKey(
                            Schema.Literals(['credit', 'debit']).annotate({
                              description: 'The type of the transaction.',
                            }),
                          ),
                          balanceExpirationDate: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Expiration date of the balance associated with this transaction.',
                            }),
                          ),
                          cancelledAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Timestamp when the transaction was canceled, if applicable.',
                            }),
                          ),
                          completedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Timestamp when the transaction was successfully completed.',
                            }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the transaction was initiated.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the transaction.',
                            }),
                          ),
                          meta: Schema.optionalKey(
                            Schema.Unknown.annotate({
                              description: 'Optional metadata associated with the transaction.',
                            }),
                          ),
                          rejectReason: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Reason for rejection, if the transaction was declined.',
                            }),
                          ),
                          rejectedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the transaction was rejected.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Current status of the transaction (e.g., pending, completed, rejected).',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Represents a record of a past transaction, including status and key timestamps.',
                        }),
                      ).annotate({
                        description: 'List of past transactions associated with the balance.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Response containing transaction history details for a specific balance and contact.',
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of transaction history',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'subscription not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Transaction History API',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          sortField: Schema.Literal('createdAt').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('createdAt')),
          ),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          contactId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          balanceDefinitionId: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'completed', 'rejected', 'cancelled', 'expired']),
          ),
          transactionType: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
          loyaltySubscriptionId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    describeRoute({
      description: 'Creates new transaction and returns information',
      operationId: 'beginTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction created successfully',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create new transaction',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.Number.annotate({
            description:
              'Transaction amount. A positive value creates a credit transaction and a negative value creates a debit transaction (unless transactionType is explicitly provided).',
          }),
          transactionType: Schema.optionalKey(
            Schema.Literals(['credit', 'debit']).annotate({
              description:
                'Explicit transaction type. If not provided, the type is inferred from the sign of the amount (positive = credit, negative = debit).',
            }),
          ),
          balanceDefinitionId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier (UUID) of the associated balance definition.',
          }),
          contactId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'Unique identifier of the contact involved in the transaction. Required unless `LoyaltySubscriptionId` is provided.',
              }),
          ),
          LoyaltySubscriptionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique identifier for the loyalty subscription. Required unless `contactId` is provided.',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Optional metadata associated with the transaction.',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10)).annotate({
              description:
                'Time-to-live for the transaction in seconds. Must be at least 10 seconds if provided.',
            }),
          ),
          eventTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Timestamp specifying when the transaction event occurred (ISO 8601 / RFC 3339 format).',
            }),
          ),
          autoComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the transaction should be automatically completed.',
            }),
          ),
          balanceExpiryInMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Expiry time for the balance in minutes. Must be greater than 0 if provided. Only applicable when autoComplete is true.',
            }),
          ),
        }).annotate({
          description:
            'Payload for creating a transaction, specifying balance details and optional expiration.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    describeRoute({
      description: 'Cancels transaction',
      operationId: 'cancelTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction information',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Cancel transaction',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    describeRoute({
      description: 'Completes transaction',
      operationId: 'completeTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction information',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'transaction not found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete transaction',
      tags: ['Balance'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Returns list of loyalty programs',
      operationId: 'getLPList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(
                      Schema.Array(LoyaltyProgramSchema).annotate({
                        description: 'Loyalty Program list',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Loyalty Program page',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid `sort_field` parameter value.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program list',
      tags: ['Program'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              .check(Schema.isInt()),
          ),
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
              .check(Schema.isInt()),
          ),
          sort_field: Schema.optionalKey(Schema.Literals(['name', 'created_at', 'updated_at'])),
          sort: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs',
    describeRoute({
      description: 'Creates loyalty program',
      operationId: 'createNewLP',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoyaltyProgramSchema)),
            },
          },
          description: 'Successfully created loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create loyalty program',
      tags: ['Program'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Optional description of the loyalty program (max 256 chars).',
            }),
          ),
          documentId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional unique document ID.' }),
          ),
          meta: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Optional metadata related to the loyalty program.',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Required name of the loyalty program (max 128 chars).' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Returns loyalty program',
      operationId: 'getLoyaltyProgramInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoyaltyProgramSchema)),
            },
          },
          description: 'Successfully retrieved loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get loyalty program Info',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Updates loyalty program',
      operationId: 'updateLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoyaltyProgramSchema)),
            },
          },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Update loyalty program',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Loyalty Program description' }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Loyalty Program meta data' }),
          ),
          name: Schema.String.annotate({ description: 'Loyalty Program name' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Deletes Loyalty Program',
      operationId: 'deleteLoyaltyProgram',
      responses: {
        '204': { description: 'Successfully deleted loyalty program.' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete Loyalty Program',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    describeRoute({
      description: 'Partially updates loyalty program',
      operationId: 'partiallyUpdateLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LoyaltyProgramSchema)),
            },
          },
          description: 'Successfully updated loyalty program.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program name already exists.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Partially update loyalty program',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Loyalty Program description' }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Loyalty Program meta data' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Loyalty Program name' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    describeRoute({
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      operationId: 'getParameterSubscriptionInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balance: Schema.optionalKey(
                      Schema.Struct({
                        balances: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              balanceDefinitionId: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Unique identifier for the balance definition).',
                                }),
                              ),
                              balanceDefinitionName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of the balance definition.',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Number.annotate({
                                  description: 'The amount of the balance.',
                                }),
                              ),
                            }),
                          ).annotate({
                            description: 'List of balance details associated with the contact.',
                          }),
                        ),
                        contactId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Unique identifier of the contact.',
                          }),
                        ),
                        loyaltyProgramId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique identifier of the loyalty program.',
                          }),
                        ),
                      }).annotate({ description: 'Balance details for the subscription.' }),
                    ),
                    loyaltyProgramName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the loyalty program.' }),
                    ),
                    members: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the member was created.',
                            }),
                          ),
                          memberContactId: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Unique identifier of the member.',
                            }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the member was last updated.',
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'List of members associated with the subscription.',
                      }),
                    ),
                    membership: Schema.optionalKey(
                      Schema.Struct({
                        createdAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Timestamp when the subscription was created.',
                          }),
                        ),
                        loyaltySubscriptionId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Unique identifier of the loyalty subscription.',
                          }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Timestamp when the subscription was last updated.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Membership details of the subscription. Returned when the subscription could be resolved from the provided `contactId` or `loyaltySubscriptionId`.',
                      }),
                    ),
                    reward: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Reward code assigned to the contact.',
                            }),
                          ),
                          contactId: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Unique identifier of the contact.',
                            }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the reward was created.',
                            }),
                          ),
                          expirationDate: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Expiration date of the reward.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the reward.',
                            }),
                          ),
                          loyaltyProgramId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the loyalty program.',
                            }),
                          ),
                          meta: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown).annotate({
                              description: 'Additional metadata related to the reward.',
                            }),
                          ),
                          publicDescription: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Customer-facing description of the reward, as configured on the reward definition.',
                            }),
                          ),
                          rewardId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the reward definition.',
                            }),
                          ),
                          rewardName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Customer-facing name of the reward. Falls back to the internal reward name when no public name is set.',
                            }),
                          ),
                          unit: Schema.optionalKey(
                            Schema.Literals([
                              'PERCENT',
                              'EUR',
                              'USD',
                              'MXN',
                              'GBP',
                              'INR',
                              'CAD',
                              'SGD',
                              'RON',
                              'JPY',
                              'MYR',
                              'CLP',
                              'PEN',
                              'MAD',
                              'AUD',
                              'CHF',
                              'BRL',
                            ]).annotate({
                              description:
                                "Unit the reward's value is expressed in — one of the currency codes listed below, or PERCENT. Omitted when the reward has no unit (e.g. free-product rewards).",
                            }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp when the reward was last updated.',
                            }),
                          ),
                          validFrom: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Date from which the voucher becomes valid.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                "The value recorded when this reward was attributed to the contact — a snapshot, not necessarily the reward's current configured value. Omitted when not set.",
                            }),
                          ),
                        }),
                      ).annotate({
                        description: 'List of rewards associated with the subscription.',
                      }),
                    ),
                    tier: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          contactId: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Unique identifier of the contact.',
                            }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the tier was assigned.',
                            }),
                          ),
                          groupId: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique identifier of the group associated with the tier.',
                            }),
                          ),
                          groupName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name of the group associated with the tier.',
                            }),
                          ),
                          loyaltyProgramId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the loyalty program.',
                            }),
                          ),
                          meta: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown).annotate({
                              description: 'Additional metadata related to the tier.',
                            }),
                          ),
                          tierId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the tier.',
                            }),
                          ),
                          tierName: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the tier.' }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the tier was last updated',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of tier assignments for the subscription.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully retrieved subscription info.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Either `contactId` or `loyaltySubscriptionId` is invalid.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Get Subscription Data',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.optionalKey(Schema.String),
          params: Schema.optionalKey(Schema.String),
          loyaltySubscriptionId: Schema.optionalKey(Schema.String),
          includeInternal: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    describeRoute({
      description: 'Delete subscription for a contact',
      operationId: 'deleteContactSubscription',
      responses: {
        '204': { description: 'Successfully deleted subscription.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid loyalty program or contact ID.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Subscription not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot delete subscription.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          cid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    describeRoute({
      description: 'Publishes loyalty program',
      operationId: 'publishLoyaltyProgram',
      responses: {
        '200': { description: 'Successfully published loyalty program.' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty program not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Publish loyalty program',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Add member to a subscription',
      operationId: 'subscribeMemberToASubscription',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    organizationId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the organization.' }),
                    ),
                    ownerContactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the subscription owner.' }),
                    ),
                    memberContactIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.Union([
                          Schema.BigInt,
                          Schema.Number.check(Schema.isInt()),
                          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                        ])
                          .pipe(
                            Schema.decodeTo(
                              Schema.BigInt,
                              SchemaTransformation.transform({
                                decode: (input) => BigInt(input),
                                encode: (output) => output,
                              }),
                            ),
                          )
                          .check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                      ).annotate({ description: 'List of unique member contact IDs.' }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Timestamp when the subscription member was created.',
                      }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Timestamp when the subscription member was last updated.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully added subscription member.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot validate loyalty program and organization ID.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Owner contact cannot be added as a member.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription member',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Required if LoyaltySubscriptionId is not provided, must be greater than 0',
            }),
          ),
          loyaltySubscriptionId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Required if ContactId is not provided, max length 64' }),
          ),
          memberContactIds: Schema.Array(Schema.Number.check(Schema.isInt()))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Required, each item must be greater than or equal to 1' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    describeRoute({
      description: 'Deletes member from a subscription',
      operationId: 'deleteContactMembers',
      responses: {
        '204': { description: 'Successfully deleted subscription member.' },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Missing `memberContactIds` parameter.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Contact subscription not found.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Delete subscription member',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ memberContactIds: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    describeRoute({
      description: 'Subscribes to a loyalty program',
      operationId: 'subscribeToLoyaltyProgram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    organizationId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the organization.' }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier of the loyalty program.',
                      }),
                    ),
                    versionId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Version number of the subscription.',
                      }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Unique identifier of the contact.' }),
                    ),
                    loyaltySubscriptionId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique identifier of the subscription.',
                      }),
                    ),
                    meta: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.Unknown).annotate({
                        description: 'Metadata associated with the subscription.',
                      }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp when the subscription was created.' }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'Timestamp when the subscription was last updated.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully created subscription.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Loyalty subscription ID is already assigned to a contact.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Invalid contact ID.',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred.',
        },
      },
      summary: 'Create subscription',
      tags: ['Program'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({ description: 'Required contact ID; must be greater than 0.' }),
          loyaltySubscriptionId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'Optional subscription ID (max length 64).' }),
          ),
          creationDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Optional creation date in ISO 8601 format (YYYY-MM-DDThh:mm:ss.ffffff+HH:MM). Must be in the past.',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Optional metadata associated with the subscription.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    describeRoute({
      description: 'Get code count',
      operationId: 'getCodeCount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Number of codes' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Code count successfully fetched',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get code count',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          cpid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Returns a reward page',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          createdAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp for when this reward was created',
                            }),
                          ),
                          endDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp for when this reward attribution ended',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Unique identifier for the reward',
                            }),
                          ),
                          loyaltyProgramId: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Loyalty Program to which current reward is associated',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the reward' }),
                          ),
                          publicImage: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Public image of the reward' }),
                          ),
                          startDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp for when this reward attribution started',
                            }),
                          ),
                          state: Schema.optionalKey(
                            Schema.String.annotate({ description: 'State of the reward' }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp for when this reward attribution was updated',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Items for the current reward' }),
                    ),
                    totalCount: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Count of the associated parameter in current reward',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get Reward Page API',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          state: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    describeRoute({
      description: 'Creates a new reward in the loyalty program.',
      operationId: 'createReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the reward',
                      }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Loyalty program to which the reward belongs',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the reward' }),
                    ),
                    publicDescription: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public description of the reward' }),
                    ),
                    publicImage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public image URL of the reward' }),
                    ),
                    publicName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public name of the reward' }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp when the reward was created' }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp when the reward was last updated' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward successfully created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a reward',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Internal name of the reward' }),
          publicDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'Public facing description of the reward' }),
          ),
          publicImage: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the public image for the reward',
            }),
          ),
          publicName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Public facing name of the reward' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    describeRoute({
      description: 'Create a voucher and attribute it to a specific membership.',
      operationId: 'createVoucher',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Generated code' }),
                    ),
                    consumedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp for when this reward was consumed',
                      }),
                    ),
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Id of the contact that attributed the reward' }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp for when this reward was created' }),
                    ),
                    expirationDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Expiration date of the reward' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier',
                      }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Loyalty Program Id to which attributed reward belongs',
                      }),
                    ),
                    meta: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.Unknown).annotate({
                        description: 'Additional data to define the reward',
                      }),
                    ),
                    rewardId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier for the reward' }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp for when this reward was updated' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Value of the selected reward config',
                      }),
                    ),
                    validFrom: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Date from which the voucher becomes valid' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Voucher successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a voucher',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Code generated to attribute reward to a contact' }),
          ),
          contactId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({ description: 'Contact to attribute the reward' }),
          ),
          expirationDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reward expiration date' }),
          ),
          loyaltySubscriptionId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'One of contactId or loyaltySubscriptionId is required',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Offer meta information (key/value object)',
            }),
          ),
          rewardId: Schema.String.check(Schema.isUUID()).annotate({ description: 'Reward id' }),
          value: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0.01),
              Schema.isLessThanOrEqualTo(99999999.99),
            ).annotate({ description: 'Value of the selected reward config' }),
          ),
          validFrom: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Date from which the voucher becomes valid. Accepts RFC 3339 or DD/MM/YYYY HH:MM AM/PM format. Converted to UTC using the organization's timezone.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    describeRoute({
      description: 'Creates a request to redeem a voucher.',
      operationId: 'redeemVoucher',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RedeemSchema)) },
          },
          description: 'Redeem request successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Precondition Failed',
        },
        '417': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Expectation Failed',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create redeem voucher request',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributedRewardId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the attributed reward',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Redemption code for the reward' }),
          ),
          contactId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({ description: 'Unique identifier for the contact' }),
          ),
          loyaltySubscriptionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier for the loyalty subscription' }),
          ),
          meta: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Additional metadata associated with the redeem request',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.optionalKey(
                Schema.Number.annotate({ description: 'Total amount of the order' }),
              ),
              billing: Schema.optionalKey(
                Schema.Struct({
                  address: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Address of the user' }),
                  ),
                  city: Schema.optionalKey(
                    Schema.String.annotate({ description: 'City of the user' }),
                  ),
                  countryCode: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Country code of the user' }),
                  ),
                  paymentMethod: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Payment method opted by the user' }),
                  ),
                  phone: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ description: 'Phone number of the user' }),
                  ),
                  postCode: Schema.optionalKey(
                    Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ description: "Postal Code of user's location" }),
                  ),
                  region: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Region where user resides' }),
                  ),
                }).annotate({ description: 'Billing information for the order' }),
              ),
              contact_id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({ description: 'Unique identifier for the contact' }),
              ),
              coupons: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'List of coupon codes applied to the order',
                }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Timestamp when the order was created' }),
              ),
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email address associated with the order' }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'Unique identifier for the order' }),
              ),
              identifiers: Schema.optionalKey(
                Schema.Struct({
                  ext_id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'External identifier for the order' }),
                  ),
                  loyalty_subscription_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Identifier for the loyalty subscription',
                    }),
                  ),
                }).annotate({ description: 'Additional identifiers for the order' }),
              ),
              products: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    category: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'List of categories the product belongs to',
                      }),
                    ),
                    price: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Price of the product' }),
                    ),
                    productId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique identifier for the product' }),
                    ),
                    quantity: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Quantity of the product' }),
                    ),
                    variantId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Identifier for the product variant' }),
                    ),
                  }),
                ).annotate({ description: 'List of products in the order' }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'Current status of the order' }),
              ),
              storeId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Identifier for the store where the order was placed',
                }),
              ),
              updatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Timestamp when the order was last updated' }),
              ),
            }).annotate({ description: 'Order details for the redemption' }),
          ),
          rewardId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the reward',
            }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Time to live in seconds for the redemption request',
            }),
          ),
          autoComplete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the redemption should be automatically completed',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    describeRoute({
      description: 'Completes voucher redeem request.',
      operationId: 'completeRedeemTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RedeemSchema)) },
          },
          description: 'Voucher Redeem completed',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '412': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Precondition Failed',
        },
        '417': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Expectation Failed',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Complete redeem voucher request',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pid: Schema.String.check(Schema.isUUID()), tid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    describeRoute({
      description: 'Revoke attributed vouchers.',
      operationId: 'revokeVouchers',
      responses: {
        '204': { description: 'Successful revocation of voucher' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Revoke vouchers',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributedRewardIds: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    describeRoute({
      description: 'Validates a reward.',
      operationId: 'validateReward',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    authorize: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Boolean value to authorize a reward or not',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Reward successfully validated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Validate a reward',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributedRewardId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the attributed reward',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({ description: 'Validation code for the reward' }),
          ),
          contactId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({ description: 'Unique identifier for the contact' }),
          ),
          loyaltySubscriptionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier for the loyalty subscription' }),
          ),
          pointOfSellId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier for the point of sale' }),
          ),
          rewardId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier for the reward',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    describeRoute({
      description: 'Returns reward information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributionPerConsumer: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Maximum number of times a consumer can be attributed this reward',
                      }),
                    ),
                    balanceDefinitionId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the balance definition',
                      }),
                    ),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Unique code for the reward' }),
                    ),
                    codeCount: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Total number of codes generated' }),
                    ),
                    codeGeneratorId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the code generator',
                      }),
                    ),
                    codePoolId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the code pool',
                      }),
                    ),
                    config: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Configuration settings for the reward',
                      }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Timestamp when the reward was created' }),
                    ),
                    disabledAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Disabled date of the reward' }),
                    ),
                    endDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'End date of the reward validity' }),
                    ),
                    expirationDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Expiration date of the reward' }),
                    ),
                    expirationModifier: Schema.Literals([
                      'startOfPeriod',
                      'endOfPeriod',
                      'noModification',
                    ])
                      .pipe(Schema.withDecodingDefault(Effect.succeed('noModification')))
                      .annotate({
                        description:
                          'Select startOfPeriod to configure rewards expiry on start of day/week/month/year. Select endOfPeriod to configure reward expiry on end of day/week/month/year, else select noModification',
                      }),
                    expirationUnit: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Unit of time for the rewards's availability (e.g., day/week/month/year).",
                      }),
                    ),
                    expirationValue: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of days/weeks/month/year for reward expiry',
                      }),
                    ),
                    generator: Schema.optionalKey(
                      Schema.Struct({
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Timestamp when the reward was created',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Public facing description of the reward',
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.check(Schema.isUUID()).annotate({
                            description: 'Unique identifier for the reward',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the reward' }),
                        ),
                        pattern: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Generated pattern' }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Timestamp when the reward was created' }),
                        ),
                      }).annotate({ description: 'object' }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the reward',
                      }),
                    ),
                    limits: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          createdAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                          durationUnit: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "Unit of time for the reward limit's availability (e.g., day/week/month/year).",
                            }),
                          ),
                          durationValue: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of days/weeks/month/year for reward limit',
                            }),
                          ),
                          limitValue: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value of the limit',
                            }),
                          ),
                          rewardLimitId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier for the reward limit',
                            }),
                          ),
                          slidingSchedule: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Select true to calculate all redeems/attributions from the previous value of selected durationUnit to the current time',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Type of reward' }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Attribution / Redeem Limits for the reward' }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          'Id of the loyalty program to which the current reward belongs to',
                      }),
                    ),
                    meta: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.Unknown).annotate({
                        description: 'Additional data for reward definition',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the reward' }),
                    ),
                    products: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the product was created',
                            }),
                          ),
                          imageRef: Schema.optionalKey(
                            Schema.String.annotate({ description: 'URL of the product image' }),
                          ),
                          productId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier for the product',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ description: 'string' }),
                          ),
                        }),
                      ).annotate({ description: 'Selected products for reward definition' }),
                    ),
                    publicDescription: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public description for the reward' }),
                    ),
                    publicImage: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public Image for the reward' }),
                    ),
                    publicName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Public name for the reward' }),
                    ),
                    redeemPerConsumer: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines the redeem limit for the consumer',
                      }),
                    ),
                    redeemRules: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Rules defined to redeem a reward',
                      }),
                    ),
                    rewardConfigs: Schema.optionalKey(
                      Schema.Struct({
                        attribution: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Attribution config of the reward',
                          }),
                        ),
                        code: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Code config of the reward' }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Value config of the reward' }),
                        ),
                      }).annotate({ description: 'object' }),
                    ),
                    rule: Schema.optionalKey(
                      Schema.Struct({
                        condition: Schema.optionalKey(
                          RuleConditionResponseSchema.annotate({
                            description: 'Selected rule condition',
                          }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Timestamp when the rule was created',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Description of the rule' }),
                        ),
                        event: Schema.optionalKey(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the event' }),
                            ),
                            source: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Source of the event' }),
                            ),
                          }).annotate({ description: 'Selected event in the rule' }),
                        ),
                        isInternal: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: "Metric to identify if it's an internal rule or not",
                          }),
                        ),
                        loyaltyProgramId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Loyalty Program id to which current rule is associated',
                          }),
                        ),
                        loyaltyVersionId: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Loyalty Version id to which current rule is associated',
                          }),
                        ),
                        meta: Schema.optionalKey(
                          Schema.Unknown.annotate({
                            description: 'Additional data to define the rule',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Rule name' }),
                        ),
                        results: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              action: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Action for the defined rule',
                                }),
                              ),
                              parameters: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    name: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Name of the rule' }),
                                    ),
                                    value: Schema.optionalKey(
                                      ValueResponseSchema.annotate({
                                        description:
                                          'Selected value of the parameter to define the rule',
                                      }),
                                    ),
                                  }),
                                ).annotate({ description: 'Parameters to define the reward' }),
                              ),
                              service: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Selected service to define the reward',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'Results of the rule definition' }),
                        ),
                        ruleId: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Unique identifier for the rule' }),
                        ),
                        ruleType: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Type of the rule' }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Timestamp when the rule was updated',
                          }),
                        ),
                      }).annotate({ description: 'Rule to define the reward' }),
                    ),
                    startDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Start date of attribution of the reward' }),
                    ),
                    subtractBalanceDefinitionId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Id of the selected balance while redeeming / attributing a reward',
                      }),
                    ),
                    subtractBalanceStrategy: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Strategy of the Balance while redeeming / attributing a reward',
                      }),
                    ),
                    subtractBalanceValue: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Amount of balance to be selected while redeeming / attributing a reward',
                      }),
                    ),
                    subtractTotalBalance: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Value to indicate to subtract full balance or not',
                      }),
                    ),
                    totalAttribution: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines the limit to which a consumer can attribute a reward',
                      }),
                    ),
                    totalRedeem: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines the limit to which a consumer can redeem a reward',
                      }),
                    ),
                    triggerId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Id of the Rule to be updated for that reward',
                      }),
                    ),
                    unit: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Selected unit of the balance' }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp for when this reward was last updated.',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Value of metric in selected config for reward definition',
                      }),
                    ),
                    valueType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Type of config selected for reward definition',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful retrieval of reward data',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get reward information',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          rid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    describeRoute({
      description: 'Get voucher for a contact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contactId: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({ description: 'Contact id associated with the current reward' }),
                    ),
                    contactRewards: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Generated code' }),
                          ),
                          consumedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the reward limit was consumed',
                            }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the reward limit was created',
                            }),
                          ),
                          expirationDate: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Reward expiration date' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier for the contact',
                            }),
                          ),
                          meta: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.Unknown).annotate({
                              description: 'Additional data for the reward',
                            }),
                          ),
                          rewardId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier for the reward',
                            }),
                          ),
                          unit: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unit of the balance selected in the reward definition',
                            }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Timestamp when the reward limit was updated',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Value of the selected reward config',
                            }),
                          ),
                          validFrom: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Date from which the voucher becomes valid',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of all the rewards for current contact' }),
                    ),
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Count of the rewards associated with the current contact',
                      }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Loyalty Program Id for the contact' }),
                    ),
                    loyaltySubscriptionId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Loyalty Subscription Id for the contact',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Voucher list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get voucher for a contact',
      tags: ['Reward'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          sortField: Schema.Literals(['updatedAt', 'createdAt']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('updatedAt')),
          ),
          contactId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          metadata_key_value: Schema.optionalKey(Schema.String),
          rewardId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    describeRoute({
      description: 'Manually assigns a tier to a specific membership.',
      operationId: 'addSubscriptionToTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contactId: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Contact to which the tier is assigned',
                      }),
                    ),
                    createdAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    groupId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Group Id to which the tier is associated',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Unique identifier for the assigned tier',
                      }),
                    ),
                    loyaltyProgramId: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Associated loyalty program Id',
                      }),
                    ),
                    meta: Schema.optionalKey(
                      Schema.Record(Schema.String, Schema.Unknown).annotate({
                        description: 'object',
                      }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Tier successfully assigned to membership',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '424': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Failed Dependency',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Assign a tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          cid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description: 'Returns the list of tier groups defined within the loyalty program.',
      operationId: 'getListOfTierGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.optionalKey(Schema.Array(TierGroupSchema)) }),
                ),
              ),
            },
          },
          description: 'Tier group list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tier groups',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    describeRoute({
      description:
        'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group successfully created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request is malformed',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
      },
      summary: 'Create a tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          downgradeStrategy: Schema.Literals([
            'real_time',
            'membership_anniversary',
            'tier_anniversary',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
            .annotate({
              description:
                'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
            }),
          name: Schema.String.annotate({ description: 'Name of the tier group' }),
          meta: Schema.optionalKey(
            Schema.Struct({
              isInternal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the tier group is internal.',
                }),
              ),
            }).annotate({
              description: 'Additional metadata for the tier group.',
              jsonSchemaExamples: [{ isInternal: true }],
            }),
          ),
          tierOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Order of the tiers in the group in ascending order',
            }),
          ),
          upgradeStrategy: Schema.Literals([
            'real_time',
            'membership_anniversary',
            'tier_anniversary',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
            .annotate({
              description:
                'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
            }),
          upgradeSchedule: Schema.optionalKey(
            Schema.Struct({
              durationValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Duration value for the schedule.',
                }),
              ),
              durationUnit: Schema.optionalKey(
                Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                  description: 'Duration unit for the schedule.',
                }),
              ),
              durationModifier: Schema.optionalKey(
                Schema.Literals(['start_of_period', 'end_of_period']).annotate({
                  description: 'Modifier for the duration.',
                }),
              ),
              scheduledDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Scheduled date in DD/MM format.' }),
              ),
            }).annotate({
              description:
                'Schedule configuration for tier upgrades. Required when upgradeStrategy is set to a schedule-based strategy.',
            }),
          ),
          downgradeSchedule: Schema.optionalKey(
            Schema.Struct({
              durationValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Duration value for the schedule.',
                }),
              ),
              durationUnit: Schema.optionalKey(
                Schema.Literals(['day', 'week', 'month', 'year']).annotate({
                  description: 'Duration unit for the schedule.',
                }),
              ),
              durationModifier: Schema.optionalKey(
                Schema.Literals(['start_of_period', 'end_of_period']).annotate({
                  description: 'Modifier for the duration.',
                }),
              ),
              scheduledDate: Schema.optionalKey(
                Schema.String.annotate({ description: 'Scheduled date in DD/MM format.' }),
              ),
            }).annotate({
              description:
                'Schedule configuration for tier downgrades. Required when downgradeStrategy is set to a schedule-based strategy.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description: 'Returns tier group information.',
      operationId: 'getTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group information successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Get tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TierGroupSchema)) },
          },
          description: 'Tier group successfully updated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request authentication failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          downgradeStrategy: Schema.Literals([
            'real_time',
            'membership_anniversary',
            'tier_anniversary',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
            .annotate({
              description:
                'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
            }),
          name: Schema.String.annotate({ description: 'Name of the tier group' }),
          meta: Schema.optionalKey(
            Schema.Struct({
              isInternal: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicates whether the tier group is internal.',
                }),
              ),
            }).annotate({
              description: 'Additional metadata for the tier group.',
              jsonSchemaExamples: [{ isInternal: true }],
            }),
          ),
          tierOrder: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Order of the tiers in the group in ascending order',
            jsonSchemaExamples: [[]],
          }),
          upgradeStrategy: Schema.Literals([
            'real_time',
            'membership_anniversary',
            'tier_anniversary',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('real_time')))
            .annotate({
              description:
                'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    describeRoute({
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTierGroup',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Tier group successfully deleted',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Conflict',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier group',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    describeRoute({
      description:
        'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierForTierGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TierSchema)) },
          },
          description: 'Tier successfully created',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Create a tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessConditions: Schema.Array(
            Schema.Struct({
              balanceDefinitionId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Balance definition identifier for accessing the tier',
                }),
              ),
              minimumValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum value required to access the tier',
                }),
              ),
            }),
          ),
          imageRef: Schema.optionalKey(
            Schema.String.annotate({ description: 'Image of the tier' }),
          ),
          name: Schema.String.annotate({ description: 'Name of the tier to be created' }),
          tierRewards: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                rewardId: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({
                    description: 'Reward unique identifier',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    describeRoute({
      description: 'Returns the list of tiers defined within the loyalty program.',
      operationId: 'getLoyaltyProgramTier',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.optionalKey(Schema.Array(TierSchema)) }),
                ),
              ),
            },
          },
          description: 'Tier list successfully retrieved',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'List tiers',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['active', 'draft']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('draft')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TierSchema)) },
          },
          description: 'Tier successfully updated',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Update tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessConditions: Schema.Array(
            Schema.Struct({
              balanceDefinitionId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Balance definition identifier for accessing the tier',
                }),
              ),
              minimumValue: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum value required to access the tier',
                }),
              ),
            }),
          ),
          imageRef: Schema.optionalKey(
            Schema.String.annotate({ description: 'Image of the tier' }),
          ),
          name: Schema.String.annotate({ description: 'Name of the tier to be created' }),
          tierRewards: Schema.Array(
            Schema.Struct({
              rewardId: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Reward unique identifier',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    describeRoute({
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTier',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Tier successfully deleted',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Request Authentication Failed',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Cannot Authenticate Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Validation errors',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Internal error occurred',
        },
      },
      summary: 'Delete tier',
      tags: ['Tier'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
