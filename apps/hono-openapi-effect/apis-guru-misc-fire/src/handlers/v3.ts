import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  describeRoute({
    description:
      'Retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages.\n',
    operationId: 'getTransactionsByIdv3',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  content: Schema.optionalKey(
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
                          }).annotate({ description: 'Details of the card used (if applicable)' }),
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
                                description: 'The Alias of the party who sets up the direct debit.',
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
                                      description: 'The BIC of the Withdrawl account in reference',
                                      jsonSchemaExamples: ['CPAYIE2D'],
                                    }),
                                  ),
                                  iban: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The BIC of the Withdrawl account in reference',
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
                  links: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        href: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                            jsonSchemaExamples: ['The URL of the linked page'],
                          }),
                        ),
                        rel: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The relationship of this link to the current object - self, next, prev page.',
                            jsonSchemaExamples: ['self'],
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
    summary: 'List transactions for an account (v3)',
    tags: ['Transactions'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ican: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The ican of the account to retrieve' }),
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
          ).annotate({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
          }),
        ),
        dateRangeFrom: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range start date.',
          }),
        ),
        dateRangeTo: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({
            description: 'A millisecond epoch time specifying the date range end date.',
          }),
        ),
        startAfter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
