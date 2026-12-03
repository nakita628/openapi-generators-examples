import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
          blid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          bdid: Schema.String.check(Schema.isUUID()),
          blid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cid: Schema.String, pid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          cid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/loyalty/config/programs/:pid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ memberContactIds: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pid: Schema.String.check(Schema.isUUID()), tid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributedRewardIds: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          rid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          gid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(Schema.isUUID()),
          tid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
