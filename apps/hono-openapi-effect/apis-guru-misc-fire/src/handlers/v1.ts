import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    describeRoute({
      description:
        'Returns all your fire.com Accounts. Ordered by Alias ascending. Can be paginated.',
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accounts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          balance: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                                jsonSchemaExamples: [23950],
                              }),
                          ),
                          cbic: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'the BIC of the account (provided if currency is EUR).',
                              jsonSchemaExamples: ['CPAYIE2D'],
                            }),
                          ),
                          ccan: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'the Account Number of the account.',
                              jsonSchemaExamples: ['11111111'],
                            }),
                          ),
                          ciban: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'the IBAN of the account (provided if currency is EUR).',
                              jsonSchemaExamples: ['IE54CPAY99119911111111'],
                            }),
                          ),
                          cnsc: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'the Sort Code of the account.',
                              jsonSchemaExamples: ['232221'],
                            }),
                          ),
                          colour: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Internal Use',
                              jsonSchemaExamples: ['ORANGE'],
                              jsonSchemaDeprecated: true,
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          defaultAccount: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                              jsonSchemaExamples: [true],
                            }),
                          ),
                          directDebitsAllowed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether or not direct debits can be set up on this account.',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          fopOnly: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          ican: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'identifier for the fire.com account (assigned by fire.com)',
                                jsonSchemaExamples: [42],
                              }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'the name the user gives to the account to help them identify it.',
                              jsonSchemaExamples: ['Main Account'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['LIVE', 'BREXIT_MIGRATED']).annotate({
                              description:
                                'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'An array of account objects.',
        },
        '401': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'List all fire.com Accounts',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    describeRoute({
      description:
        'Creates a new fire.com account.\n\n**Please note there is a charge associated with creating a new account.**\n',
      operationId: 'addAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balance: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                          jsonSchemaExamples: [23950],
                        }),
                    ),
                    cbic: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the BIC of the account (provided if currency is EUR).',
                        jsonSchemaExamples: ['CPAYIE2D'],
                      }),
                    ),
                    ccan: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the Account Number of the account.',
                        jsonSchemaExamples: ['11111111'],
                      }),
                    ),
                    ciban: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the IBAN of the account (provided if currency is EUR).',
                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                      }),
                    ),
                    cnsc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the Sort Code of the account.',
                        jsonSchemaExamples: ['232221'],
                      }),
                    ),
                    colour: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Internal Use',
                        jsonSchemaExamples: ['ORANGE'],
                        jsonSchemaDeprecated: true,
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['EUR', 'GBP']).annotate({
                            description:
                              'The three letter code for the currency - either `EUR` or `GBP`.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the currency',
                            jsonSchemaExamples: ['Euro'],
                          }),
                        ),
                      }).annotate({ description: 'The currency.' }),
                    ),
                    defaultAccount: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    directDebitsAllowed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not direct debits can be set up on this account.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    fopOnly: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    ican: Schema.optionalKey(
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
                        .annotate({
                          description: 'identifier for the fire.com account (assigned by fire.com)',
                          jsonSchemaExamples: [42],
                        }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'the name the user gives to the account to help them identify it.',
                        jsonSchemaExamples: ['Main Account'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals(['LIVE', 'BREXIT_MIGRATED']).annotate({
                        description:
                          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The details of the new account',
        },
      },
      summary: 'Add a new account',
      tags: ['Accounts'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acceptFeesAndCharges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'a field to indicate you accept the fee for a new account',
            }),
          ),
          accountName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Name to give the new account',
              jsonSchemaExamples: ['Operating Account'],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.Literals(['EUR', 'GBP']).annotate({
              description: 'The currency of the new account',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican',
    describeRoute({
      description: 'You can retrieve the details of a fire.com Account by its `ican`.',
      operationId: 'getAccountById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    balance: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                          jsonSchemaExamples: [23950],
                        }),
                    ),
                    cbic: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the BIC of the account (provided if currency is EUR).',
                        jsonSchemaExamples: ['CPAYIE2D'],
                      }),
                    ),
                    ccan: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the Account Number of the account.',
                        jsonSchemaExamples: ['11111111'],
                      }),
                    ),
                    ciban: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the IBAN of the account (provided if currency is EUR).',
                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                      }),
                    ),
                    cnsc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the Sort Code of the account.',
                        jsonSchemaExamples: ['232221'],
                      }),
                    ),
                    colour: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Internal Use',
                        jsonSchemaExamples: ['ORANGE'],
                        jsonSchemaDeprecated: true,
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['EUR', 'GBP']).annotate({
                            description:
                              'The three letter code for the currency - either `EUR` or `GBP`.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the currency',
                            jsonSchemaExamples: ['Euro'],
                          }),
                        ),
                      }).annotate({ description: 'The currency.' }),
                    ),
                    defaultAccount: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    directDebitsAllowed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not direct debits can be set up on this account.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    fopOnly: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    ican: Schema.optionalKey(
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
                        .annotate({
                          description: 'identifier for the fire.com account (assigned by fire.com)',
                          jsonSchemaExamples: [42],
                        }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'the name the user gives to the account to help them identify it.',
                        jsonSchemaExamples: ['Main Account'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals(['LIVE', 'BREXIT_MIGRATED']).annotate({
                        description:
                          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'An array of account objects.',
        },
        '401': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'Retrieve the details of a fire.com Account',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions',
    describeRoute({
      deprecated: true,
      description:
        'Retrieve a list of transactions against an account. Recommended to use the v3 endpoint instead.',
      operationId: 'getTransactionsByIdv1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dateRangeTo: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'milisecond timestamp of date range to value.',
                        jsonSchemaExamples: [1547744156603],
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of card transactions in the list.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    transactions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amountAfterCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Net amount lodged or taken from the account after fees and charges were applied.',
                                jsonSchemaExamples: [5000],
                              }),
                          ),
                          amountBeforeCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Amount of the transaction before the fees and taxes were applied.',
                                jsonSchemaExamples: [5000],
                              }),
                          ),
                          balance: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                                jsonSchemaExamples: [8500],
                              }),
                          ),
                          batchItemDetails: Schema.optionalKey(
                            Schema.Struct({
                              batchItemPublicUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for this item in the batch.',
                                  jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              batchName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The optional name given to the batch at creation time.',
                                  jsonSchemaExamples: ['Payroll 2022-11'],
                                }),
                              ),
                              batchPublicUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for this batch.',
                                  jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              jobNumber: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The optional job number given to the batch to link it to your own system.',
                                  jsonSchemaExamples: ['2018-01-PR'],
                                }),
                              ),
                            }).annotate({
                              description:
                                'Details of the batch run if this transaction was part of a batch.',
                            }),
                          ),
                          card: Schema.optionalKey(
                            Schema.Struct({
                              alias: Schema.optionalKey(Schema.String),
                              cardId: Schema.optionalKey(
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
                              ),
                              embossBusinessName: Schema.optionalKey(Schema.String),
                              embossCardName: Schema.optionalKey(Schema.String),
                              expiryDate: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              maskedPan: Schema.optionalKey(Schema.String),
                              provider: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description: 'Details of the card used (if applicable)',
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Date of the transaction',
                              jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'],
                            }),
                          ),
                          dateAcknowledged: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'] }),
                          ),
                          directDebitDetails: Schema.optionalKey(
                            Schema.Struct({
                              directDebitReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The direct debit reference.',
                                  jsonSchemaExamples: ['VODA-ABC453-1'],
                                }),
                              ),
                              directDebitUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the direct debit payment',
                                  jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                                }),
                              ),
                              mandateReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'the reference of the mandate',
                                  jsonSchemaExamples: ['CRZ-102190123'],
                                }),
                              ),
                              mandateUUid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the mandate',
                                  jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                                }),
                              ),
                              mandateUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the mandate',
                                  jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                                }),
                              ),
                              originatorAlias: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The Alias of the party who sets up the direct debit.',
                                  jsonSchemaExamples: ['Three'],
                                }),
                              ),
                              originatorLogoUrlLarge: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'URL pointing to a large version of the Originator Logo (if available)',
                                  jsonSchemaExamples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorLogoUrlSmall: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'URL pointing to a small version of the Originator Logo (if available)',
                                  jsonSchemaExamples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The creator of the party who sets up the direct debit.',
                                  jsonSchemaExamples: ['Vodafone PLC'],
                                }),
                              ),
                              originatorReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Set by party who sets up the direct debit.',
                                  jsonSchemaExamples: ['VODA-123456'],
                                }),
                              ),
                            }).annotate({
                              description: 'Details of the direct debit (if applicable)',
                            }),
                          ),
                          eventUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'An internal Fire reference for the transaction (UUID)',
                              jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                            }),
                          ),
                          feeAmount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The amount of the fee, if any.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          fxTradeDetails: Schema.optionalKey(
                            Schema.Struct({
                              buyAmount: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'amount of buyCurrency being bought',
                                    jsonSchemaExamples: [359],
                                  }),
                              ),
                              buyCurrency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'currency which is being bought',
                                  jsonSchemaExamples: ['GBP'],
                                }),
                              ),
                              fixedSide: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'type of trade - BUY or SELL',
                                  jsonSchemaExamples: ['SELL'],
                                }),
                              ),
                              provider: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The FX provider used to make the trade.',
                                  jsonSchemaExamples: ['TCC'],
                                }),
                              ),
                              rate4d: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'exchange rate',
                                    jsonSchemaExamples: [7180],
                                  }),
                              ),
                              sellAmount: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'amount of sellCurrency being sold',
                                    jsonSchemaExamples: [500],
                                  }),
                              ),
                              sellCurrency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'currency which is being sold',
                                  jsonSchemaExamples: ['EUR'],
                                }),
                              ),
                            }).annotate({ description: 'Details of the FX trade (if applicable)' }),
                          ),
                          ican: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                                jsonSchemaExamples: [1951],
                              }),
                          ),
                          myRef: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The comment/reference on the transaction',
                              jsonSchemaExamples: ['Transfer to main account'],
                            }),
                          ),
                          paymentRequestPublicCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                              jsonSchemaExamples: ['1abcdefg'],
                            }),
                          ),
                          proprietarySchemeDetails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                data: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                    jsonSchemaExamples: [
                                      'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                    ],
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                    jsonSchemaExamples: ['SCT'],
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'Extra details about the transaction based on the scheme used to make the payment.',
                            }),
                          ),
                          refId: Schema.optionalKey(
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
                              .annotate({
                                description: 'The id of the transaction.',
                                jsonSchemaExamples: [26774],
                              }),
                          ),
                          relatedParty: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Account Number of the account.',
                                        jsonSchemaExamples: ['11111111'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        jsonSchemaExamples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                        .annotate({
                                          description:
                                            'identifier for the fire.com account (assigned by fire.com)',
                                          jsonSchemaExamples: [42],
                                        }),
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Sort Code of the account.',
                                        jsonSchemaExamples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('FIRE_ACCOUNT')),
                              }),
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Account Number of the account.',
                                        jsonSchemaExamples: ['11111111'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        jsonSchemaExamples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Sort Code of the account.',
                                        jsonSchemaExamples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('EXTERNAL_ACCOUNT')),
                              }),
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The account number of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['00000000'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The Alias name of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['Smyth and Co.'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['IE76CPAY99119900000000'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                        .annotate({
                                          description:
                                            'The ID number of the Withdrawl account in reference',
                                          jsonSchemaExamples: [123],
                                        }),
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                        jsonSchemaExamples: ['991199'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('WITHDRAWAL_ACCOUNT')),
                              }),
                              Schema.Struct({
                                cardMerchant: Schema.optionalKey(
                                  Schema.Struct({
                                    acquirerIdDe32: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [6011329] }),
                                    ),
                                    additionalAmtDe54: Schema.optionalKey(Schema.String),
                                    additionalDataDe124: Schema.optionalKey(Schema.String),
                                    additionalDataDe48: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['010X610500000'],
                                      }),
                                    ),
                                    authCodeDe38: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['177449'] }),
                                    ),
                                    authorisedByGps: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                    ),
                                    avsResult: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                    ),
                                    billAmt: Schema.optionalKey(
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
                                        .annotate({ jsonSchemaExamples: [-1000] }),
                                    ),
                                    billCcy: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                    ),
                                    expiryDate: Schema.optionalKey(Schema.String),
                                    mccCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['5521'] }),
                                    ),
                                    merchIdDe42: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [13152429] }),
                                    ),
                                    merchNameDe43: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['ABC Coffee Shop'],
                                      }),
                                    ),
                                    mtId: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['0100'] }),
                                    ),
                                    posDataDe22: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['051'] }),
                                    ),
                                    posDataDe61: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: [1000030037299999],
                                      }),
                                    ),
                                    posTermnlDe41: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['80266721'] }),
                                    ),
                                    procCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['000000'] }),
                                    ),
                                    recordDataDe120: Schema.optionalKey(Schema.String),
                                    respCodeDe39: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                    ),
                                    retRefNoDe37: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [10900006720] }),
                                    ),
                                    statusCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                    ),
                                    token: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['976307363'] }),
                                    ),
                                    txnAmt4d: Schema.optionalKey(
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
                                        .annotate({ jsonSchemaExamples: [1000] }),
                                    ),
                                    txnCcy: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                    ),
                                    txnCtry: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['IRL'] }),
                                    ),
                                    txnDesc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['ABC Coffee Shop'],
                                      }),
                                    ),
                                    txnStatCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                    ),
                                    txnType: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.Literals(['CARD_MERCHANT', 'CARD_ATM']),
                                ),
                              }),
                            ]).annotate({
                              description:
                                'Details of the related third party involved in the transaction.',
                            }),
                          ),
                          taxAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          txnId: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                                jsonSchemaExamples: [30157],
                              }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                              jsonSchemaExamples: ['WITHDRAWAL'],
                            }),
                          ),
                          yourRef: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                              jsonSchemaExamples: ['From John Smith'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'An array of transaction objects for the account with a count (`total`).',
        },
      },
      summary: 'List transactions for an account (v1)',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    describeRoute({
      deprecated: true,
      description:
        'Retrieve a filtered list of transactions against an account. Recommended to use the v3 endpoint instead.\n* `dateRangeFrom` - A millisecond epoch time specifying the date range start date.\n* `dateRangeTo` - A millisecond epoch time specifying the date range end date.\n* `searchKeyword` - Search term to filter by from the reference field (`myRef`).\n* `transactionTypes` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `offset` - The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.\n',
      operationId: 'getTransactionsFilteredById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dateRangeTo: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'milisecond timestamp of date range to value.',
                        jsonSchemaExamples: [1547744156603],
                      }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of card transactions in the list.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    transactions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amountAfterCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Net amount lodged or taken from the account after fees and charges were applied.',
                                jsonSchemaExamples: [5000],
                              }),
                          ),
                          amountBeforeCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Amount of the transaction before the fees and taxes were applied.',
                                jsonSchemaExamples: [5000],
                              }),
                          ),
                          balance: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                                jsonSchemaExamples: [8500],
                              }),
                          ),
                          batchItemDetails: Schema.optionalKey(
                            Schema.Struct({
                              batchItemPublicUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for this item in the batch.',
                                  jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              batchName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The optional name given to the batch at creation time.',
                                  jsonSchemaExamples: ['Payroll 2022-11'],
                                }),
                              ),
                              batchPublicUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for this batch.',
                                  jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              jobNumber: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The optional job number given to the batch to link it to your own system.',
                                  jsonSchemaExamples: ['2018-01-PR'],
                                }),
                              ),
                            }).annotate({
                              description:
                                'Details of the batch run if this transaction was part of a batch.',
                            }),
                          ),
                          card: Schema.optionalKey(
                            Schema.Struct({
                              alias: Schema.optionalKey(Schema.String),
                              cardId: Schema.optionalKey(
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
                              ),
                              embossBusinessName: Schema.optionalKey(Schema.String),
                              embossCardName: Schema.optionalKey(Schema.String),
                              expiryDate: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              maskedPan: Schema.optionalKey(Schema.String),
                              provider: Schema.optionalKey(Schema.String),
                            }).annotate({
                              description: 'Details of the card used (if applicable)',
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Date of the transaction',
                              jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'],
                            }),
                          ),
                          dateAcknowledged: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'] }),
                          ),
                          directDebitDetails: Schema.optionalKey(
                            Schema.Struct({
                              directDebitReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The direct debit reference.',
                                  jsonSchemaExamples: ['VODA-ABC453-1'],
                                }),
                              ),
                              directDebitUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the direct debit payment',
                                  jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                                }),
                              ),
                              mandateReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'the reference of the mandate',
                                  jsonSchemaExamples: ['CRZ-102190123'],
                                }),
                              ),
                              mandateUUid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the mandate',
                                  jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                                }),
                              ),
                              mandateUuid: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The UUID for the mandate',
                                  jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                                }),
                              ),
                              originatorAlias: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The Alias of the party who sets up the direct debit.',
                                  jsonSchemaExamples: ['Three'],
                                }),
                              ),
                              originatorLogoUrlLarge: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'URL pointing to a large version of the Originator Logo (if available)',
                                  jsonSchemaExamples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorLogoUrlSmall: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'URL pointing to a small version of the Originator Logo (if available)',
                                  jsonSchemaExamples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The creator of the party who sets up the direct debit.',
                                  jsonSchemaExamples: ['Vodafone PLC'],
                                }),
                              ),
                              originatorReference: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Set by party who sets up the direct debit.',
                                  jsonSchemaExamples: ['VODA-123456'],
                                }),
                              ),
                            }).annotate({
                              description: 'Details of the direct debit (if applicable)',
                            }),
                          ),
                          eventUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'An internal Fire reference for the transaction (UUID)',
                              jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                            }),
                          ),
                          feeAmount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The amount of the fee, if any.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          fxTradeDetails: Schema.optionalKey(
                            Schema.Struct({
                              buyAmount: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'amount of buyCurrency being bought',
                                    jsonSchemaExamples: [359],
                                  }),
                              ),
                              buyCurrency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'currency which is being bought',
                                  jsonSchemaExamples: ['GBP'],
                                }),
                              ),
                              fixedSide: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'type of trade - BUY or SELL',
                                  jsonSchemaExamples: ['SELL'],
                                }),
                              ),
                              provider: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The FX provider used to make the trade.',
                                  jsonSchemaExamples: ['TCC'],
                                }),
                              ),
                              rate4d: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'exchange rate',
                                    jsonSchemaExamples: [7180],
                                  }),
                              ),
                              sellAmount: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'amount of sellCurrency being sold',
                                    jsonSchemaExamples: [500],
                                  }),
                              ),
                              sellCurrency: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'currency which is being sold',
                                  jsonSchemaExamples: ['EUR'],
                                }),
                              ),
                            }).annotate({ description: 'Details of the FX trade (if applicable)' }),
                          ),
                          ican: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                                jsonSchemaExamples: [1951],
                              }),
                          ),
                          myRef: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The comment/reference on the transaction',
                              jsonSchemaExamples: ['Transfer to main account'],
                            }),
                          ),
                          paymentRequestPublicCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                              jsonSchemaExamples: ['1abcdefg'],
                            }),
                          ),
                          proprietarySchemeDetails: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                data: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                    jsonSchemaExamples: [
                                      'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                    ],
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                    jsonSchemaExamples: ['SCT'],
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                'Extra details about the transaction based on the scheme used to make the payment.',
                            }),
                          ),
                          refId: Schema.optionalKey(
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
                              .annotate({
                                description: 'The id of the transaction.',
                                jsonSchemaExamples: [26774],
                              }),
                          ),
                          relatedParty: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Account Number of the account.',
                                        jsonSchemaExamples: ['11111111'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        jsonSchemaExamples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                        .annotate({
                                          description:
                                            'identifier for the fire.com account (assigned by fire.com)',
                                          jsonSchemaExamples: [42],
                                        }),
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Sort Code of the account.',
                                        jsonSchemaExamples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('FIRE_ACCOUNT')),
                              }),
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Account Number of the account.',
                                        jsonSchemaExamples: ['11111111'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        jsonSchemaExamples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'the Sort Code of the account.',
                                        jsonSchemaExamples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('EXTERNAL_ACCOUNT')),
                              }),
                              Schema.Struct({
                                account: Schema.optionalKey(
                                  Schema.Struct({
                                    accountNumber: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The account number of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['00000000'],
                                      }),
                                    ),
                                    alias: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The Alias name of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['Smyth and Co.'],
                                      }),
                                    ),
                                    bic: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        jsonSchemaExamples: ['IE76CPAY99119900000000'],
                                      }),
                                    ),
                                    id: Schema.optionalKey(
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
                                        .annotate({
                                          description:
                                            'The ID number of the Withdrawl account in reference',
                                          jsonSchemaExamples: [123],
                                        }),
                                    ),
                                    nsc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                        jsonSchemaExamples: ['991199'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(Schema.Literal('WITHDRAWAL_ACCOUNT')),
                              }),
                              Schema.Struct({
                                cardMerchant: Schema.optionalKey(
                                  Schema.Struct({
                                    acquirerIdDe32: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [6011329] }),
                                    ),
                                    additionalAmtDe54: Schema.optionalKey(Schema.String),
                                    additionalDataDe124: Schema.optionalKey(Schema.String),
                                    additionalDataDe48: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['010X610500000'],
                                      }),
                                    ),
                                    authCodeDe38: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['177449'] }),
                                    ),
                                    authorisedByGps: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                    ),
                                    avsResult: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                    ),
                                    billAmt: Schema.optionalKey(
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
                                        .annotate({ jsonSchemaExamples: [-1000] }),
                                    ),
                                    billCcy: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                    ),
                                    expiryDate: Schema.optionalKey(Schema.String),
                                    mccCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['5521'] }),
                                    ),
                                    merchIdDe42: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [13152429] }),
                                    ),
                                    merchNameDe43: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['ABC Coffee Shop'],
                                      }),
                                    ),
                                    mtId: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['0100'] }),
                                    ),
                                    posDataDe22: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['051'] }),
                                    ),
                                    posDataDe61: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: [1000030037299999],
                                      }),
                                    ),
                                    posTermnlDe41: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['80266721'] }),
                                    ),
                                    procCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['000000'] }),
                                    ),
                                    recordDataDe120: Schema.optionalKey(Schema.String),
                                    respCodeDe39: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                    ),
                                    retRefNoDe37: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: [10900006720] }),
                                    ),
                                    statusCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                    ),
                                    token: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['976307363'] }),
                                    ),
                                    txnAmt4d: Schema.optionalKey(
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
                                        .annotate({ jsonSchemaExamples: [1000] }),
                                    ),
                                    txnCcy: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                    ),
                                    txnCtry: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['IRL'] }),
                                    ),
                                    txnDesc: Schema.optionalKey(
                                      Schema.String.annotate({
                                        jsonSchemaExamples: ['ABC Coffee Shop'],
                                      }),
                                    ),
                                    txnStatCode: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                    ),
                                    txnType: Schema.optionalKey(
                                      Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                    ),
                                  }),
                                ),
                                type: Schema.optionalKey(
                                  Schema.Literals(['CARD_MERCHANT', 'CARD_ATM']),
                                ),
                              }),
                            ]).annotate({
                              description:
                                'Details of the related third party involved in the transaction.',
                            }),
                          ),
                          taxAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          txnId: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                                jsonSchemaExamples: [30157],
                              }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                              jsonSchemaExamples: ['WITHDRAWAL'],
                            }),
                          ),
                          yourRef: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                              jsonSchemaExamples: ['From John Smith'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'An array of transaction objects for the account with a count (`total`) filtered by the specified query parameter.',
        },
      },
      summary: 'Filtered list of transactions for an account (v1)',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateRangeFrom: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
          dateRangeTo: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
          searchKeyword: Schema.String.annotate({
            description: 'Search term to filter by from the reference field (`myRef`).',
          }),
          transactionTypes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
          }),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    describeRoute({
      description: 'Create a new API Application with specified permissions',
      operationId: 'createApiApplication',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    applicationId: Schema.optionalKey(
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
                        .annotate({
                          description: 'The ID of the API Application',
                          jsonSchemaExamples: [45345],
                        }),
                    ),
                    clientId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The Client ID of the new API Application',
                        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    clientKey: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The Client Key of the new API Application',
                        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether or not this API Application can be used',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    expiry: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The date that this API Application can no longer be used.',
                        jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
                      }),
                    ),
                    ican: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
                        }),
                    ),
                    numberOfPayeeApprovalsRequired: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of approvals required to create a payee in a batch',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    numberOfPaymentApprovalsRequired: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of approvals required to process a payment in a batch',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    refreshToken: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The Refresh Token of the new API Application',
                        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'API Application created successfully',
        },
      },
      summary: 'Create a new API Application',
      tags: ['API'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A name for the API Application to help you identify it',
              jsonSchemaExamples: ['Batch Processing API'],
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether or not this API Application can be used',
              jsonSchemaExamples: [true],
            }),
          ),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The date that this API Application can no longer be used.',
              jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
            }),
          ),
          ican: Schema.optionalKey(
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
              .annotate({
                description:
                  'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
              }),
          ),
          numberOfPayeeApprovalsRequired: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of approvals required to create a payee in a batch',
              jsonSchemaExamples: [1],
            }),
          ),
          numberOfPaymentApprovalsRequired: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of approvals required to process a payment in a batch',
              jsonSchemaExamples: [1],
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of permissions required',
              jsonSchemaExamples: [
                ['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS'],
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/accesstokens',
    describeRoute({
      description:
        'Access to the API is by Bearer Tokens. The process is somewhat similar to OAuth2.0, but with some changes to improve security.\n\n  1. You must first log into the firework online application and create a new Application in the Profile > API page. (You will need your PIN digits and 2-Factor Authentication device).\n  \n  2. Give your application a Name and select the scope/permissions you need the application to have (more on Scopes below).\n  \n  3. You will be provided with three pieces of information - the App Refresh Token, Client ID and Client Key. You need to take note of the Client Key when it is displayed - it will not be shown again.\n  \n  \n  You now use these pieces of data to retrieve a short-term Access Token which you can use to access the API. The Access Token expires within a relatively short time, so even if it is compromised, the attacker will not have long to use it. The Client Key is the most important piece of information to keep secret. This should only ever be stored on a backend server, and never in a front end client or mobile app.\n\n\n  **If you ever accidentally reveal the Client Key (or accidentally commit it to Github for instance) it is vital that you log into firework online and delete/recreate the App Tokens as soon as possible. Anyone who has these three pieces of data can access the API to view your data and set up payments from your account (depending on the scope of the tokens).**\n  \n  \n  Once you have the access token, pass it as a header for every call, like so:\n\n  `Authorization: Bearer $ACCESS_TOKEN`\n\n  Whenever it expires, create a new nonce and get a new access token again.\n',
      operationId: 'authenticate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accessToken: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The App Bearer Access Token you can use in further API calls.',
                        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    apiApplicationId: Schema.optionalKey(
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
                        .annotate({
                          description: 'The ID of the application you are using.',
                          jsonSchemaExamples: [433],
                        }),
                    ),
                    businessId: Schema.optionalKey(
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
                        .annotate({
                          description: 'The business ID for the business.',
                          jsonSchemaExamples: [248],
                        }),
                    ),
                    expiry: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The expiry date and time for this token (ISO-8601).',
                        jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
                        jsonSchemaExamples: [
                          [
                            'PERM_BUSINESSES_GET_ACCOUNTS',
                            'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS',
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully authenticated',
        },
      },
      security: [],
      summary: 'Authenticate with the API.',
      tags: ['Authentication'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Client ID for this API Application',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
          grantType: Schema.optionalKey(
            Schema.Literal('AccessToken').annotate({
              description:
                'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
            }),
          ),
          nonce: Schema.optionalKey(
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
              .annotate({
                description:
                  'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
                jsonSchemaExamples: [728345638475],
              }),
          ),
          refreshToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Refresh Token for this API Application',
              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/aspsps',
    describeRoute({
      description:
        'Returns all ASPSPs (Account Servicing Payment Service Provider) / banks. The list can be filtered by currency. You will need to enable the `PERM_BUSINESS_GET_ASPSPS` permission to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      operationId: 'getListOfAspsps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aspsps: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          alias: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The name of the ASPSP / bank.',
                              jsonSchemaExamples: ['Demo Bank'],
                            }),
                          ),
                          aspspUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The UUID associated with the ASPSP / bank.',
                              jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                            }),
                          ),
                          country: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The 2-letter code for the country - e.g. `IE`, `GP`...',
                                  jsonSchemaExamples: ['GB'],
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the country',
                                  jsonSchemaExamples: ['United Kingdom'],
                                }),
                              ),
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date the ASPSP / bank was created.',
                              jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date the ASPSP / bank was last updated.',
                              jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          logoUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "A link to the ASPSP / bank's logo in SVG format.",
                              jsonSchemaExamples: ['https://assets.fire.com/pisp/demo.svg'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of ASPSPs in the list.',
                        jsonSchemaExamples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A list of ASPSPs the customers can use to pay a payment.\n',
        },
      },
      summary: 'Get list of ASPSPs / Banks',
      tags: ['Open Banking'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    describeRoute({
      description: 'Returns the list of batch with the specified types and statuses.\n',
      operationId: 'getBatches',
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
                          amount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The amount of funds to send. In cent or pence',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          amountAfterCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The amount of the transfer after fees and taxes. in pence or cent.',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          batchItemUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A UUID for this item.',
                              jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The fee charged by fire.com for the payment. In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          icanFrom: Schema.optionalKey(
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
                              .annotate({
                                description: 'The Fire account ID of the source account.',
                                jsonSchemaExamples: [2150],
                              }),
                          ),
                          icanTo: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The Fire account ID for the fire.com account the funds are sent to.',
                                jsonSchemaExamples: [1002],
                              }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The reference on the transaction.',
                              jsonSchemaExamples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                                jsonSchemaExamples: [123782],
                              }),
                          ),
                          result: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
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
                                  .annotate({ jsonSchemaExamples: [500001] }),
                              ),
                              message: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
                              ),
                            }).annotate({
                              description: 'The outcome of the attempted transaction.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'SUBMITTED',
                              'REMOVED',
                              'SUCCEEDED',
                              'FAILED',
                            ]).annotate({
                              description: 'status of the batch if internal trasnfer',
                              jsonSchemaExamples: ['SUCCEEDED'],
                            }),
                          ),
                          taxAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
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
                        .annotate({
                          description: 'total number of batches returned',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List all batches.',
        },
      },
      summary: 'List batches',
      tags: ['Payment Batches'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchStatus: Schema.optionalKey(
            Schema.Literals(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']).annotate({
              description: 'The status of the batch if internal transfer.',
              jsonSchemaExamples: ['SUBMITTED'],
            }),
          ),
          batchTypes: Schema.optionalKey(
            Schema.Literals(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE']).annotate({
              description: 'The type of the batch. Can be one of the 3 listed enums.',
              jsonSchemaExamples: ['INTERNAL_TRANSFER'],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literal('DATE').annotate({
              description: 'You can order the batches by date. No other options at this time',
              jsonSchemaExamples: ['DATE'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['DESC', 'ASC']).annotate({
              description: 'You can order the batches by ascending or descending order.',
              jsonSchemaExamples: ['DESC'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    describeRoute({
      description:
        'The fire.com API allows businesses to automate payments between their accounts or to third parties across the UK and Europe.\n\nFor added security, the API can only set up the payments in batches. These batches must be approved by an authorised user via the firework mobile app.\n\n\nThe process is as follows:\n\n**1.**Create a new batch\n\n**2.**Add payments to the batch\n\n**3.**Submit the batch for approval\n\nOnce the batch is submitted, the authorised users will receive notifications to their firework mobile apps. They can review the contents of the batch and then approve or reject it. If approved, the batch is then processed. You can avail of enhanced security by using Dual Authorisation to verify payments if you wish. Dual Authorisation can be enabled by you when setting up your API application in firework online.\n\n**Batch Life Cycle Events**\n\nA batch webhook can be specified to receive details of all the payments as they are processed. This webhook receives notifications for every event in the batch lifecycle.\n\nThe following events are triggered during a batch:\n\n**batch.opened:** Contains the details of the batch opened. Checks that the callback URL exists - unless a HTTP 200 response is returned, the callback URL will not be configured.\n\n**batch.item-added:** Details of the item added to the batch\n\n**batch.item-removed:** Details of the item removed from the batch\n\n**batch.cancelled:** Notifies that the batch was cancelled.\n\n**batch.submitted:** Notifes that the batch was submitted\n\n**batch.approved:** Notifies that the batch was approved.\n\n**batch.rejected:** Notifies that the batch was rejected.\n\n**batch.failed:** Notifies that the batch failed - includes the details of the failure (insufficient funds etc)\n\n**batch.completed:** Notifies that the batch completed successfully. Includes a summary.\n\nPush notifications are sent to the firework mobile app for many of these events too - these can be configured from within the app.\n\nThis is the first step in creating a batch payment.\n',
      operationId: 'createBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A UUID for this item.',
                        jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Batch created successfully',
        },
      },
      summary: 'Create a new batch of payments',
      tags: ['Payment Batches'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional name you give to the batch at creation time.',
              jsonSchemaExamples: ['January 2018 Payroll'],
            }),
          ),
          callbackUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional POST URL that all events for this batch will be sent to.',
              jsonSchemaExamples: ['https://my.webserver.com/cb/payroll'],
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'GBP or EUR', jsonSchemaExamples: ['EUR'] }),
          ),
          jobNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional job number you can give to the batch to help link it to your own system.',
              jsonSchemaExamples: ['2022-01-PR'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['BANK_TRANSFER', 'INTERNAL_TRANSFER']).annotate({
              description: 'The type of the batch - can be one of the listed 3',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid',
    describeRoute({
      description: 'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
      operationId: 'getDetailsSingleBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'An optional name you give to the batch at creation time',
                        jsonSchemaExamples: ['January 2018 Payroll'],
                      }),
                    ),
                    batchUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A UUID for this item.',
                        jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                      }),
                    ),
                    callbackUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'An optional POST URL that all events for this batch will be sent to.',
                        jsonSchemaExamples: ['https://my.webserver.com/cb/payroll'],
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'All payments in the batch must be the same currency - either EUR or GBP',
                        jsonSchemaExamples: ['EUR'],
                      }),
                    ),
                    dateCreated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                        jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                      }),
                    ),
                    jobNumber: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'An optional job number you can give to the batch to help link it to your own system.',
                        jsonSchemaExamples: ['2018-01-PR'],
                      }),
                    ),
                    lastUpdated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                        jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                      }),
                    ),
                    numberOfItemsFailed: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'Once processed, a count of the number of items that didn’t process successfully.',
                          jsonSchemaExamples: [0],
                        }),
                    ),
                    numberOfItemsSubmitted: Schema.optionalKey(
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
                        .annotate({
                          description: 'A count of the number of items in the batch',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    numberOfItemsSucceeded: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'Once processed, a count of the number of items that processed successfully.',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    sourceName: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
                        jsonSchemaExamples: ['Payment API'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'PENDING_APPROVAL',
                        'REJECTED',
                        'COMPLETE',
                        'OPEN',
                        'CANCELLED',
                        'PENDING_PARENT_BATCH_APPROVAL',
                        'READY_FOR_PROCESSING',
                        'PROCESSING',
                      ]).annotate({
                        description: 'status of the batch object',
                        jsonSchemaExamples: ['COMPLETE'],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE']).annotate(
                        { description: 'The type of the batch - can be one of the listed 3' },
                      ),
                    ),
                    valueOfItemsFailed: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
                          jsonSchemaExamples: [0],
                        }),
                    ),
                    valueOfItemsSubmitted: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'A sum of the value of items in the batch. Specified in pence or cent.',
                          jsonSchemaExamples: [10000],
                        }),
                    ),
                    valueOfItemsSucceeded: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
                          jsonSchemaExamples: [10000],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
        },
      },
      summary: 'Get details of a single Batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    describeRoute({
      description:
        'Submits the Batch (for approval in the case of a **BANK_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state.\n',
      operationId: 'submitBatch',
      responses: {
        '204': {
          description:
            'No body is returned - a HTTP 204 No Content response signifies the call was successful.',
        },
      },
      summary: 'Submit a batch for approval',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    describeRoute({
      description:
        'Cancels the Batch. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state).',
      operationId: 'cancelBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Cancel a batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    describeRoute({
      description: 'Returns a list of approvers for this batch.',
      operationId: 'getListofApproversForBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    approvals: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          emailAddress: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'User email address',
                              jsonSchemaExamples: ['jane.doe@example.com'],
                            }),
                          ),
                          firstName: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Jane'] }),
                          ),
                          lastName: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['Doe'] }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          mobileNumber: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: [353871234567] }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['PENDING_APPROVAL'] }),
                          ),
                          userId: Schema.optionalKey(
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
                              .annotate({
                                description: 'User id assigned by fire.com',
                                jsonSchemaExamples: [3138],
                              }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A list of approvers for this batch.',
        },
      },
      summary: 'List Approvers for a Batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    describeRoute({
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchBankTransfer',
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
                          amount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The amount of funds to send. In cent or pence',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          amountAfterCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The amount of the transfer after fees and taxes. in pence or cent.',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          batchItemUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A UUID for this item.',
                              jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The fee charged by fire.com for the payment. In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          icanFrom: Schema.optionalKey(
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
                              .annotate({
                                description: 'The Fire account ID of the source account.',
                                jsonSchemaExamples: [2150],
                              }),
                          ),
                          icanTo: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The Fire account ID for the fire.com account the funds are sent to.',
                                jsonSchemaExamples: [1002],
                              }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The reference on the transaction.',
                              jsonSchemaExamples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                                jsonSchemaExamples: [123782],
                              }),
                          ),
                          result: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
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
                                  .annotate({ jsonSchemaExamples: [500001] }),
                              ),
                              message: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
                              ),
                            }).annotate({
                              description: 'The outcome of the attempted transaction.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'SUBMITTED',
                              'REMOVED',
                              'SUCCEEDED',
                              'FAILED',
                            ]).annotate({
                              description: 'status of the batch if internal trasnfer',
                              jsonSchemaExamples: ['SUCCEEDED'],
                            }),
                          ),
                          taxAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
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
                        .annotate({
                          description: 'total number of batches returned',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
        },
      },
      summary: 'List items in a Batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              jsonSchemaExamples: ['10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/banktransfers',
    describeRoute({
      description:
        'There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\n',
      operationId: 'addBankTransferBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchItemUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                        jsonSchemaExamples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
        },
      },
      summary: 'Add a bank transfer payment to the batch.',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            amount: Schema.optionalKey(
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
                .annotate({
                  description: 'The value of the transaction',
                  jsonSchemaExamples: [500],
                }),
            ),
            destAccountHolderName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination account holder name',
                jsonSchemaExamples: ['John Smith'],
              }),
            ),
            destAccountNumber: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination Account Number if a GBP bank transfer',
                jsonSchemaExamples: ['12345678'],
              }),
            ),
            destIban: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination IBAN if a Euro Bank transfer',
                jsonSchemaExamples: ['IE00AIBK93123412341234'],
              }),
            ),
            destNsc: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The destination Nsc if a GBP bank transfer',
                jsonSchemaExamples: ['123456'],
              }),
            ),
            icanFrom: Schema.optionalKey(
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
                .annotate({
                  description:
                    'The Fire account ID for the fire.com account the funds are taken from.',
                  jsonSchemaExamples: [2001],
                }),
            ),
            myRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction for your records - not shown to the beneficiary.',
                jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
              }),
            ),
            payeeType: Schema.optionalKey(
              Schema.Literal('ACCOUNT_DETAILS').annotate({
                description:
                  'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
                jsonSchemaExamples: ['ACCOUNT_DETAILS'],
              }),
            ),
            yourRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction - displayed on the beneficiary bank statement.',
                jsonSchemaExamples: ['ACME LTD - INV 23434'],
              }),
            ),
          }),
          Schema.Struct({
            amount: Schema.optionalKey(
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
                .annotate({
                  description: 'The value of the transaction',
                  jsonSchemaExamples: [500],
                }),
            ),
            icanFrom: Schema.optionalKey(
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
                .annotate({
                  description:
                    'The Fire account ID for the fire.com account the funds are taken from.',
                  jsonSchemaExamples: [2001],
                }),
            ),
            myRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction for your records - not shown to the beneficiary.',
                jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
              }),
            ),
            payeeId: Schema.optionalKey(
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
                .annotate({
                  description: 'The ID of the existing or automatically created payee',
                  jsonSchemaExamples: [15002],
                }),
            ),
            payeeType: Schema.optionalKey(
              Schema.Literal('PAYEE_ID').annotate({
                description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
                jsonSchemaExamples: ['PAYEE_ID'],
              }),
            ),
            yourRef: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The reference on the transaction - displayed on the beneficiary bank statement.',
                jsonSchemaExamples: ['ACME LTD - INV 23434'],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    describeRoute({
      description:
        'Removes a Payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteBankTransferBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Remove a Payment from the Batch (Bank Transfers)',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    describeRoute({
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchInternalTrasnfer',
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
                          amount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The amount of funds to send. In cent or pence',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          amountAfterCharges: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The amount of the transfer after fees and taxes. in pence or cent.',
                                jsonSchemaExamples: [10000],
                              }),
                          ),
                          batchItemUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'A UUID for this item.',
                              jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The fee charged by fire.com for the payment. In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          icanFrom: Schema.optionalKey(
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
                              .annotate({
                                description: 'The Fire account ID of the source account.',
                                jsonSchemaExamples: [2150],
                              }),
                          ),
                          icanTo: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The Fire account ID for the fire.com account the funds are sent to.',
                                jsonSchemaExamples: [1002],
                              }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              jsonSchemaExamples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The reference on the transaction.',
                              jsonSchemaExamples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                                jsonSchemaExamples: [123782],
                              }),
                          ),
                          result: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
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
                                  .annotate({ jsonSchemaExamples: [500001] }),
                              ),
                              message: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
                              ),
                            }).annotate({
                              description: 'The outcome of the attempted transaction.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'SUBMITTED',
                              'REMOVED',
                              'SUCCEEDED',
                              'FAILED',
                            ]).annotate({
                              description: 'status of the batch if internal trasnfer',
                              jsonSchemaExamples: ['SUCCEEDED'],
                            }),
                          ),
                          taxAmount: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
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
                        .annotate({
                          description: 'total number of batches returned',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
        },
      },
      summary: 'List items in a Batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description:
                'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              jsonSchemaExamples: ['0'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({
              description: 'The number of records to return. Defaults to 10 - max is 200.',
              jsonSchemaExamples: ['10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    describeRoute({
      description:
        'Simply specify the source account, destination account, amount and a reference.',
      operationId: 'addInternalTransferBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    batchItemUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                        jsonSchemaExamples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.',
        },
      },
      summary: 'Add an internal transfer payment to the batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(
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
              .annotate({
                description: 'amount of funds to be transfered',
                jsonSchemaExamples: [10000],
              }),
          ),
          icanFrom: Schema.optionalKey(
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
              .annotate({
                description: 'The account ID for the fire.com account the funds are taken from',
                jsonSchemaExamples: [2001],
              }),
          ),
          icanTo: Schema.optionalKey(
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
              .annotate({
                description: 'The account ID for the fire.com account the funds are directed to',
                jsonSchemaExamples: [3221],
              }),
          ),
          ref: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reference on the transaction',
              jsonSchemaExamples: ['Moving funds to Operating Account'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    describeRoute({
      description:
        'Removes a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteInternalTransferBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Remove a Payment from the Batch (Internal Transfer)',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({
            description: 'The uuid of the item to remove.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards',
    describeRoute({
      description: 'Returns a list of cards related to your fire.com account.',
      operationId: 'getListofCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cards: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          blocked: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether the card is blocked or not',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          cardId: Schema.optionalKey(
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
                              .annotate({
                                description: 'card id assigned by fire.com',
                                jsonSchemaExamples: [51],
                              }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date-time the card was created',
                              jsonSchemaExamples: ['2017-01-19T16:38:15.803Z'],
                            }),
                          ),
                          emailAddress: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'card user email address',
                              jsonSchemaExamples: ['user@example.com'],
                            }),
                          ),
                          eurIcan: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'identifier for the eur fire.com account (assigned by fire.com)',
                                jsonSchemaExamples: [2150],
                              }),
                          ),
                          expiryDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'card expiry date',
                              jsonSchemaExamples: ['2019-01-31T00:00:00.000Z'],
                            }),
                          ),
                          firstName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'card user first name',
                              jsonSchemaExamples: ['John'],
                            }),
                          ),
                          gbpIcan: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'identifier for the gbp fire.com account (assigned by fire.com)',
                                jsonSchemaExamples: [2152],
                              }),
                          ),
                          lastName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'card user last name',
                              jsonSchemaExamples: ['Doe'],
                            }),
                          ),
                          maskedPan: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'card number (masked)',
                              jsonSchemaExamples: ['537455******1111'],
                            }),
                          ),
                          provider: Schema.optionalKey(
                            Schema.Literal('MASTERCARD').annotate({
                              description: 'card provider',
                              jsonSchemaExamples: ['MASTERCARD'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'LIVE',
                              'CREATED_ACTIVE',
                              'CREATED_INACTIVE',
                              'DEACTIVATED',
                            ]).annotate({
                              description: 'card status',
                              jsonSchemaExamples: ['LIVE'],
                            }),
                          ),
                          statusReason: Schema.optionalKey(
                            Schema.Literals([
                              'LOST_CARD',
                              'STOLEN_CARD',
                              'CARD_DESTROYED',
                            ]).annotate({
                              description: 'reason for card status',
                              jsonSchemaExamples: ['LOST_CARD'],
                            }),
                          ),
                          userId: Schema.optionalKey(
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
                              .annotate({
                                description: 'card user id assigned by fire.com',
                                jsonSchemaExamples: [3138],
                              }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': { description: 'Access Token is Invalid or missing' },
        '403': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'View List of Cards.',
      tags: ['Cards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards',
    describeRoute({
      description:
        'You can create multiple debit cards which can be linked to your fire.com accounts.',
      operationId: 'createNewCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cardId: Schema.optionalKey(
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
                        .annotate({ jsonSchemaExamples: [51] }),
                    ),
                    expiryDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2019-01-31T00:00:00.000Z'] }),
                    ),
                    maskedPan: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['537455******1111'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals(['CREATED_ACTIVE', 'CREATED_INACTIVE']).annotate({
                        jsonSchemaExamples: ['CREATED_ACTIVE'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Card created successfully',
        },
      },
      summary: 'Create a new debit card.',
      tags: ['Cards'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acceptFeesAndCharges: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          addressType: Schema.optionalKey(
            Schema.Literals(['HOME', 'BUSINESS']).annotate({ jsonSchemaExamples: ['BUSINESS'] }),
          ),
          cardPin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [5345] })),
          eurIcan: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [2150] }),
          ),
          gbpIcan: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [2152] }),
          ),
          userId: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [3245] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/block',
    describeRoute({
      description:
        'Updates status of an existing card to block which prevents any transactions being carried out with that card.',
      operationId: 'blockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
      },
      summary: 'Block a card',
      tags: ['Cards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to block' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards/:cardId/transactions',
    describeRoute({
      description: 'Returns a list of cards transactions related to your fire.com card.',
      operationId: 'getListofCardTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      dateRangeTo: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'milisecond timestamp of date range to value.',
                          jsonSchemaExamples: [1547744156603],
                        }),
                      ),
                      total: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The total number of card transactions in the list.',
                          jsonSchemaExamples: [1],
                        }),
                      ),
                      transactions: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            amountAfterCharges: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'Net amount lodged or taken from the account after fees and charges were applied.',
                                  jsonSchemaExamples: [5000],
                                }),
                            ),
                            amountBeforeCharges: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'Amount of the transaction before the fees and taxes were applied.',
                                  jsonSchemaExamples: [5000],
                                }),
                            ),
                            balance: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                                  jsonSchemaExamples: [8500],
                                }),
                            ),
                            batchItemDetails: Schema.optionalKey(
                              Schema.Struct({
                                batchItemPublicUuid: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The UUID for this item in the batch.',
                                    jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                  }),
                                ),
                                batchName: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The optional name given to the batch at creation time.',
                                    jsonSchemaExamples: ['Payroll 2022-11'],
                                  }),
                                ),
                                batchPublicUuid: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The UUID for this batch.',
                                    jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                  }),
                                ),
                                jobNumber: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The optional job number given to the batch to link it to your own system.',
                                    jsonSchemaExamples: ['2018-01-PR'],
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Details of the batch run if this transaction was part of a batch.',
                              }),
                            ),
                            card: Schema.optionalKey(
                              Schema.Struct({
                                alias: Schema.optionalKey(Schema.String),
                                cardId: Schema.optionalKey(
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
                                ),
                                embossBusinessName: Schema.optionalKey(Schema.String),
                                embossCardName: Schema.optionalKey(Schema.String),
                                expiryDate: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                maskedPan: Schema.optionalKey(Schema.String),
                                provider: Schema.optionalKey(Schema.String),
                              }).annotate({
                                description: 'Details of the card used (if applicable)',
                              }),
                            ),
                            currency: Schema.optionalKey(
                              Schema.Struct({
                                code: Schema.optionalKey(
                                  Schema.Literals(['EUR', 'GBP']).annotate({
                                    description:
                                      'The three letter code for the currency - either `EUR` or `GBP`.',
                                  }),
                                ),
                                description: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The name of the currency',
                                    jsonSchemaExamples: ['Euro'],
                                  }),
                                ),
                              }).annotate({ description: 'The currency.' }),
                            ),
                            date: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'Date of the transaction',
                                jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'],
                              }),
                            ),
                            dateAcknowledged: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'] }),
                            ),
                            directDebitDetails: Schema.optionalKey(
                              Schema.Struct({
                                directDebitReference: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The direct debit reference.',
                                    jsonSchemaExamples: ['VODA-ABC453-1'],
                                  }),
                                ),
                                directDebitUuid: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The UUID for the direct debit payment',
                                    jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                                  }),
                                ),
                                mandateReference: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'the reference of the mandate',
                                    jsonSchemaExamples: ['CRZ-102190123'],
                                  }),
                                ),
                                mandateUUid: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The UUID for the mandate',
                                    jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                                  }),
                                ),
                                mandateUuid: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The UUID for the mandate',
                                    jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                                  }),
                                ),
                                originatorAlias: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The Alias of the party who sets up the direct debit.',
                                    jsonSchemaExamples: ['Three'],
                                  }),
                                ),
                                originatorLogoUrlLarge: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'URL pointing to a large version of the Originator Logo (if available)',
                                    jsonSchemaExamples: [
                                      'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                    ],
                                  }),
                                ),
                                originatorLogoUrlSmall: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'URL pointing to a small version of the Originator Logo (if available)',
                                    jsonSchemaExamples: [
                                      'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                    ],
                                  }),
                                ),
                                originatorName: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'The creator of the party who sets up the direct debit.',
                                    jsonSchemaExamples: ['Vodafone PLC'],
                                  }),
                                ),
                                originatorReference: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Set by party who sets up the direct debit.',
                                    jsonSchemaExamples: ['VODA-123456'],
                                  }),
                                ),
                              }).annotate({
                                description: 'Details of the direct debit (if applicable)',
                              }),
                            ),
                            eventUuid: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'An internal Fire reference for the transaction (UUID)',
                                jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                              }),
                            ),
                            feeAmount: Schema.optionalKey(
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
                                .annotate({
                                  description: 'The amount of the fee, if any.',
                                  jsonSchemaExamples: [0],
                                }),
                            ),
                            fxTradeDetails: Schema.optionalKey(
                              Schema.Struct({
                                buyAmount: Schema.optionalKey(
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
                                    .annotate({
                                      description: 'amount of buyCurrency being bought',
                                      jsonSchemaExamples: [359],
                                    }),
                                ),
                                buyCurrency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'currency which is being bought',
                                    jsonSchemaExamples: ['GBP'],
                                  }),
                                ),
                                fixedSide: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'type of trade - BUY or SELL',
                                    jsonSchemaExamples: ['SELL'],
                                  }),
                                ),
                                provider: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'The FX provider used to make the trade.',
                                    jsonSchemaExamples: ['TCC'],
                                  }),
                                ),
                                rate4d: Schema.optionalKey(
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
                                    .annotate({
                                      description: 'exchange rate',
                                      jsonSchemaExamples: [7180],
                                    }),
                                ),
                                sellAmount: Schema.optionalKey(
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
                                    .annotate({
                                      description: 'amount of sellCurrency being sold',
                                      jsonSchemaExamples: [500],
                                    }),
                                ),
                                sellCurrency: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'currency which is being sold',
                                    jsonSchemaExamples: ['EUR'],
                                  }),
                                ),
                              }).annotate({
                                description: 'Details of the FX trade (if applicable)',
                              }),
                            ),
                            ican: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                                  jsonSchemaExamples: [1951],
                                }),
                            ),
                            myRef: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The comment/reference on the transaction',
                                jsonSchemaExamples: ['Transfer to main account'],
                              }),
                            ),
                            paymentRequestPublicCode: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                                jsonSchemaExamples: ['1abcdefg'],
                              }),
                            ),
                            proprietarySchemeDetails: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  data: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                      jsonSchemaExamples: [
                                        'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                      ],
                                    }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                      jsonSchemaExamples: ['SCT'],
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'Extra details about the transaction based on the scheme used to make the payment.',
                              }),
                            ),
                            refId: Schema.optionalKey(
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
                                .annotate({
                                  description: 'The id of the transaction.',
                                  jsonSchemaExamples: [26774],
                                }),
                            ),
                            relatedParty: Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  account: Schema.optionalKey(
                                    Schema.Struct({
                                      accountNumber: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'the Account Number of the account.',
                                          jsonSchemaExamples: ['11111111'],
                                        }),
                                      ),
                                      alias: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the name the user gives to the account to help them identify it.',
                                          jsonSchemaExamples: ['Main Account'],
                                        }),
                                      ),
                                      bic: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the BIC of the account (provided if currency is EUR).',
                                          jsonSchemaExamples: ['CPAYIE2D'],
                                        }),
                                      ),
                                      iban: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the IBAN of the account (provided if currency is EUR).',
                                          jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                        }),
                                      ),
                                      id: Schema.optionalKey(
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
                                          .annotate({
                                            description:
                                              'identifier for the fire.com account (assigned by fire.com)',
                                            jsonSchemaExamples: [42],
                                          }),
                                      ),
                                      nsc: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'the Sort Code of the account.',
                                          jsonSchemaExamples: ['232221'],
                                        }),
                                      ),
                                    }),
                                  ),
                                  type: Schema.optionalKey(Schema.Literal('FIRE_ACCOUNT')),
                                }),
                                Schema.Struct({
                                  account: Schema.optionalKey(
                                    Schema.Struct({
                                      accountNumber: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'the Account Number of the account.',
                                          jsonSchemaExamples: ['11111111'],
                                        }),
                                      ),
                                      alias: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the name the user gives to the account to help them identify it.',
                                          jsonSchemaExamples: ['Main Account'],
                                        }),
                                      ),
                                      bic: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the BIC of the account (provided if currency is EUR).',
                                          jsonSchemaExamples: ['CPAYIE2D'],
                                        }),
                                      ),
                                      iban: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'the IBAN of the account (provided if currency is EUR).',
                                          jsonSchemaExamples: ['IE54CPAY99119911111111'],
                                        }),
                                      ),
                                      id: Schema.optionalKey(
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
                                      ),
                                      nsc: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'the Sort Code of the account.',
                                          jsonSchemaExamples: ['232221'],
                                        }),
                                      ),
                                    }),
                                  ),
                                  type: Schema.optionalKey(Schema.Literal('EXTERNAL_ACCOUNT')),
                                }),
                                Schema.Struct({
                                  account: Schema.optionalKey(
                                    Schema.Struct({
                                      accountNumber: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The account number of the Withdrawl account in reference',
                                          jsonSchemaExamples: ['00000000'],
                                        }),
                                      ),
                                      alias: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The Alias name of the Withdrawl account in reference',
                                          jsonSchemaExamples: ['Smyth and Co.'],
                                        }),
                                      ),
                                      bic: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The BIC of the Withdrawl account in reference',
                                          jsonSchemaExamples: ['CPAYIE2D'],
                                        }),
                                      ),
                                      iban: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The BIC of the Withdrawl account in reference',
                                          jsonSchemaExamples: ['IE76CPAY99119900000000'],
                                        }),
                                      ),
                                      id: Schema.optionalKey(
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
                                          .annotate({
                                            description:
                                              'The ID number of the Withdrawl account in reference',
                                            jsonSchemaExamples: [123],
                                          }),
                                      ),
                                      nsc: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                          jsonSchemaExamples: ['991199'],
                                        }),
                                      ),
                                    }),
                                  ),
                                  type: Schema.optionalKey(Schema.Literal('WITHDRAWAL_ACCOUNT')),
                                }),
                                Schema.Struct({
                                  cardMerchant: Schema.optionalKey(
                                    Schema.Struct({
                                      acquirerIdDe32: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: [6011329] }),
                                      ),
                                      additionalAmtDe54: Schema.optionalKey(Schema.String),
                                      additionalDataDe124: Schema.optionalKey(Schema.String),
                                      additionalDataDe48: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['010X610500000'],
                                        }),
                                      ),
                                      authCodeDe38: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['177449'] }),
                                      ),
                                      authorisedByGps: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                      ),
                                      avsResult: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['N'] }),
                                      ),
                                      billAmt: Schema.optionalKey(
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
                                          .annotate({ jsonSchemaExamples: [-1000] }),
                                      ),
                                      billCcy: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                      ),
                                      expiryDate: Schema.optionalKey(Schema.String),
                                      mccCode: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['5521'] }),
                                      ),
                                      merchIdDe42: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: [13152429] }),
                                      ),
                                      merchNameDe43: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['ABC Coffee Shop'],
                                        }),
                                      ),
                                      mtId: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['0100'] }),
                                      ),
                                      posDataDe22: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['051'] }),
                                      ),
                                      posDataDe61: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: [1000030037299999],
                                        }),
                                      ),
                                      posTermnlDe41: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['80266721'],
                                        }),
                                      ),
                                      procCode: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['000000'] }),
                                      ),
                                      recordDataDe120: Schema.optionalKey(Schema.String),
                                      respCodeDe39: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                      ),
                                      retRefNoDe37: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: [10900006720],
                                        }),
                                      ),
                                      statusCode: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['00'] }),
                                      ),
                                      token: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['976307363'],
                                        }),
                                      ),
                                      txnAmt4d: Schema.optionalKey(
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
                                          .annotate({ jsonSchemaExamples: [1000] }),
                                      ),
                                      txnCcy: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['978'] }),
                                      ),
                                      txnCtry: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['IRL'] }),
                                      ),
                                      txnDesc: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: ['ABC Coffee Shop'],
                                        }),
                                      ),
                                      txnStatCode: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                      ),
                                      txnType: Schema.optionalKey(
                                        Schema.String.annotate({ jsonSchemaExamples: ['A'] }),
                                      ),
                                    }),
                                  ),
                                  type: Schema.optionalKey(
                                    Schema.Literals(['CARD_MERCHANT', 'CARD_ATM']),
                                  ),
                                }),
                              ]).annotate({
                                description:
                                  'Details of the related third party involved in the transaction.',
                              }),
                            ),
                            taxAmount: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                                  jsonSchemaExamples: [0],
                                }),
                            ),
                            txnId: Schema.optionalKey(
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
                                .annotate({
                                  description:
                                    'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                                  jsonSchemaExamples: [30157],
                                }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                                jsonSchemaExamples: ['WITHDRAWAL'],
                              }),
                            ),
                            yourRef: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                                jsonSchemaExamples: ['From John Smith'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': { description: 'Access Token is Invalid or missing' },
        '403': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'List Card Transactions.',
      tags: ['Cards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'The cardid of the card to retrieve the associated transactions',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The number of records to return' }),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'The page of records to return' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/unblock',
    describeRoute({
      description:
        'Updates status of an existing card to unblock which means that transactions can be carried out with that card.',
      operationId: 'unblockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
      },
      summary: 'Unblock a card',
      tags: ['Cards'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'The cardid of the card to unblock' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits',
    describeRoute({
      description:
        'Retrieve all direct debit payments associated with a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_DIRECT_DEBITS\n',
      operationId: 'getDirectDebitsForMandateUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    directdebits: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amount: Schema.optionalKey(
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
                              .annotate({
                                description: 'Value of the payment',
                                jsonSchemaExamples: [100],
                              }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was created. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          directDebitReference: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The direct debit reference.',
                              jsonSchemaExamples: ['VODA-ABC453-1'],
                            }),
                          ),
                          directDebitUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The UUID for the direct debit payment',
                              jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                            }),
                          ),
                          isDDIC: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          mandateUUid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The UUID for the mandate',
                              jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                            }),
                          ),
                          originatorAlias: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The Alias of the party who sets up the direct debit.',
                              jsonSchemaExamples: ['Three'],
                            }),
                          ),
                          originatorName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The creator of the party who sets up the direct debit.',
                              jsonSchemaExamples: ['Vodafone PLC'],
                            }),
                          ),
                          originatorReference: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Set by party who sets up the direct debit.',
                              jsonSchemaExamples: ['VODA-123456'],
                            }),
                          ),
                          schemeRejectReason: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Reason why rejected',
                              jsonSchemaExamples: ['eg. Instruction cancelled by payer'],
                            }),
                          ),
                          schemeRejectReasonCode: Schema.optionalKey(
                            Schema.Literals([
                              '0',
                              '1',
                              '2',
                              '3',
                              '4',
                              '5',
                              '6',
                              '7',
                              '8',
                              '9',
                              'A',
                              'B',
                            ]).annotate({
                              description:
                                'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                              jsonSchemaExamples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'RECIEVED',
                              'REJECT_REQUESTED',
                              'REJECT_READY_FOR_PROCESSING',
                              'REJECT_RECORD_IN_PROGRESS',
                              'REJECT_RECORDED',
                              'REJECT_FILE_CREATED',
                              'REJECT_FILE_SENT',
                              'COLLECTED',
                              'REFUND_REQUESTED',
                              'REFUND_RECORD_IN_PROGRESS',
                              'REFUND_RECORDED',
                              'REFUND_FILE_CREATED',
                              'REFUND_FILE_SENT',
                            ]).annotate({
                              description:
                                "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                              jsonSchemaExamples: ['RECIEVED'],
                            }),
                          ),
                          targetIcan: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'The ican of your fire account that the money was taken from',
                                jsonSchemaExamples: [42],
                              }),
                          ),
                          targetPayeeId: Schema.optionalKey(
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
                              .annotate({
                                description: 'The payee that was created when the DD was processed',
                                jsonSchemaExamples: [12],
                              }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'FIRST_COLLECTION',
                              'ONGOING_COLLECTION',
                              'REPRESENTED_COLLECTION',
                              'FINAL_COLLECTION',
                            ]).annotate({
                              description: 'The type of the direct debit.',
                              jsonSchemaExamples: ['FIRST_COLLECTION'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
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
                        .annotate({
                          description: 'Number of direct debits found',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve all direct debit payments associated with a direct debit mandate.',
        },
      },
      summary: 'Get all DD payments associated with a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ mandateUuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    describeRoute({
      description:
        'Retrieve all details of a single direct debit collection/payment, whether successful or not.\nThe permision needed to access this endpoint is **PERM_BUSINESS_GET_DIRECT_DEBIT**\n',
      operationId: 'getDirectDebitByUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    amount: Schema.optionalKey(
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
                        .annotate({
                          description: 'Value of the payment',
                          jsonSchemaExamples: [100],
                        }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['EUR', 'GBP']).annotate({
                            description:
                              'The three letter code for the currency - either `EUR` or `GBP`.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the currency',
                            jsonSchemaExamples: ['Euro'],
                          }),
                        ),
                      }).annotate({ description: 'The currency.' }),
                    ),
                    dateCreated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was created. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    directDebitReference: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The direct debit reference.',
                        jsonSchemaExamples: ['VODA-ABC453-1'],
                      }),
                    ),
                    directDebitUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The UUID for the direct debit payment',
                        jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                      }),
                    ),
                    isDDIC: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    lastUpdated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    mandateUUid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The UUID for the mandate',
                        jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                      }),
                    ),
                    originatorAlias: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The Alias of the party who sets up the direct debit.',
                        jsonSchemaExamples: ['Three'],
                      }),
                    ),
                    originatorName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The creator of the party who sets up the direct debit.',
                        jsonSchemaExamples: ['Vodafone PLC'],
                      }),
                    ),
                    originatorReference: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Set by party who sets up the direct debit.',
                        jsonSchemaExamples: ['VODA-123456'],
                      }),
                    ),
                    schemeRejectReason: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Reason why rejected',
                        jsonSchemaExamples: ['eg. Instruction cancelled by payer'],
                      }),
                    ),
                    schemeRejectReasonCode: Schema.optionalKey(
                      Schema.Literals([
                        '0',
                        '1',
                        '2',
                        '3',
                        '4',
                        '5',
                        '6',
                        '7',
                        '8',
                        '9',
                        'A',
                        'B',
                      ]).annotate({
                        description:
                          'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                        jsonSchemaExamples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'RECIEVED',
                        'REJECT_REQUESTED',
                        'REJECT_READY_FOR_PROCESSING',
                        'REJECT_RECORD_IN_PROGRESS',
                        'REJECT_RECORDED',
                        'REJECT_FILE_CREATED',
                        'REJECT_FILE_SENT',
                        'COLLECTED',
                        'REFUND_REQUESTED',
                        'REFUND_RECORD_IN_PROGRESS',
                        'REFUND_RECORDED',
                        'REFUND_FILE_CREATED',
                        'REFUND_FILE_SENT',
                      ]).annotate({
                        description:
                          "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                        jsonSchemaExamples: ['RECIEVED'],
                      }),
                    ),
                    targetIcan: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'The ican of your fire account that the money was taken from',
                          jsonSchemaExamples: [42],
                        }),
                    ),
                    targetPayeeId: Schema.optionalKey(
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
                        .annotate({
                          description: 'The payee that was created when the DD was processed',
                          jsonSchemaExamples: [12],
                        }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'FIRST_COLLECTION',
                        'ONGOING_COLLECTION',
                        'REPRESENTED_COLLECTION',
                        'FINAL_COLLECTION',
                      ]).annotate({
                        description: 'The type of the direct debit.',
                        jsonSchemaExamples: ['FIRST_COLLECTION'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve all details of a single direct debit collection/payment',
        },
      },
      summary: 'Get the details of a direct debit',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    describeRoute({
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED.\nPermission name PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT\n',
      operationId: 'rejectDirectDebit',
      responses: { '204': { description: '204 no content' } },
      summary: 'Reject a direct debit payment',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates',
    describeRoute({
      description: 'The permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATES\n',
      operationId: 'getDirectDebitMandates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mandates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          alias: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The name of the alias',
                              jsonSchemaExamples: ['Vodaphone'],
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          dateCancelled: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          dateCompleted: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was created. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          fireRejectionReason: Schema.optionalKey(
                            Schema.Literals([
                              'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
                              'DDIC',
                              'ACCOUNT_NOT_FOUND',
                              'ACCOUNT_NOT_LIVE',
                              'CUSTOMER_NOT_FOUND',
                              'BUSINESS_NOT_LIVE',
                              'BUSINESS_NOT_FULL',
                              'PERSONAL_USER_NOT_LIVE',
                              'PERSONAL_USER_NOT_FULL',
                              'MANDATE_ALREADY_EXISTS',
                              'MANDATE_WITH_DIFERENT_ACCOUNT',
                              'NULL_MANDATE_REFERENCE',
                              'INVALID_ACCOUNT_CURRENCY',
                              'INVALID_MANDATE_REFERENCE',
                              'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
                              'CUSTOMER_ACCOUNT_CLOSED',
                              'CUSTOMER_DECEASED',
                              'ACCOUNT_TRANSFERRED',
                              'MANDATE_NOT_FOUND',
                              'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
                              'INVALID_ACCOUNT_TYPE',
                              'MANDATE_EXPIRED',
                              'MANDATE_CANCELLED',
                              'REQUESTED_BY_CUSTOMER',
                            ]).annotate({
                              description: 'Rejection reason if transaction is rejected',
                              jsonSchemaExamples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
                            }),
                          ),
                          lastUpdated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          latestDirectDebitAmount: Schema.optionalKey(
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
                              .annotate({
                                description: 'The value of largest direct debit collected',
                                jsonSchemaExamples: [2],
                              }),
                          ),
                          latestDirectDebitDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date of latest direct debit collected',
                              jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          mandateReference: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'the reference of the mandate',
                              jsonSchemaExamples: ['CRZ-102190123'],
                            }),
                          ),
                          mandateUuid: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The UUID for the mandate',
                              jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                            }),
                          ),
                          numberOfDirectDebitCollected: Schema.optionalKey(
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
                              .annotate({
                                description: 'The number of direct debits collected',
                                jsonSchemaExamples: [2],
                              }),
                          ),
                          originatorAlias: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The name of the alias',
                              jsonSchemaExamples: ['Vodaphone PLC'],
                            }),
                          ),
                          originatorLogoUrlLarge: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Logo url from party who sets up the direct debit.',
                              jsonSchemaExamples: ['originatorLogoLarge'],
                            }),
                          ),
                          originatorLogoUrlSmall: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Logo url from party who sets up the direct debit.',
                              jsonSchemaExamples: ['originatorLogoSmall'],
                            }),
                          ),
                          originatorName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The creator of the party who sets up the direct debit.',
                              jsonSchemaExamples: ['Vodafone PLC'],
                            }),
                          ),
                          originatorReference: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Set by party who sets up the direct debit.',
                              jsonSchemaExamples: ['VODA-123456'],
                            }),
                          ),
                          schemeCancelReason: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Reason for cancelation',
                              jsonSchemaExamples: ['e.g. Instruction cancelled by payer'],
                            }),
                          ),
                          schemeCancelReasonCode: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                              jsonSchemaExamples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'CREATED',
                              'LIVE',
                              'REJECT_REQUESTED',
                              'REJECT_RECORD_IN_PROGRESS',
                              'REJECT_RECORDED',
                              'REJECT_FILE_CREATED',
                              'REJECT_FILE_SENT',
                              'CANCEL_REQUESTED',
                              'CANCEL_RECORD_IN_PROGRESS',
                              'CANCEL_RECORDED',
                              'CANCEL_FILE_CREATED',
                              'CANCEL_FILE_SENT',
                              'COMPLETE',
                              'DORMANT',
                            ]).annotate({
                              description:
                                "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                              jsonSchemaExamples: ['RECIEVED'],
                            }),
                          ),
                          targetIcan: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Identifier for the fire.com account (assigned by fire.com)',
                                jsonSchemaExamples: [1],
                              }),
                          ),
                          valueOfDirectDebitCollected: Schema.optionalKey(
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
                              .annotate({
                                description: 'The value of direct debits collected',
                                jsonSchemaExamples: [2],
                              }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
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
                        .annotate({
                          description: 'Number of direct debits found',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'List all direct debit mandates.',
        },
      },
      summary: 'List all direct debit mandates',
      tags: ['Direct Debits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      description:
        'Retrieve all details for a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATE\n',
      operationId: 'getMandate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    alias: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the alias',
                        jsonSchemaExamples: ['Vodaphone'],
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['EUR', 'GBP']).annotate({
                            description:
                              'The three letter code for the currency - either `EUR` or `GBP`.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the currency',
                            jsonSchemaExamples: ['Euro'],
                          }),
                        ),
                      }).annotate({ description: 'The currency.' }),
                    ),
                    dateCancelled: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    dateCompleted: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    dateCreated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was created. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    fireRejectionReason: Schema.optionalKey(
                      Schema.Literals([
                        'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
                        'DDIC',
                        'ACCOUNT_NOT_FOUND',
                        'ACCOUNT_NOT_LIVE',
                        'CUSTOMER_NOT_FOUND',
                        'BUSINESS_NOT_LIVE',
                        'BUSINESS_NOT_FULL',
                        'PERSONAL_USER_NOT_LIVE',
                        'PERSONAL_USER_NOT_FULL',
                        'MANDATE_ALREADY_EXISTS',
                        'MANDATE_WITH_DIFERENT_ACCOUNT',
                        'NULL_MANDATE_REFERENCE',
                        'INVALID_ACCOUNT_CURRENCY',
                        'INVALID_MANDATE_REFERENCE',
                        'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
                        'CUSTOMER_ACCOUNT_CLOSED',
                        'CUSTOMER_DECEASED',
                        'ACCOUNT_TRANSFERRED',
                        'MANDATE_NOT_FOUND',
                        'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
                        'INVALID_ACCOUNT_TYPE',
                        'MANDATE_EXPIRED',
                        'MANDATE_CANCELLED',
                        'REQUESTED_BY_CUSTOMER',
                      ]).annotate({
                        description: 'Rejection reason if transaction is rejected',
                        jsonSchemaExamples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
                      }),
                    ),
                    lastUpdated: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    latestDirectDebitAmount: Schema.optionalKey(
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
                        .annotate({
                          description: 'The value of largest direct debit collected',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    latestDirectDebitDate: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'The date of latest direct debit collected',
                        jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    mandateReference: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the reference of the mandate',
                        jsonSchemaExamples: ['CRZ-102190123'],
                      }),
                    ),
                    mandateUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The UUID for the mandate',
                        jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                      }),
                    ),
                    numberOfDirectDebitCollected: Schema.optionalKey(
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
                        .annotate({
                          description: 'The number of direct debits collected',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    originatorAlias: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The name of the alias',
                        jsonSchemaExamples: ['Vodaphone PLC'],
                      }),
                    ),
                    originatorLogoUrlLarge: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Logo url from party who sets up the direct debit.',
                        jsonSchemaExamples: ['originatorLogoLarge'],
                      }),
                    ),
                    originatorLogoUrlSmall: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Logo url from party who sets up the direct debit.',
                        jsonSchemaExamples: ['originatorLogoSmall'],
                      }),
                    ),
                    originatorName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The creator of the party who sets up the direct debit.',
                        jsonSchemaExamples: ['Vodafone PLC'],
                      }),
                    ),
                    originatorReference: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Set by party who sets up the direct debit.',
                        jsonSchemaExamples: ['VODA-123456'],
                      }),
                    ),
                    schemeCancelReason: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Reason for cancelation',
                        jsonSchemaExamples: ['e.g. Instruction cancelled by payer'],
                      }),
                    ),
                    schemeCancelReasonCode: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                        jsonSchemaExamples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'CREATED',
                        'LIVE',
                        'REJECT_REQUESTED',
                        'REJECT_RECORD_IN_PROGRESS',
                        'REJECT_RECORDED',
                        'REJECT_FILE_CREATED',
                        'REJECT_FILE_SENT',
                        'CANCEL_REQUESTED',
                        'CANCEL_RECORD_IN_PROGRESS',
                        'CANCEL_RECORDED',
                        'CANCEL_FILE_CREATED',
                        'CANCEL_FILE_SENT',
                        'COMPLETE',
                        'DORMANT',
                      ]).annotate({
                        description:
                          "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                        jsonSchemaExamples: ['RECIEVED'],
                      }),
                    ),
                    targetIcan: Schema.optionalKey(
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
                        .annotate({
                          description: 'Identifier for the fire.com account (assigned by fire.com)',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    valueOfDirectDebitCollected: Schema.optionalKey(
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
                        .annotate({
                          description: 'The value of direct debits collected',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve all details for a direct debit mandate.',
        },
      },
      summary: 'Get direct debit mandate details',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      description:
        'Update Direct Debit Mandate Alias\nThe permision needed to access this endpoint is PERM_BUSINESS_PUT_MANDATE\n',
      operationId: 'updateMandateAlias',
      responses: { '204': { description: '204 no content' } },
      summary: 'Update a direct debit mandate alias',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to update.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    describeRoute({
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_ACTIVATE\n',
      operationId: 'activateMandate',
      responses: { '204': { description: '204 no content' } },
      summary: 'Activate a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to activate.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    describeRoute({
      description:
        'This endpoint allows you to cancel a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_CANCEL\n',
      operationId: 'cancelMandateByUuid',
      responses: { '204': { description: '204 no content' } },
      summary: 'Cancel a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to cancel.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees',
    describeRoute({
      description:
        'Returns all your payee bank accounts. \n\nOrdered by payee name ascending. \n\nCan be paginated.\n',
      operationId: 'getPayees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fundingSources: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          accountHolderName: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The name on the payee bank account.',
                              jsonSchemaExamples: ['Joe Bloggs'],
                            }),
                          ),
                          accountName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The alias attributed to the payee, usually set by the user when creating the payee.',
                              jsonSchemaExamples: ['Joe'],
                            }),
                          ),
                          accountNumber: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The Account Number of the account if currency is GBP.',
                              jsonSchemaExamples: ['12345678'],
                            }),
                          ),
                          bic: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The BIC of the account if currency is EUR.',
                              jsonSchemaExamples: ['BOFIIE2DXXX'],
                            }),
                          ),
                          createdBy: Schema.optionalKey(
                            Schema.Literals([
                              'CUSTOMER',
                              'LODGEMENT',
                              'DIRECT DEBIT',
                              'OPEN BANKING',
                              'FIRE OPEN PAYMENT',
                              'FIRE DIRECT',
                            ]).annotate({
                              description: 'The creation source of the payee.',
                              jsonSchemaExamples: ['CUSTOMER'],
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals(['EUR', 'GBP']).annotate({
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The name of the currency',
                                  jsonSchemaExamples: ['Euro'],
                                }),
                              ),
                            }).annotate({ description: 'The currency.' }),
                          ),
                          dateCreated: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The date the payee was created. ISO Date Time.',
                              jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          iban: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The IBAN of the account if currency is EUR.',
                              jsonSchemaExamples: ['IE86BOFI90535211111111'],
                            }),
                          ),
                          id: Schema.optionalKey(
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
                              .annotate({
                                description:
                                  'Identifier for the fire.com payee bank account (assigned by fire.com).',
                                jsonSchemaExamples: [742],
                              }),
                          ),
                          nsc: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The Sort Code of the account if currency is GBP.',
                              jsonSchemaExamples: ['998822'],
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED']).annotate({
                              description:
                                "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
                              jsonSchemaExamples: ['LIVE'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The total number of payees in the list.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'An array of Payee Bank Accounts',
        },
      },
      summary: 'List all Payee Bank Accounts',
      tags: ['Payee Bank Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/paymentrequests',
    describeRoute({
      description:
        'Fire Open Payments is a feature of the fire.com business account that leverages Open Banking to allow your customers to pay you via bank transfer and to reconcile those payments as they are received into your fire.com GBP or EUR account.\n\nTo set up each Fire Open Payment you first need to create a payment request. This contains the details of the payment such as the amount, destination account, description as well as various other specific fields that you want to associate with the payment. The payment request is represented as a URL with a unique code which can then be incorporated into an eCommerce shopping cart as an alternative form of payment. For example, you can put “Pay by Bank” on your website along with “Pay by Card” and “Pay by PayPal”. It can also be distributed by a variety of means such as by email, SMS, WhatsApp, encoded as a QR code, NFC tag, etc.\n\nConsumers confirm the payment details such as the amount are correct, select their bank and authorise the payment. Payments can be made from all major UK banks.\n\nThe funds are settled into your fire.com account, fully reconciled, with your specified fields provided.\n\nThere are two implementation options you can use to display payment pages with Fire Open Payments.\n1. **Hosted Payment Pages:** fire.com hosts the payment pages - this option allows you to re-direct your customer to the hosted fire.com payment pages displaying the payment details confirmation, bank selection, consent and response pages.\n2. **Integrated Payment Pages:** You host the payments page yourself - this option allows you to have control of the UI and UX for displaying the payment details confirmation, bank selection and response pages. Once the response is received, fire.com can re-direct the payer back to your website.\n\n## Hosted Payment Pages Option\n![Image](https://fire.com/docs/images/fop-hosted-flow.png)\n\nThe payer is brought through 5 stages to complete the payment:\n1. **View Payment Details page:** The payer must first be clear on the amount of the payment, who they are paying and the reason for the payment.\n2. **Select Bank / Account Provider page:** The payer then selects their bank. Again this step is offered as part of the fire.com payment UI.\n3. **Consent page:**  The payer must provide consent to the PISP (fire.com) prior to authorising the payment. This is a regulatory requirement, this page must be hosted by fire.com.\n4. **Authenticate and Authorise Payment:** The payer will be redirected to their bank’s online site or mobile banking app. After authenticating, the details of the payment will be displayed, and the payer will authorise the payment.\n5. **Response page:** It is a regulatory requirement that the PISP (fire.com) display the results of the payment and provide the same information that would be provided if the payer had made the payment via their banking application. fire.com must display this page, before optionally redirecting the payer back to your website.\n\nTo implement the hosted Fire Open Payments option you need to do the following:\n1. You can create a new Fire Open Payment request either within Firework Online or via the API.\n2. Create your new API application with the appropriate permissions required in Firework Online, as outlined in the “Authentication” steps. The permissions needed are:\n    - “Create a Payment Request”\n    - “Get Payment Details”\n\n3. Use the Refresh Token, Client ID and Client Key to create an access token as outlined in the “Authentication” steps.\n4. On your website, create a “Pay by Bank” button alongside your other available payment methods, such as Cards and PayPal.\n5. After the user clicks on “Pay by Bank”, you need to create a new Fire Open Payment request as outlined in the “Create a Fire Open Payment” steps. The Create a Fire Open Payment request endpoint returns a unique code for the payment request.\n6. Create a URL using the code returned in this format: `https://payments.fire.com/{code}` and redirect your customer to this page.\n7. fire.com will host all the pages that the customer needs to review and authorise the payment. fire.com will will return the paymentUUID of the successful or failed transaction to the returnUrl that you supplied when creating the Fire Open Payment request. fire.com can also optionally send a “webhook” to your website notifying you of the transaction’s outcome.\n8. Once fire.com responds with the paymentUUID and/or the webhook to your website, you need to call the “Get Payment Details” endpoint to get the details of the transaction. This will let you know whether the transaction was successful or not. You can set up the “Payment Request Payment Authorised” webhook to notify you once the payment is authorised or cancelled.\n9. The funds will be received into your GBP or EUR account. Funding will typically be within 6 business hours.\n\nOnce the code is returned the payment can be viewed and paid by going to the following URL: `https://payments.fire.com/{code}`\n\nThis request creates a new Fire Open Payment Payment. A code is returned that can be shared to your customers as a URL by any channel you wish.\nYou will need to enable the `PERM_BUSINESS_POST_PAYMENT_REQUEST` permission to use this endpoint.\n',
      operationId: 'newPaymentRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length === 8, {
                          expected: 'a string of 8 characters',
                        }),
                      ).annotate({
                        description:
                          'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
                        jsonSchemaExamples: ['1234abcd'],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literal('OTHER').annotate({
                        description: 'The type of Fire Open Payment that was created.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Payment Request created successfully',
        },
      },
      summary: 'Create a Fire Open Payment request',
      tags: ['Open Banking'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additionalFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
              jsonSchemaExamples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
            }),
          ),
          amount: Schema.optionalKey(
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
              .annotate({
                description:
                  'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                jsonSchemaExamples: [1000],
              }),
          ),
          collectFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
              jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
            }),
          ),
          currency: Schema.Literals(['EUR', 'GBP']).annotate({
            description:
              'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
          }),
          description: Schema.String.annotate({
            description:
              'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
            jsonSchemaExamples: ['Gym Fees Oct 2020'],
          }),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the expiry of the payment request. After this time, the payment cannot be paid.',
              jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
            }),
          ),
          icanTo: Schema.Union([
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
            .annotate({
              description:
                'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
              jsonSchemaExamples: [42],
            }),
          mandatoryFields: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
              jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
            }),
          ),
          maxNumberPayments: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
              jsonSchemaExamples: [1],
            }),
          ),
          myRef: Schema.String.annotate({
            description: 'An internal description of the request.',
            jsonSchemaExamples: ['Fees'],
          }),
          orderDetails: Schema.optionalKey(
            Schema.Struct({
              comment1: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'This is your own comment for the transaction.',
                  jsonSchemaExamples: ['Additional comments about the transaction'],
                }),
              ),
              comment2: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'This is your own comment for the transaction.',
                  jsonSchemaExamples: ['Additional comments about the transaction'],
                }),
              ),
              customerNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store a customer number for the transaction (for example).',
                  jsonSchemaExamples: ['123645'],
                }),
              ),
              deliveryAddressLine1: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The first line of the delivery address.',
                  jsonSchemaExamples: ['12 The Street'],
                }),
              ),
              deliveryAddressLine2: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The second line of the delivery address.',
                  jsonSchemaExamples: ['The Way'],
                }),
              ),
              deliveryCity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery address city',
                  jsonSchemaExamples: ['London'],
                }),
              ),
              deliveryCountry: Schema.optionalKey(
                Schema.String.annotate({
                  description: '2-digit code for the country',
                  jsonSchemaExamples: ['GB'],
                }),
              ),
              deliveryPostCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Delivery address post code',
                  jsonSchemaExamples: ['EC15155'],
                }),
              ),
              merchantCustomerIdentification: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'This is a reference you use to uniquely identify each of your customers.',
                  jsonSchemaExamples: [8303863544],
                }),
              ),
              merchantNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Your Merchant Number (if applicable).',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              orderId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                  jsonSchemaExamples: ['6c28a47d-4502-4111'],
                }),
              ),
              productId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store a product id for the transaction (for example).',
                  jsonSchemaExamples: ['ZFDAA-1221'],
                }),
              ),
              variableReference: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Use this field to store any other reference for the transaction (for example, a phone number).',
                  jsonSchemaExamples: ['John Doe'],
                }),
              ),
            }),
          ),
          returnUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
              jsonSchemaExamples: ['https://example.com/callback'],
            }),
          ),
          type: Schema.Literal('OTHER').annotate({
            description: 'The type of Fire Open Payment that was created',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
    describeRoute({
      description:
        'Returns the details of a specific payment.\n\nAs the customer goes through the process of making the payment the status of the payment will change.\n\n* `AWAITING_AUTHORISATION` -This is the initial status of all your payments.\n* `AUTHORISED` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts such as charities require dual authorisation.\n* `NOT_AUTHORISED` - Either your customer clicked on cancel or the payment was rejected by their ASPSP / bank.\n* `PENDING` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank but the bank may want to carry out another check before funding the transaction.\n* `PAID` - Funds were received into your fire.com GBP or EUR account from your customer’s ASPSP / bank.\n\n\nYou will need to enable the `PERM_BUSINESS_GET_PAYMENT` permission to use this endpoint.\n',
      operationId: 'getPaymentDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    additionalFields: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
                        jsonSchemaExamples: [
                          'ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2',
                        ],
                      }),
                    ),
                    amount: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                          jsonSchemaExamples: [1000],
                        }),
                    ),
                    collectFields: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
                        jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
                      }),
                    ),
                    currency: Schema.optionalKey(
                      Schema.Struct({
                        code: Schema.optionalKey(
                          Schema.Literals(['EUR', 'GBP']).annotate({
                            description:
                              'The three letter code for the currency - either `EUR` or `GBP`.',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The name of the currency',
                            jsonSchemaExamples: ['Euro'],
                          }),
                        ),
                      }).annotate({ description: 'The currency.' }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
                        jsonSchemaExamples: ['Gym Fees Oct 2020'],
                      }),
                    ),
                    expiry: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
                        jsonSchemaExamples: ['2024-10-22T07:48:56.460Z'],
                      }),
                    ),
                    icanTo: Schema.optionalKey(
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
                        .annotate({
                          description:
                            'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
                          jsonSchemaExamples: [42],
                        }),
                    ),
                    mandatoryFields: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
                        jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
                      }),
                    ),
                    maxNumberPayments: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    myRef: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'An internal description of the request.',
                        jsonSchemaExamples: ['Fees'],
                      }),
                    ),
                    orderDetails: Schema.optionalKey(
                      Schema.Struct({
                        comment1: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'This is your own comment for the transaction.',
                            jsonSchemaExamples: ['Additional comments about the transaction'],
                          }),
                        ),
                        comment2: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'This is your own comment for the transaction.',
                            jsonSchemaExamples: ['Additional comments about the transaction'],
                          }),
                        ),
                        customerNumber: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Use this field to store a customer number for the transaction (for example).',
                            jsonSchemaExamples: ['123645'],
                          }),
                        ),
                        deliveryAddressLine1: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The first line of the delivery address.',
                            jsonSchemaExamples: ['12 The Street'],
                          }),
                        ),
                        deliveryAddressLine2: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The second line of the delivery address.',
                            jsonSchemaExamples: ['The Way'],
                          }),
                        ),
                        deliveryCity: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Delivery address city',
                            jsonSchemaExamples: ['London'],
                          }),
                        ),
                        deliveryCountry: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '2-digit code for the country',
                            jsonSchemaExamples: ['GB'],
                          }),
                        ),
                        deliveryPostCode: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Delivery address post code',
                            jsonSchemaExamples: ['EC15155'],
                          }),
                        ),
                        merchantCustomerIdentification: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'This is a reference you use to uniquely identify each of your customers.',
                            jsonSchemaExamples: [8303863544],
                          }),
                        ),
                        merchantNumber: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Your Merchant Number (if applicable).',
                            jsonSchemaExamples: ['1234567'],
                          }),
                        ),
                        orderId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                            jsonSchemaExamples: ['6c28a47d-4502-4111'],
                          }),
                        ),
                        productId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Use this field to store a product id for the transaction (for example).',
                            jsonSchemaExamples: ['ZFDAA-1221'],
                          }),
                        ),
                        variableReference: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Use this field to store any other reference for the transaction (for example, a phone number).',
                            jsonSchemaExamples: ['John Doe'],
                          }),
                        ),
                      }),
                    ),
                    paymentRequestCode: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length === 8, {
                          expected: 'a string of 8 characters',
                        }),
                      ).annotate({
                        description:
                          'The code that was returned when you created the payment request.',
                        jsonSchemaExamples: ['1234abcd'],
                      }),
                    ),
                    paymentUuid: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A unique id for the transaction.',
                        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    returnUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
                        jsonSchemaExamples: ['https://example.com/callback'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'AWAITING_AUTHORISATION',
                        'AUTHORISED',
                        'AWAITING_MULTI_AUTHORISATION',
                        'NOT_AUTHORISED',
                        'PAID',
                        'REJECTED',
                        'ACCEPTED',
                        'RECEIVED',
                      ]).annotate({ description: 'The status of the transaction' }),
                    ),
                    transactionType: Schema.optionalKey(
                      Schema.Literals(['REFUND_REQUEST', 'PAYMENT']).annotate({
                        description: 'The type of payment request payment',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literal('OTHER').annotate({
                        description: 'The type of Fire Open Payment that was created',
                      }),
                    ),
                    webhookUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A URL to be called in the background with the details of the payment after the payment is complete',
                        jsonSchemaExamples: ['https://example.com/webhook'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'The Payment Request details object',
        },
      },
      summary: 'Get Payment Details',
      tags: ['Open Banking'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentUuid: Schema.String.annotate({
            description: 'The unique id for the transaction.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/:userId',
    describeRoute({
      description: 'You can retrieve the details of a specific fire.com user',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    emailAddress: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'email address for user',
                        jsonSchemaExamples: ['user@example.com'],
                      }),
                    ),
                    firstName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User first name',
                        jsonSchemaExamples: ['Colm'],
                      }),
                    ),
                    id: Schema.optionalKey(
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
                        .annotate({
                          description: 'The User ID for this User',
                          jsonSchemaExamples: [14059],
                        }),
                    ),
                    lastName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User second name',
                        jsonSchemaExamples: ['User'],
                      }),
                    ),
                    lastlogin: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Timestamp on when user last logged in.',
                        jsonSchemaExamples: ['2012-01-20T11:21:35.000Z'],
                      }),
                    ),
                    mobileApplicationDetails: Schema.optionalKey(
                      Schema.Struct({
                        OS: Schema.optionalKey(
                          Schema.Literals(['Android', 'IOS', 'OTHER']).annotate({
                            description: 'Operating system of device.',
                          }),
                        ),
                        businessUserId: Schema.optionalKey(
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
                            .annotate({
                              description: 'Business user ID',
                              jsonSchemaExamples: ['14059'],
                            }),
                        ),
                        clientID: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Client ID of user.',
                            jsonSchemaExamples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
                          }),
                        ),
                        deviceName: Schema.optionalKey(
                          Schema.Literals(['iPhone', 'Android', 'Other']).annotate({
                            description: 'type of device.',
                          }),
                        ),
                        deviceOSVersion: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'OS version for device.',
                            jsonSchemaExamples: ['14.4'],
                          }),
                        ),
                        mobileApplicationId: Schema.optionalKey(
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
                            .annotate({
                              description: 'Mobile application id for user.',
                              jsonSchemaExamples: ['18967'],
                            }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT']).annotate({
                            description: 'Status of user',
                          }),
                        ),
                      }),
                    ),
                    mobileNumber: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'User mobile number',
                        jsonSchemaExamples: ['+353871234567'],
                      }),
                    ),
                    role: Schema.optionalKey(
                      Schema.Literals(['ADMIN', 'FULL_USER', 'READ_ONLY', 'CARD_ONLY']).annotate({
                        description: 'User role',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Literals([
                        'LIVE',
                        'CLOSED',
                        'FROZEN',
                        'INVITE_SENT',
                        'SMS_CODE_SENT',
                      ]).annotate({ description: 'Status of user' }),
                    ),
                    userCvl: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Users Cvl type ID (shows up when status is LIVE)',
                        jsonSchemaExamples: ['FULL'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Unique information about a User.',
        },
      },
      summary: 'Returns details of a specific fire.com user.',
      tags: ['Users'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    describeRoute({
      description: 'You can retrieve the details of all fire.com users on your acount.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      emailAddress: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'email address for user',
                          jsonSchemaExamples: ['user@example.com'],
                        }),
                      ),
                      firstName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'User first name',
                          jsonSchemaExamples: ['Colm'],
                        }),
                      ),
                      id: Schema.optionalKey(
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
                          .annotate({
                            description: 'The User ID for this User',
                            jsonSchemaExamples: [14059],
                          }),
                      ),
                      lastName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'User second name',
                          jsonSchemaExamples: ['User'],
                        }),
                      ),
                      lastlogin: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Timestamp on when user last logged in.',
                          jsonSchemaExamples: ['2012-01-20T11:21:35.000Z'],
                        }),
                      ),
                      mobileApplicationDetails: Schema.optionalKey(
                        Schema.Struct({
                          OS: Schema.optionalKey(
                            Schema.Literals(['Android', 'IOS', 'OTHER']).annotate({
                              description: 'Operating system of device.',
                            }),
                          ),
                          businessUserId: Schema.optionalKey(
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
                              .annotate({
                                description: 'Business user ID',
                                jsonSchemaExamples: ['14059'],
                              }),
                          ),
                          clientID: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Client ID of user.',
                              jsonSchemaExamples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
                            }),
                          ),
                          deviceName: Schema.optionalKey(
                            Schema.Literals(['iPhone', 'Android', 'Other']).annotate({
                              description: 'type of device.',
                            }),
                          ),
                          deviceOSVersion: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'OS version for device.',
                              jsonSchemaExamples: ['14.4'],
                            }),
                          ),
                          mobileApplicationId: Schema.optionalKey(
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
                              .annotate({
                                description: 'Mobile application id for user.',
                                jsonSchemaExamples: ['18967'],
                              }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT']).annotate({
                              description: 'Status of user',
                            }),
                          ),
                        }),
                      ),
                      mobileNumber: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'User mobile number',
                          jsonSchemaExamples: ['+353871234567'],
                        }),
                      ),
                      role: Schema.optionalKey(
                        Schema.Literals(['ADMIN', 'FULL_USER', 'READ_ONLY', 'CARD_ONLY']).annotate({
                          description: 'User role',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'LIVE',
                          'CLOSED',
                          'FROZEN',
                          'INVITE_SENT',
                          'SMS_CODE_SENT',
                        ]).annotate({ description: 'Status of user' }),
                      ),
                      userCvl: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Users Cvl type ID (shows up when status is LIVE)',
                          jsonSchemaExamples: ['FULL'],
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'List of all Users.',
        },
      },
      summary: 'Returns list of all users on your fire.com account',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
