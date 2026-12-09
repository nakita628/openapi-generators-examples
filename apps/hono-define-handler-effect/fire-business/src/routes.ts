import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CurrencySchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The three letter code for the currency.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the currency',
      jsonSchemaExamples: ['Euro'],
    }),
  ),
}).annotate({ description: 'The currency.' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const AccountSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'identifier for the fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [42],
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the name the user gives to the account to help them identify it.',
      jsonSchemaExamples: ['Main Account'],
    }),
  ),
  colour: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal Use',
      jsonSchemaExamples: ['ORANGE'],
      jsonSchemaDeprecated: true,
    }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        jsonSchemaExamples: [23950],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'BREXIT_MIGRATED']).annotate({
      description:
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
    }),
  ),
  cbic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the BIC of the account (provided if currency is EUR).',
      jsonSchemaExamples: ['CPAYIE2D'],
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
  ccan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the Account Number of the account.',
      jsonSchemaExamples: ['11111111'],
    }),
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
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const NewAccountSchema = Schema.Struct({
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
    Schema.Literals(['EUR', 'GBP']).annotate({ description: 'The currency of the new account' }),
  ),
  acceptFeesAndCharges: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'a field to indicate you accept the fee for a new account',
    }),
  ),
})

export type NewAccount = Schema.Schema.Type<typeof NewAccountSchema>

export const RelatedCardSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  provider: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  maskedPan: Schema.optionalKey(Schema.String),
  embossCardName: Schema.optionalKey(Schema.String),
  embossBusinessName: Schema.optionalKey(Schema.String),
  expiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Details of the card used (if applicable)' })

export type RelatedCard = Schema.Schema.Type<typeof RelatedCardSchema>

export const FxTradeSchema = Schema.Struct({
  buyCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'currency which is being bought',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  sellCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'currency which is being sold',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  fixedSide: Schema.optionalKey(
    Schema.String.annotate({
      description: 'type of trade - BUY or SELL',
      jsonSchemaExamples: ['SELL'],
    }),
  ),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'amount of buyCurrency being bought', jsonSchemaExamples: [359] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'amount of sellCurrency being sold', jsonSchemaExamples: [500] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'exchange rate', jsonSchemaExamples: [7180] }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FX provider used to make the trade.',
      jsonSchemaExamples: ['TCC'],
    }),
  ),
}).annotate({ description: 'Details of the FX trade (if applicable)' })

export type FxTrade = Schema.Schema.Type<typeof FxTradeSchema>

export const BatchItemDetailsSchema = Schema.Struct({
  batchPublicUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for this batch.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  batchItemPublicUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for this item in the batch.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  batchName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The optional name given to the batch at creation time.',
      jsonSchemaExamples: ['Payroll 2022-11'],
    }),
  ),
  jobNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The optional job number given to the batch to link it to your own system.',
      jsonSchemaExamples: ['2018-01-PR'],
    }),
  ),
}).annotate({ description: 'Details of the batch run if this transaction was part of a batch.' })

export type BatchItemDetails = Schema.Schema.Type<typeof BatchItemDetailsSchema>

export const DirectDebitDetailsSchema = Schema.Struct({
  directDebitUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the direct debit payment',
      jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
    }),
  ),
  mandateUUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the mandate',
      jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
    }),
  ),
  originatorReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set by party who sets up the direct debit.',
      jsonSchemaExamples: ['VODA-123456'],
    }),
  ),
  originatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creator of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Vodafone PLC'],
    }),
  ),
  originatorAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Alias of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Three'],
    }),
  ),
  directDebitReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The direct debit reference.',
      jsonSchemaExamples: ['VODA-ABC453-1'],
    }),
  ),
  originatorLogoUrlSmall: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL pointing to a small version of the Originator Logo (if available)',
      jsonSchemaExamples: [
        'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
      ],
    }),
  ),
  originatorLogoUrlLarge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL pointing to a large version of the Originator Logo (if available)',
      jsonSchemaExamples: [
        'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
      ],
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
}).annotate({ description: 'Details of the direct debit (if applicable)' })

export type DirectDebitDetails = Schema.Schema.Type<typeof DirectDebitDetailsSchema>

export const ProprietarySchemeDetailsSchema = Schema.Array(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
        jsonSchemaExamples: ['SCT'],
      }),
    ),
    data: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
        jsonSchemaExamples: [
          'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
        ],
      }),
    ),
  }),
).annotate({
  description: 'Extra details about the transaction based on the scheme used to make the payment.',
})

export type ProprietarySchemeDetails = Schema.Schema.Type<typeof ProprietarySchemeDetailsSchema>

export const RelatedPartyFireAccountSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('FIRE_ACCOUNT')),
  account: Schema.optionalKey(
    Schema.Struct({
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
            description: 'identifier for the fire.com account (assigned by fire.com)',
            jsonSchemaExamples: [42],
          }),
      ),
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the name the user gives to the account to help them identify it.',
          jsonSchemaExamples: ['Main Account'],
        }),
      ),
      bic: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the BIC of the account (provided if currency is EUR).',
          jsonSchemaExamples: ['CPAYIE2D'],
        }),
      ),
      iban: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the IBAN of the account (provided if currency is EUR).',
          jsonSchemaExamples: ['IE54CPAY99119911111111'],
        }),
      ),
      nsc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the Sort Code of the account.',
          jsonSchemaExamples: ['232221'],
        }),
      ),
      accountNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the Account Number of the account.',
          jsonSchemaExamples: ['11111111'],
        }),
      ),
    }),
  ),
})

export type RelatedPartyFireAccount = Schema.Schema.Type<typeof RelatedPartyFireAccountSchema>

export const RelatedPartyExternalAccountSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('EXTERNAL_ACCOUNT')),
  account: Schema.optionalKey(
    Schema.Struct({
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
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the name the user gives to the account to help them identify it.',
          jsonSchemaExamples: ['Main Account'],
        }),
      ),
      nsc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the Sort Code of the account.',
          jsonSchemaExamples: ['232221'],
        }),
      ),
      accountNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the Account Number of the account.',
          jsonSchemaExamples: ['11111111'],
        }),
      ),
      bic: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the BIC of the account (provided if currency is EUR).',
          jsonSchemaExamples: ['CPAYIE2D'],
        }),
      ),
      iban: Schema.optionalKey(
        Schema.String.annotate({
          description: 'the IBAN of the account (provided if currency is EUR).',
          jsonSchemaExamples: ['IE54CPAY99119911111111'],
        }),
      ),
    }),
  ),
})

export type RelatedPartyExternalAccount = Schema.Schema.Type<
  typeof RelatedPartyExternalAccountSchema
>

export const RelatedPartyPayeeSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('WITHDRAWAL_ACCOUNT')),
  account: Schema.optionalKey(
    Schema.Struct({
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
          .annotate({ description: 'The ID of the payee.', jsonSchemaExamples: [123] }),
      ),
      alias: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the payee.',
          jsonSchemaExamples: ['Smyth and Co.'],
        }),
      ),
      nsc: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The sort code of the payee (for GBP payments)',
          jsonSchemaExamples: ['991199'],
        }),
      ),
      accountNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The account number of the payee (for GBP payments)',
          jsonSchemaExamples: ['00000000'],
        }),
      ),
      bic: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The BIC of the payee (for EUR payments)',
          jsonSchemaExamples: ['CPAYIE2D'],
        }),
      ),
      iban: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The IBAN of the payee (for EUR payments)',
          jsonSchemaExamples: ['IE76CPAY99119900000000'],
        }),
      ),
    }),
  ),
})

export type RelatedPartyPayee = Schema.Schema.Type<typeof RelatedPartyPayeeSchema>

export const RelatedPartyCardPaymentSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literals(['CARD_MERCHANT', 'CARD_ATM'])),
  cardMerchant: Schema.optionalKey(
    Schema.Struct({
      acquirerIdDe32: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [6011329] })),
      additionalAmtDe54: Schema.optionalKey(Schema.String),
      authCodeDe38: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['177449'] })),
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
      billCcy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['978'] })),
      expiryDate: Schema.optionalKey(Schema.String),
      mccCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5521'] })),
      merchIdDe42: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [13152429] })),
      merchNameDe43: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ABC Coffee Shop'] }),
      ),
      posDataDe61: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: [1000030037299999] }),
      ),
      posTermnlDe41: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['80266721'] }),
      ),
      posDataDe22: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['051'] })),
      procCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['000000'] })),
      respCodeDe39: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
      retRefNoDe37: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: [10900006720] }),
      ),
      statusCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00'] })),
      token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['976307363'] })),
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
      txnCcy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['978'] })),
      txnCtry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['IRL'] })),
      txnDesc: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ABC Coffee Shop'] }),
      ),
      txnStatCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A'] })),
      txnType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['A'] })),
      additionalDataDe48: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['010X610500000'] }),
      ),
      authorisedByGps: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N'] })),
      avsResult: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['N'] })),
      mtId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0100'] })),
      recordDataDe120: Schema.optionalKey(Schema.String),
      additionalDataDe124: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type RelatedPartyCardPayment = Schema.Schema.Type<typeof RelatedPartyCardPaymentSchema>

export const RelatedPartySchema = Schema.Union([
  RelatedPartyFireAccountSchema,
  RelatedPartyExternalAccountSchema,
  RelatedPartyPayeeSchema,
  RelatedPartyCardPaymentSchema,
]).annotate({ description: 'Details of the related third party involved in the transaction.' })

export type RelatedParty = Schema.Schema.Type<typeof RelatedPartySchema>

export const TransactionSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
        jsonSchemaExamples: [30157],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The id of the transaction.', jsonSchemaExamples: [26774] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
        jsonSchemaExamples: [1951],
      }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Amount of the transaction before the fees and taxes were applied.',
        jsonSchemaExamples: [5000],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount of the fee, if any.', jsonSchemaExamples: [0] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Net amount lodged or taken from the account after fees and charges were applied.',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        jsonSchemaExamples: [8500],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The comment/reference on the transaction',
      jsonSchemaExamples: ['Transfer to main account'],
    }),
  ),
  yourRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
      jsonSchemaExamples: ['From John Smith'],
    }),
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
  paymentRequestPublicCode: Schema.optionalKey(
    Schema.String.annotate({
      description: '(FOP payments only) The FOP Payment Code that was used to make this payment.',
      jsonSchemaExamples: ['1abcdefg'],
    }),
  ),
  card: Schema.optionalKey(RelatedCardSchema),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
      jsonSchemaExamples: ['WITHDRAWAL'],
    }),
  ),
  dateAcknowledged: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2021-04-13T11:06:32.437Z'] }),
  ),
  fxTradeDetails: Schema.optionalKey(FxTradeSchema),
  batchItemDetails: Schema.optionalKey(BatchItemDetailsSchema),
  directDebitDetails: Schema.optionalKey(DirectDebitDetailsSchema),
  proprietarySchemeDetails: Schema.optionalKey(ProprietarySchemeDetailsSchema),
  relatedParty: Schema.optionalKey(RelatedPartySchema),
  eventUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal Fire reference for the transaction (UUID)',
      jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
    }),
  ),
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const AccessTokenSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The business ID for the business.', jsonSchemaExamples: [248] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the application you are using.',
        jsonSchemaExamples: [433],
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
        ['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS'],
      ],
    }),
  ),
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The App Bearer Access Token you can use in further API calls.',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const ApplicationSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the ID number of the API application',
        jsonSchemaExamples: [2404],
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the name given to the API application by the fire.com user',
      jsonSchemaExamples: ['Account Information Test'],
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the ID of client associated with the application',
      jsonSchemaExamples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the refresh token associated with the application',
      jsonSchemaExamples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This is whether or not the application is enabled for usage',
    }),
  ),
  numberOfApprovalsRequired: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'This is the number of approvals required for any application actions. Only for applications with batch payment permissions enabled.',
        jsonSchemaExamples: [1],
      }),
  ),
  numberOfPaymentApprovalsRequired: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'This is number of approvals required for any payment batches. Only for applications with batch payment permissions enabled.',
        jsonSchemaExamples: [1],
      }),
  ),
  numberOfPayeeApprovalsRequired: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'This is the number of approvals required for Payees. Only for applications with batch payment permissions enabled.',
        jsonSchemaExamples: [1],
      }),
  ),
  isPayeeCheckEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
    }),
  ),
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const AspspSchema = Schema.Struct({
  aspspUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID associated with the ASPSP / bank.',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the ASPSP / bank.',
      jsonSchemaExamples: ['Demo Bank'],
    }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "A link to the ASPSP / bank's logo in SVG format.",
      jsonSchemaExamples: ['https://assets.fire.com/pisp/demo.svg'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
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
        Schema.String.annotate({
          description: 'The three letter code for the currency.',
          jsonSchemaExamples: ['EUR'],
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
})

export type Aspsp = Schema.Schema.Type<typeof AspspSchema>

export const NewBatchItemResponseSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
      jsonSchemaExamples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
    }),
  ),
})

export type NewBatchItemResponse = Schema.Schema.Type<typeof NewBatchItemResponseSchema>

export const ApiErrorSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Error Code', jsonSchemaExamples: [50051] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message',
      jsonSchemaExamples: ['Sorry, we are unable to proceed with your request.'],
    }),
  ),
})

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const BatchApproverSchema = Schema.Struct({
  approvals: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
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
            .annotate({ description: 'User id assigned by fire.com', jsonSchemaExamples: [3138] }),
        ),
        emailAddress: Schema.optionalKey(
          Schema.String.annotate({
            description: 'User email address',
            jsonSchemaExamples: ['jane.doe@example.com'],
          }),
        ),
        firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
        lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Doe'] })),
        mobileNumber: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: [353871234567] }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['PENDING_APPROVAL'] }),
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
      }),
    ),
  ),
})

export type BatchApprover = Schema.Schema.Type<typeof BatchApproverSchema>

export const AuthenticationDataSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Client ID for this API Application',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Refresh Token for this API Application',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
        jsonSchemaExamples: [728345638475],
      }),
  ),
  grantType: Schema.optionalKey(
    Schema.Literal('AccessToken').annotate({
      description:
        'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
    }),
  ),
  clientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
})

export type AuthenticationData = Schema.Schema.Type<typeof AuthenticationDataSchema>

export const BatchItemBankTransferSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  status: Schema.optionalKey(Schema.Literals(['Submitted', 'Removed', 'Suceeded', 'Failed'])),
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
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] })),
    }).annotate({ description: 'The outcome of the attempted transaction.' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID of the source account.',
        jsonSchemaExamples: [2150],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of funds to send. In cent or pence',
        jsonSchemaExamples: [10000],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference on the transaction.',
      jsonSchemaExamples: ['Testing a transfer via batch'],
    }),
  ),
  yourRef: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        jsonSchemaExamples: [123782],
      }),
  ),
  payeeType: Schema.optionalKey(
    Schema.Literals(['ACCOUNT_DETAILS', 'PAYEE_ID']).annotate({
      description: 'The type of payee information',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID for the named payee', jsonSchemaExamples: [1234567] }),
  ),
  destIban: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IBAN for the payee's account",
      jsonSchemaExamples: ['IE63CPAYXXXXXXX792562'],
    }),
  ),
  destAccountHolderName: Schema.optionalKey(
    Schema.String.annotate({ description: "The payee's name", jsonSchemaExamples: ['John Doe'] }),
  ),
  payeeCheckStatus: Schema.optionalKey(
    Schema.Literals(['FULL_MATCH', 'PARTIAL_MATCH', 'NO_MATCH', 'UNABLE_TO_MATCH']).annotate({
      description: 'The status of the VoP check for this payee',
    }),
  ),
  payeeCheckPartialMatchName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The result of the VoP check for the payee. Displayed if the VoP result is PARTIAL_MATCH',
      jsonSchemaExamples: ['John do'],
    }),
  ),
})

export type BatchItemBankTransfer = Schema.Schema.Type<typeof BatchItemBankTransferSchema>

export const PayeeCheckSchema = Schema.Struct({
  countFullMatch: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  countPartialMatch: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  countNoMatch: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  countUnableToMatch: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of payees on which a VoP check was not completed',
        jsonSchemaExamples: [1],
      }),
  ),
  countPending: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of payees awaiting a VoP check result',
        jsonSchemaExamples: [1],
      }),
  ),
})

export type PayeeCheck = Schema.Schema.Type<typeof PayeeCheckSchema>

export const BatchSchema = Schema.Struct({
  batchUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'INTERNAL_TRANSFER',
      'BANK_TRANSFER',
      'INTERNATIONAL_TRANSFER',
      'NEW_PAYEE',
    ]).annotate({ description: 'The type of the batch - can be one of the listed enums' }),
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
    ]).annotate({ description: 'status of the batch object', jsonSchemaExamples: ['COMPLETE'] }),
  ),
  sourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
      jsonSchemaExamples: ['Payment API'],
    }),
  ),
  batchName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name you give to the batch at creation time',
      jsonSchemaExamples: ['January 2018 Payroll'],
    }),
  ),
  jobNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional job number you can give to the batch to help link it to your own system.',
      jsonSchemaExamples: ['2018-01-PR'],
    }),
  ),
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional POST URL that all events for this batch will be sent to.',
      jsonSchemaExamples: ['https://my.webserver.com/cb/payroll'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'All payments in the batch must be the same currency.',
      jsonSchemaExamples: ['EUR, GBP, USD'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'A count of the number of items in the batch',
        jsonSchemaExamples: [1],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'A sum of the value of items in the batch. Specified in pence or cent.',
        jsonSchemaExamples: [10000],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Once processed, a count of the number of items that didn’t process successfully.',
        jsonSchemaExamples: [0],
      }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Once processed, a count of the number of items that processed successfully.',
        jsonSchemaExamples: [1],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
        jsonSchemaExamples: [10000],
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
  payeeChecks: Schema.optionalKey(PayeeCheckSchema),
})

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const NewCardResponseSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [51] }),
  ),
  maskedPan: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['537455******1111'] }),
  ),
  expiryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-01-31T00:00:00.000Z'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['CREATED_ACTIVE', 'CREATED_INACTIVE']).annotate({
      jsonSchemaExamples: ['CREATED_ACTIVE'],
    }),
  ),
})

export type NewCardResponse = Schema.Schema.Type<typeof NewCardResponseSchema>

export const NewCardSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [3245] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [2152] }),
  ),
  addressType: Schema.optionalKey(
    Schema.Literals(['HOME', 'BUSINESS']).annotate({ jsonSchemaExamples: ['BUSINESS'] }),
  ),
  acceptFeesAndCharges: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type NewCard = Schema.Schema.Type<typeof NewCardSchema>

export const CardSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'card id assigned by fire.com', jsonSchemaExamples: [51] }),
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
    Schema.String.annotate({ description: 'card user first name', jsonSchemaExamples: ['John'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'card user last name', jsonSchemaExamples: ['Doe'] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'identifier for the eur fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [2150],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'identifier for the gbp fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [2152],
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
    Schema.Literals(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED']).annotate({
      description: 'card status',
      jsonSchemaExamples: ['LIVE'],
    }),
  ),
  statusReason: Schema.optionalKey(
    Schema.Literals(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED']).annotate({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'card user id assigned by fire.com', jsonSchemaExamples: [3138] }),
  ),
})

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CountrySchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
      jsonSchemaExamples: ['GB'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the country',
      jsonSchemaExamples: ['United Kingdom'],
    }),
  ),
})

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const DirectDebitSchema = Schema.Struct({
  directDebitUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the direct debit payment',
      jsonSchemaExamples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
    }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  status: Schema.optionalKey(
    Schema.Literals([
      'RECEIVED',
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
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED' - Direct Debit has been received\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
      jsonSchemaExamples: ['RECEIVED'],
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
  mandateUUid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the mandate',
      jsonSchemaExamples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
    }),
  ),
  originatorReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set by party who sets up the direct debit.',
      jsonSchemaExamples: ['VODA-123456'],
    }),
  ),
  originatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creator of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Vodafone PLC'],
    }),
  ),
  originatorAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Alias of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Three'],
    }),
  ),
  directDebitReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The direct debit reference.',
      jsonSchemaExamples: ['VODA-ABC453-1'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ican of your fire account that the money was taken from',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The payee that was created when the DD was processed',
        jsonSchemaExamples: [12],
      }),
  ),
  isDDIC: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
      jsonSchemaExamples: [false],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Value of the payment', jsonSchemaExamples: [100] }),
  ),
  schemeRejectReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason why rejected',
      jsonSchemaExamples: ['eg. Instruction cancelled by payer'],
    }),
  ),
  schemeRejectReasonCode: Schema.optionalKey(
    Schema.Literals(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B']).annotate({
      description:
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      jsonSchemaExamples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
})

export type DirectDebit = Schema.Schema.Type<typeof DirectDebitSchema>

export const DirectDebitByMandateUUIDSchema = Schema.Struct({
  mandateUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the mandate',
      jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
    }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  status: Schema.optionalKey(
    Schema.Literals([
      'RECEIVED',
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
        "The statuses of the direct debit payments associated with the mandate.\n* 'RECEIVED'\n* 'REJECT_REQUESTED'\n* 'REJECT_READY_FOR_PROCESSING'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED'\n* 'REFUND_REQUESTED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_RECORD_IN_PROGRESS'\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT'\n",
      jsonSchemaExamples: ['RECEIVED'],
    }),
  ),
  originatorReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set by party who sets up the direct debit.',
      jsonSchemaExamples: ['VODA-123456'],
    }),
  ),
  originatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creator of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Vodafone PLC'],
    }),
  ),
  originatorAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The alias of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Vodafone PLC Alias'],
    }),
  ),
  originatorLogoUrlSmall: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo url from party who sets up the direct debit.',
      jsonSchemaExamples: ['originatorLogoSmall'],
    }),
  ),
  originatorLogoUrlLarge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo url from party who sets up the direct debit.',
      jsonSchemaExamples: ['originatorLogoLarge'],
    }),
  ),
  mandateReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the reference of the mandate',
      jsonSchemaExamples: ['CRZ-102190123'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the alias',
      jsonSchemaExamples: ['Vodaphone'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [1],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of direct debits collected', jsonSchemaExamples: [2] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The value of direct debits collected', jsonSchemaExamples: [2] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  schemeRejectReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason why rejected',
      jsonSchemaExamples: ['eg. Instruction cancelled by payer'],
    }),
  ),
  schemeRejectReasonCode: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6, 'B', 'C', 'F', 'G', 'H', 'O', 'K']).annotate({
      description:
        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
      jsonSchemaExamples: ['for BACS (ARUDD) 0|1|2|3|5|6|B|C|F|G|H|O|K'],
    }),
  ),
  fireCancelReason: Schema.optionalKey(
    Schema.Literals([
      'REFRER_TO_CUSTOMER',
      'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
      'CUSTOMER_DECEASED',
      'CUSTOMER_ACCOUNT_CLOSED',
      'ADVANCE_NOTICE_DISPUTED_VIA_SUPPORT',
      'ACCOUNT_TRANSFERRED',
      'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
      'MANDATE_AMENDED',
      'MANDATE_REINSTATED',
      'REQUESTED_BY_CUSTOMER',
    ]).annotate({ description: 'Reason why canceled', jsonSchemaExamples: ['REFRER_TO_CUSTOMER'] }),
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
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateRejected: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was rejected. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCancelled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
})

export type DirectDebitByMandateUUID = Schema.Schema.Type<typeof DirectDebitByMandateUUIDSchema>

export const InternalTransferBatchItemSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The account ID for the fire.com account the funds are directed to',
        jsonSchemaExamples: [3221],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [10000],
      }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference on the transaction',
      jsonSchemaExamples: ['Moving funds to Operating Account'],
    }),
  ),
})

export type InternalTransferBatchItem = Schema.Schema.Type<typeof InternalTransferBatchItemSchema>

export const InternationalTransferBatchItemSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        jsonSchemaExamples: [2001],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the existing payee', jsonSchemaExamples: [15002] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [500],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
    }),
  ),
  yourRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      jsonSchemaExamples: ['ACME LTD - INV 23434'],
    }),
  ),
  paymentReason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
      jsonSchemaExamples: ['Invoice Payment, Salary/Dividend Payment'],
    }),
  ),
})

export type InternationalTransferBatchItem = Schema.Schema.Type<
  typeof InternationalTransferBatchItemSchema
>

export const MandateSchema = Schema.Struct({
  mandateUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for the mandate',
      jsonSchemaExamples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
    }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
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
  originatorReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set by party who sets up the direct debit.',
      jsonSchemaExamples: ['VODA-123456'],
    }),
  ),
  originatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creator of the party who sets up the direct debit.',
      jsonSchemaExamples: ['Vodafone PLC'],
    }),
  ),
  originatorAlias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the alias',
      jsonSchemaExamples: ['Vodaphone PLC'],
    }),
  ),
  originatorLogoUrlSmall: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo url from party who sets up the direct debit.',
      jsonSchemaExamples: ['originatorLogoSmall'],
    }),
  ),
  originatorLogoUrlLarge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo url from party who sets up the direct debit.',
      jsonSchemaExamples: ['originatorLogoLarge'],
    }),
  ),
  mandateReference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the reference of the mandate',
      jsonSchemaExamples: ['CRZ-102190123'],
    }),
  ),
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the alias',
      jsonSchemaExamples: ['Vodaphone'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [1],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of direct debits collected', jsonSchemaExamples: [2] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The value of direct debits collected', jsonSchemaExamples: [2] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCompleted: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
  dateCancelled: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
      jsonSchemaExamples: ['2016-12-15T22:56:05.937Z'],
    }),
  ),
})

export type Mandate = Schema.Schema.Type<typeof MandateSchema>

export const MobileApplicationSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Business user ID', jsonSchemaExamples: ['14059'] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Mobile application id for user.', jsonSchemaExamples: ['18967'] }),
  ),
  clientID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client ID of user.',
      jsonSchemaExamples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT']).annotate({
      description: 'Status of user',
    }),
  ),
  deviceName: Schema.optionalKey(
    Schema.Literals(['iPhone', 'Android', 'Other']).annotate({ description: 'type of device.' }),
  ),
  OS: Schema.optionalKey(
    Schema.Literals(['Android', 'IOS', 'OTHER']).annotate({
      description: 'Operating system of device.',
    }),
  ),
  deviceOSVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'OS version for device.', jsonSchemaExamples: ['14.4'] }),
  ),
})

export type MobileApplication = Schema.Schema.Type<typeof MobileApplicationSchema>

export const NewApiApplicationSchema = Schema.Struct({
  applicationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name for the API Application to help you identify it',
      jsonSchemaExamples: ['Batch Processing API'],
    }),
  ),
  numberOfPaymentApprovalsRequired: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of approvals required to process a payment in a batch',
      jsonSchemaExamples: [1],
    }),
  ),
  numberOfPayeeApprovalsRequired: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of approvals required to create a payee in a batch',
      jsonSchemaExamples: [1],
    }),
  ),
  isPayeeCheckEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This is whether or not Verfication of Payee checks are required for SEPA payments before a batch can be submitted.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of permissions required',
      jsonSchemaExamples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
    }),
  ),
})

export type NewApiApplication = Schema.Schema.Type<typeof NewApiApplicationSchema>

export const NewBatchResponseSchema = Schema.Struct({
  batchUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
})

export type NewBatchResponse = Schema.Schema.Type<typeof NewBatchResponseSchema>

export const NewBatchSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['BANK_TRANSFER', 'INTERNAL_TRANSFER', 'INTERNATIONAL_TRANSFER']).annotate({
      description: 'The type of the batch - can be one of the listed 3',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '3 digit ISO code for the currency you wish to send - GBP, EUR, USD, CAD, etc...',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  batchName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional name you give to the batch at creation time.',
      jsonSchemaExamples: ['January 2018 Payroll'],
    }),
  ),
  jobNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional job number you can give to the batch to help link it to your own system.',
      jsonSchemaExamples: ['2022-01-PR'],
    }),
  ),
  callbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional POST URL that all events for this batch will be sent to.',
      jsonSchemaExamples: ['https://my.webserver.com/cb/payroll'],
    }),
  ),
  isInstant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An optional field that allows you to choose if you want the batch items containined in the batch to be sent as SEPA INST payments. This is only available for EUR bank transfer batches.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type NewBatch = Schema.Schema.Type<typeof NewBatchSchema>

export const OrderDetailsSchema = Schema.Struct({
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
      description: 'Use this field to store a product id for the transaction (for example).',
      jsonSchemaExamples: ['ZFDAA-1221'],
    }),
  ),
  customerNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Use this field to store a customer number for the transaction (for example).',
      jsonSchemaExamples: ['123645'],
    }),
  ),
  variableReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Use this field to store any other reference for the transaction (for example, a phone number).',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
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
  merchantCustomerIdentification: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is a reference you use to uniquely identify each of your customers.',
      jsonSchemaExamples: ['CustNum-303863544'],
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
  deliveryPostCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Delivery address post code',
      jsonSchemaExamples: ['EC15155'],
    }),
  ),
  deliveryCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: '2-digit code for the country',
      jsonSchemaExamples: ['GB'],
    }),
  ),
})

export type OrderDetails = Schema.Schema.Type<typeof OrderDetailsSchema>

export const NewPaymentRequestSchema = Schema.Struct({
  currency: Schema.Literals(['EUR', 'GBP']).annotate({
    description:
      'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
  }),
  type: Schema.Literal('OTHER').annotate({
    description: 'The type of Fire Open Payment that was created',
  }),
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      jsonSchemaExamples: [42],
    }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [1000],
      }),
  ),
  myRef: Schema.String.annotate({
    description: 'An internal description of the request.',
    jsonSchemaExamples: ['Fees'],
  }),
  description: Schema.String.annotate({
    description:
      'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
    jsonSchemaExamples: ['Gym Fees Oct 2020'],
  }),
  maxNumberPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
      jsonSchemaExamples: [1],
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
      jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
    }),
  ),
  returnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The merchant return URL where the customer will be re-directed to with the result of the transaction. The returnUrl variable should handle two scenarios. If the user cancels the payment before reaching their banking app, URLs are identified with a /return?status=cancelled. If the user proceeds to their banking app, URLs are identified with /paymentUUID={paymentUUID}',
      jsonSchemaExamples: ['https://example.com/callback'],
    }),
  ),
  orderDetails: Schema.optionalKey(OrderDetailsSchema),
  collectFields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
    }),
  ),
  mandatoryFields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
      jsonSchemaExamples: ['ADDRESS|REFERENCE|COMMENT1'],
    }),
  ),
  additionalFields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'These fields will be displayed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
      jsonSchemaExamples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
    }),
  ),
})

export type NewPaymentRequest = Schema.Schema.Type<typeof NewPaymentRequestSchema>

export const PayeeSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Identifier for the fire.com payee bank account (assigned by fire.com).',
        jsonSchemaExamples: [742],
      }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  status: Schema.optionalKey(
    Schema.Literals(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED']).annotate({
      description:
        "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
      jsonSchemaExamples: ['LIVE'],
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The alias attributed to the payee, usually set by the user when creating the payee.',
      jsonSchemaExamples: ['Joe'],
    }),
  ),
  accountHolderName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name on the payee bank account.',
      jsonSchemaExamples: ['Joe Bloggs'],
    }),
  ),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the account if currency is EUR.',
      jsonSchemaExamples: ['BOFIIE2DXXX'],
    }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IBAN of the account if currency is EUR.',
      jsonSchemaExamples: ['IE86BOFI90535211111111'],
    }),
  ),
  nsc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Sort Code of the account if currency is GBP.',
      jsonSchemaExamples: ['998822'],
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Account Number of the account if currency is GBP.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  combinedAccountNumbers: Schema.optionalKey(
    Schema.String.annotate({
      description: 'BIC and IBAN for domestic payees. Account numbers for international payees',
    }),
  ),
  createdBy: Schema.optionalKey(
    Schema.Literals([
      'CUSTOMER',
      'LODGEMENT',
      'DIRECT_DEBIT',
      'OPEN_BANKING',
      'FIRE_OPEN_PAYMENT',
      'FIRE_DIRECT',
      'PAYMENT_ORIGINATING_OVERSEAS',
    ]).annotate({
      description: 'The creation source of the payee.',
      jsonSchemaExamples: ['CUSTOMER'],
    }),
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
  sepaInstReachable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This is whether or not the euro payee's bank or payment service provider is reachable via SEPA instant payment.",
    }),
  ),
})

export type Payee = Schema.Schema.Type<typeof PayeeSchema>

export const ToSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['FIRE_ACCOUNT', 'WITHDRAWAL_ACCOUNT']).annotate({
      description: 'the type of destination account.',
      jsonSchemaExamples: ['FIRE_ACCOUNT'],
    }),
  ),
  account: Schema.optionalKey(RelatedPartyFireAccountSchema),
})

export type To = Schema.Schema.Type<typeof ToSchema>

export const PaymentRequestPaymentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literal('OTHER').annotate({
      description: 'The type of Fire Open Payment that was created',
    }),
  ),
  paymentRequestCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    ).annotate({
      description: 'The code that was returned when you created the payment request.',
      jsonSchemaExamples: ['1234abcd'],
    }),
  ),
  transactionType: Schema.optionalKey(
    Schema.Literals(['REFUND_REQUEST', 'PAYMENT']).annotate({
      description: 'The type of payment request payment',
    }),
  ),
  endToEndId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique Open Banking payment ID assigned to this payment.',
      jsonSchemaExamples: ['FIRE1234567890'],
    }),
  ),
  paymentUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique id for the transaction.',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
  relatedPaymentUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The original payment that this payment is linked to',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'AWAITING_AUTHORISATION',
      'AUTHORISED',
      'AWAITING_MULTI_AUTHORISATION',
      'NOT_AUTHORISED',
      'SETTLED',
      'REJECTED',
      'ACCEPTED',
      'RECEIVED',
      'FUNDS_CONFIRMED',
    ]).annotate({ description: 'The status of the transaction' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason for the refund.',
      jsonSchemaExamples: ['Gym Closed for repairs.'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The requested amount (before Fire fees and taxes). Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [1000],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The fee for the payment', jsonSchemaExamples: [1000] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount after Fire fees and taxes. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [1000],
      }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal description of the request.',
      jsonSchemaExamples: ['Fees'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      jsonSchemaExamples: ['Gym Fees Oct 2020'],
    }),
  ),
  returnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
      jsonSchemaExamples: ['https://example.com/callback'],
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to be called in the background with the details of the payment after the payment is complete',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  relatedAccountTxnId: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the related transaction in your fire account.',
        jsonSchemaExamples: [41234],
      }),
  ),
  relatedPayeeId: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the payee making the payment.',
        jsonSchemaExamples: [41234],
      }),
  ),
  dateFundsReceived: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the funds were received into your fire account.',
      jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This is the date the payment was initiated.',
      jsonSchemaExamples: ['2020-10-22T07:48:56.460Z'],
    }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date payment was last updated.',
      jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
    }),
  ),
  orderDetails: Schema.optionalKey(OrderDetailsSchema),
  to: Schema.optionalKey(ToSchema),
  bank: Schema.optionalKey(AspspSchema),
  domesticPaymentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID assigned by the ASPSP to this payment.',
      jsonSchemaExamples: ['sdp-1-66ebd30c-c0e1-4a54-9865-f2a7bfedabcf'],
    }),
  ),
  allowFopReceipt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether or not a receipt option was offered to the payer.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type PaymentRequestPayment = Schema.Schema.Type<typeof PaymentRequestPaymentSchema>

export const PaymentRequestResponseSchema = Schema.Struct({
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
})

export type PaymentRequestResponse = Schema.Schema.Type<typeof PaymentRequestResponseSchema>

export const PaymentRequestSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code of the payment request called',
      jsonSchemaExamples: ['1234abcd'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of Payment Request',
      jsonSchemaExamples: ['OTHER'],
    }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The direction of the payment request',
      jsonSchemaExamples: ['SENT'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the payment request',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the payment request was sent in',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account associated with the payment request',
      jsonSchemaExamples: ['Sterling Account'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of funds associated with the payment request',
        jsonSchemaExamples: [1000],
      }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description added to the payment request',
      jsonSchemaExamples: ['test'],
    }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference added to the payment request',
      jsonSchemaExamples: ['test'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date that the payment request was created',
      jsonSchemaExamples: ['2019-08-22T07:48:56.460Z'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ican associated with the payment request',
        jsonSchemaExamples: [1234],
      }),
  ),
  orderDetails: Schema.optionalKey(OrderDetailsSchema),
  countTimesViewedPaymentDetailsPage: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the Payment Details page was viewed' }),
  ),
  countTimesViewedSelectBankPage: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the Select Bank page was viewed' }),
  ),
  countTimesViewedConsentPage: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the Consent page was viewed' }),
  ),
  countTimesViewedResponsePage: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the Response page was viewed' }),
  ),
  countTimesConsented: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the payment request was consented to' }),
  ),
  countTimesAuthorised: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the payment request was authorised' }),
  ),
  totalAmountAuthorised: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount the payment request was authorised for' }),
  ),
  countTimesPaid: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The count of the times the payment request was paid' }),
  ),
  totalAmountPaid: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total amount paid via the payment request' }),
  ),
})

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const PermissionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Literals([
      'PERM_BUSINESS_GET_ACCOUNT',
      'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS',
      'PERM_BUSINESS_GET_ACCOUNT_TRANSACTIONS_FILTERED',
      'PERM_BUSINESS_GET_ACCOUNTS',
      'PERM_BUSINESS_GET_ACTIVITIES',
      'PERM_BUSINESS_GET_APP_PERMISSIONS',
      'PERM_BUSINESS_GET_APPS',
      'PERM_BUSINESS_GET_CARDS',
      'PERM_BUSINESS_GET_CONNECTION',
      'PERM_BUSINESS_GET_CONNECTIONS',
      'PERM_BUSINESS_GET_FUNDING_SOURCE',
      'PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS',
      'PERM_BUSINESS_GET_FUNDING_SOURCES',
      'PERM_BUSINESS_GET_FX_RATE',
      'PERM_BUSINESS_GET_IDENTITY_DOCUMENTS',
      'PERM_BUSINESS_GET_LIMITS',
      'PERM_BUSINESS_GET_ME',
      'PERM_BUSINESS_GET_MY_AUTHENTICATORSECRET',
      'PERM_BUSINESS_GET_MY_CARD_PIN',
      'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS',
      'PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS_FILTERED',
      'PERM_BUSINESS_GET_MY_PINGRID',
      'PERM_BUSINESS_GET_OPERATING_COUNTRIES',
      'PERM_BUSINESS_GET_MY_CARDS',
      'PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS',
      'PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS',
      'PERM_BUSINESS_GET_PAYMENT_REQUESTS',
      'PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS',
      'PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST',
      'PERM_BUSINESS_GET_PAYMENT_REQUEST',
      'PERM_BUSINESS_GET_RATES',
      'PERM_BUSINESS_GET_SERVICES',
      'PERM_BUSINESS_GET_USER',
      'PERM_BUSINESS_GET_USER_ADDRESS',
      'PERM_BUSINESS_GET_USERS',
      'PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST',
      'PERM_BUSINESS_GET_WEBHOOK_TOKENS',
      'PERM_BUSINESS_GET_WEBHOOKS',
      'PERM_BUSINESS_GET_MY_NOTIFICATIONS_PUSH',
      'PERM_BUSINESS_GET_MY_SCAAA',
      'PERM_BUSINESS_GET_MY_SCAAAS',
      'PERM_BUSINESS_GET_BATCHES',
      'PERM_BUSINESS_GET_BATCH',
      'PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS',
      'PERM_BUSINESS_GET_BATCH_BANKTRANSFERS',
      'PERM_BUSINESS_GET_BATCH_NEWPAYEES',
      'PERM_BUSINESS_GET_BATCH_APPROVALS',
      'PERM_BUSINESS_GET_MANDATE',
      'PERM_BUSINESS_GET_MANDATES',
      'PERM_BUSINESS_GET_DIRECT_DEBIT',
      'PERM_BUSINESS_GET_DIRECT_DEBITS',
      'PERM_BUSINESS_POST_ACCOUNT_WITHDRAWAL',
      'PERM_BUSINESS_POST_ACCOUNTS',
      'PERM_BUSINESS_POST_ACCOUNTS_TRANSFER',
      'PERM_BUSINESS_POST_APPS',
      'PERM_BUSINESS_POST_CARDS',
      'PERM_BUSINESS_POST_CONNECTION_EXTERNAL_ACCOUNT_PAY',
      'PERM_BUSINESS_POST_CONNECTION_PAY',
      'PERM_BUSINESS_POST_CONNECTION_PAYMENT_REQUESTS',
      'PERM_BUSINESS_POST_CONNECTIONS',
      'PERM_BUSINESS_POST_FUNDING_SOURCES',
      'PERM_BUSINESS_POST_FX_TRANSFER',
      'PERM_BUSINESS_POST_IDENTITY_DOCUMENTS_POLICY',
      'PERM_BUSINESS_POST_MY_CARD_ACTIVATE',
      'PERM_BUSINESS_POST_MY_CARD_BLOCK',
      'PERM_BUSINESS_POST_MY_CARD_UNBLOCK',
      'PERM_BUSINESS_POST_MY_PIN_RESET',
      'PERM_BUSINESS_POST_MY_PIN_RESET_INITIATE',
      'PERM_BUSINESS_POST_PAYMENT_REQUEST',
      'PERM_BUSINESS_POST_PIN',
      'PERM_BUSINESS_POST_USERS',
      'PERM_BUSINESS_POST_WEBHOOKS',
      'PERM_BUSINESS_POST_BATCHES',
      'PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS',
      'PERM_BUSINESS_POST_BATCH_BANKTRANSFERS',
      'PERM_BUSINESS_PUT_ACCOUNT',
      'PERM_BUSINESS_PUT_APP',
      'PERM_BUSINESS_PUT_CONNECTION',
      'PERM_BUSINESS_PUT_FUNDING_SOURCE_ARCHIVE',
      'PERM_BUSINESS_PUT_IDENTITY',
      'PERM_BUSINESS_PUT_MY_AUTHENTICATORSECRET',
      'PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS',
      'PERM_BUSINESS_PUT_REGISTRATION_DETAILS',
      'PERM_BUSINESS_PUT_USER_DISABLE',
      'PERM_BUSINESS_PUT_USER_RESEND_EMAIL',
      'PERM_BUSINESS_PUT_MY_NOTIFICATION_PUSH',
      'PERM_BUSINESS_PUT_OTHERS_NOTIFICATION_PUSH',
      'PERM_BUSINESS_PUT_MY_SCAAA',
      'PERM_BUSINESS_PUT_BATCH',
      'PERM_BUSINESS_DELETE_CONNECTION',
      'PERM_BUSINESS_DELETE_IDENTITY_DOCUMENT',
      'PERM_BUSINESS_DELETE_WEBHOOK',
      'PERM_BUSINESS_DELETE_BATCH',
      'PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS',
      'PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS',
      'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST',
      'PERM_BUSINESS_GET_TERMINAL_PAYMENT_REQUEST_PAYMENTS',
      'PERM_BUSINESS_GET_TERMINAL_ACCOUNTS',
    ]).annotate({ description: 'Name of Permission allowed' }),
  ),
  requiresElevatedPrivilege: Schema.optionalKey(Schema.Boolean),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const UserSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The User ID for this User', jsonSchemaExamples: [14059] }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'email address for user',
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User first name', jsonSchemaExamples: ['Colm'] }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User second name', jsonSchemaExamples: ['User'] }),
  ),
  mobileNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User mobile number',
      jsonSchemaExamples: ['+353871234567'],
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ADMIN',
      'FULL_USER',
      'PAYMENT_ONLY_USER',
      'PAYEE_MANAGEMENT',
      'READ_ONLY',
      'CARD_ONLY',
    ]).annotate({ description: 'User role' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT']).annotate({
      description: 'Status of user',
    }),
  ),
  lastlogin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp on when user last logged in.',
      jsonSchemaExamples: ['2012-01-20T11:21:35.000Z'],
    }),
  ),
  userCvl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Users Cvl type ID (shows up when status is LIVE)',
      jsonSchemaExamples: ['FULL'],
    }),
  ),
  mobileApplicationDetails: Schema.optionalKey(MobileApplicationSchema),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const NewWebhookSchema = Schema.Struct({
  webhookUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://example.com/callback'],
    }),
  ),
  webhookEvents: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_ATM_CREDIT',
        'CARD_ATM_CREDIT_REVERSAL',
        'CARD_ATM_DEBIT',
        'CARD_ATM_DEBIT_REVERSAL',
        'CARD_ECOMMERCE_CREDIT',
        'CARD_ECOMMERCE_CREDIT_REVERSAL',
        'CARD_ECOMMERCE_DEBIT',
        'CARD_ECOMMERCE_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_ATM_CREDIT',
        'CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_ATM_DEBIT',
        'CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_ECOMMERCE_CREDIT',
        'CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_ECOMMERCE_DEBIT',
        'CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACT_CREDIT',
        'CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACT_DEBIT',
        'CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT',
        'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL',
        'CARD_POS_CONTACT_CREDIT',
        'CARD_POS_CONTACT_CREDIT_REVERSAL',
        'CARD_POS_CONTACT_DEBIT',
        'CARD_POS_CONTACT_DEBIT_REVERSAL',
        'CARD_POS_CONTACTLESS_CREDIT',
        'CARD_POS_CONTACTLESS_CREDIT_REVERSAL',
        'CARD_POS_CONTACTLESS_DEBIT',
        'CARD_POS_CONTACTLESS_DEBIT_REVERSAL',
        'LODGEMENT',
        'INSTANT_LODGEMENT',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'PIS_LODGEMENT_RECEIVED',
      ]).annotate({ jsonSchemaExamples: ['LODGEMENT'] }),
    ),
  ),
})

export type NewWebhook = Schema.Schema.Type<typeof NewWebhookSchema>

export const AccountConfigurationSchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the name the account will be updated to.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
})

export type AccountConfiguration = Schema.Schema.Type<typeof AccountConfigurationSchema>

export const ActivitySchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Identifier for the fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [7448413],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'User id assigned by fire.com', jsonSchemaExamples: [3138] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT_MADE',
      'PAYMENT_RECEIVED',
      'MANUAL_WITHDRAWAL',
      'EDIT_CARAPIN',
      'EDIT_PASSWORD',
      'USER_CREATED',
      'FUNDING_SOURCE_ADDED',
      'FUNDING_SOURCE_VALIDATED',
      'LODGEMENT_RECEIVED',
      'RESET_PASSWORD',
      'RESET_CARAPIN',
      'LOGIN_FAILED',
      'LOGIN_SUCCESS',
      'ACCOUNT_CREATED',
      'INTERNAL_TRANSFER_MADE',
      'PAYMENT_REQUEST_SENT',
      'PAYMENT_REQUEST_RECEIVED',
      'EDIT_ACCOUNT_NAME',
      'SETTING_ENABLED',
      'SETTING_DISABLED',
      'PASSWORD_LOCKED',
      'CARAPIN_LOCKED',
      'NATIVE_APPLICATION_REGISTRATION_LOCKED',
      'NATIVE_APPLICATION_USER_STATUS_CHANGED',
      'PAYMENT_ACKNOWLEDGED',
      'WITHDRAWAL_RETURNED',
      'LODGEMENT_REVERSED',
      'LODGEMENT_SUSPENDED_INCF_MAX_CPL',
      'VERIFICATION_EVIDENCE_SUBMITTED',
      'ANONYMOUS_PAYMENT_RECEIVED',
      'INCREASE_CVL',
      'PENDING_PAYMENT_RETURNED',
      'PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED',
      'ANONYMOUS_PAYMENT_FAILED_BASIC_USER_CP_LIMIT_EXCEEDED',
      'UPLOAD_PROFILE_PICTURE',
      'EDIT_USER_EMAIL_ADDRESS',
      'TOTP_AUTHENTICATOR_TOKEN_LOCKED',
      'FX_INTERNAL_TRANSFER_MADE',
      'PAYMENT_REQUEST_SAVED',
      'CARD_TOP_UP',
      'ACCOUNT_CREATED_BY_PAYMENT',
      'PAYMENT_REQUEST_PAYMENT_RECEIVED',
      'LODGEMENT_SUSPENDED_BASIC_EXPIRY_REACHED',
      'LODGEMENT_SUSPENDED_USER_SANCTIONED',
      'PERSONAL_EMAIL_VERIFIED',
      'ACCOUNT_CREATED_BY_CARD',
      'CARD_PAYMENT_POS_CONTACT_DEBIT',
      'CARD_PAYMENT_POS_CONTACTLESS_DEBIT',
      'CARD_PAYMENT_ECOMMERCE_DEBIT',
      'CARD_PAYMENT_ATM_DEBIT',
      'CARD_PAYMENT_DECLINED',
      'CARD_PAYMENT_CARD_BLOCKED',
      'CARD_PAYMENT_CARD_NOT_ACTIVATED',
      'CARD_PAYMENT_REFUND',
      'CARD_PAYMENT_AUTH_REVERSAL',
      'CARD_PAYMENT_FINANCIAL_REVERSAL',
      'CARD_PAYMENT_FINANCIAL_DIFFERENT_AMOUNT',
      'CARD_MESSAGE_CHANGE_PIN',
      'CARD_CREATED',
      'CARD_ACTIVATED',
      'CARD_BLOCKED',
      'CARD_UNBLOCKED',
      'ARCHIVE_FUNDING_SOURCE',
      'INTERACTION_MESSAGE_RECEIVED',
      'BUSINESS_API_APPLICATION_CREATED',
      'BUSINESS_API_APPLICATION_DELETED',
      'BUSINESS_MOBILE_APPLICATION_CREATED',
      'BUSINESS_USER_DISABLED',
      'BUSINESS_MOBILE_APPLICATION_DELETED',
      'ANONYMOUS_PAYMENT_REQUEST_PAYMENT_RECEIVED',
      'SCAAA_PING',
      'BUSINESS_ADDITIONAL_USER_CREATED',
      'BUSINESS_BATCH_REQUEST_CANCELLED',
      'BUSINESS_BATCH_REQUEST_SUBMITTED',
      'BUSINESS_BATCH_REQUEST_COMPLETED',
      'BUSINESS_BATCH_REQUEST_SCAAA_SENT',
      'BUSINESS_BATCH_REQUEST_APPROVED',
      'BUSINESS_BATCH_REQUEST_REJECTED',
      'CARD_LINKED_ACCOUNTS_UPDATED',
      'DIRECT_DEBIT_MANDATE_CREATED',
      'DIRECT_DEBIT_MANDATE_COMPLETE',
      'DIRECT_DEBIT_MANDATE_DISALLOWED_BY_ACCOUNT',
      'DIRECT_DEBIT_CREATED',
      'DIRECT_DEBIT_CREATED_INSUFFICIENT_FUNDS_AT_PRESENT',
      'DIRECT_DEBIT_COLLECTED',
      'DIRECT_DEBIT_UNPAID_INSUFFICIENT_FUNDS',
      'STAFF_DIRECT_DEBIT_MANDATE_CANCELLED',
      'STAFF_DIRECT_DEBIT_MANDATE_REJECTED',
      'STAFF_DIRECT_DEBIT_REJECTED',
      'BUSINESS_CREATED',
      'ACCOUNT_DIRECT_DEBITS_ENABLED',
      'ACCOUNT_DIRECT_DEBITS_DISABLED',
      'DIRECT_DEBIT_MANDATE_CANCELLED',
      'DIRECT_DEBIT_MANDATE_UPDATED',
      'DIRECT_DEBIT_REJECTED',
      'DIRECT_DEBIT_REFUND',
      'LOGIN_APPROVAL_REQUESTED',
      'NEW_PAYEE_APPROVAL_REQUESTED',
      'APPROVAL_REQUEST_REJECTED',
      'NEW_USER_APPROVAL_REQUESTED',
      'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
      'PAYMENT_REQUEST_PAYMENT_PAID',
      'BUSINESS_API_APPLICATION_UPDATED',
      'CARD_PAYMENT_OOB_3DS2_AUTHORISATION_REQUEST',
      'CARD_PAYMENT_OOB_3DS2_DECLINED',
      'EDIT_USER_ROLE_APPROVAL_REQUESTED',
      'BUSINESS_USER_ROLE_CHANGED',
      'EXCHANGE_RATE_MONTHLY_REPORT_AVAILABLE',
      'DIRECT_DEBIT_CANCELLED',
      'DIRECT_DEBIT_REVERSED',
      'DIRECT_DEBIT_DISALLOWED_BY_ACCOUNT',
      'CARD_REISSUED',
      'FX_INTERNATIONAL_WITHDRAWAL_CREATED',
      'FX_INTERNATIONAL_WITHDRAWAL_FAILED',
      'FUNDING_SOURCE_FAILED',
      'STAFF_FUNDING_SOURCE_REJECTED',
      'STAFF_BUSINESS_USER_LIVE',
      'NEW_BANK_TRANSFER_APPROVAL_REQUESTED',
      'EDIT_AUTHORISATION_RULE_APPROVAL_REQUESTED',
      'CREATE_AUTHORISATION_RULE_APPROVAL_REQUESTED',
      'BUSINESS_SERVICE_FEE',
      'BUSINESS_UNCOLLECTED_SERVICE_FEE',
    ]).annotate({ description: 'Type of the activity' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String describing activity',
      jsonSchemaExamples: ['You paid John Doe'],
    }),
  ),
  relatedIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP address related to acivity',
      jsonSchemaExamples: ['“89.101.154.45”'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date activity was created',
      jsonSchemaExamples: ['“2024-09-10T09:40:54.190Z”'],
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const AddressSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['HOME', 'BUSINESS']).annotate({
      description: 'The type of address this is for the user',
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the 1st line of the address',
      jsonSchemaExamples: ['1, Road 1'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the city listed for the address',
      jsonSchemaExamples: ['Dublin'],
    }),
  ),
  country: Schema.optionalKey(CountrySchema),
  postcode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the postcode listed for the address',
      jsonSchemaExamples: ['D01 E100'],
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const BusinessAddressSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the type of account the sender holds',
      jsonSchemaExamples: ['BUSINESS'],
    }),
  ),
  address1: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the address of the sender',
      jsonSchemaExamples: ['1, 1 street, Dublin'],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the city the sender lives in',
      jsonSchemaExamples: ['Dublin 1'],
    }),
  ),
  country: Schema.optionalKey(CountrySchema),
})

export type BusinessAddress = Schema.Schema.Type<typeof BusinessAddressSchema>

export const FeeRuleFixedAmountSchema = Schema.Struct({
  feeRuleId: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the rule', jsonSchemaExamples: [25816] }),
  ),
  fixedAmount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the fixed amount for the fee for each event',
        jsonSchemaExamples: [29],
      }),
  ),
})

export type FeeRuleFixedAmount = Schema.Schema.Type<typeof FeeRuleFixedAmountSchema>

export const FeeRuleMaxMinSchema = Schema.Struct({
  feeRuleId: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the rule', jsonSchemaExamples: [25816] }),
  ),
  minimumAmount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the minimum fee amount that can be charged for an event',
        jsonSchemaExamples: [10],
      }),
  ),
  maximumAmount: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the maximum fee amount that can be charged for an event',
        jsonSchemaExamples: [29],
      }),
  ),
  fixedPercentage4d: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the fixed % amount of a transaction the fee can be',
        jsonSchemaExamples: [1000],
      }),
  ),
})

export type FeeRuleMaxMin = Schema.Schema.Type<typeof FeeRuleMaxMinSchema>

export const FeeRuleSchema = Schema.Union([FeeRuleFixedAmountSchema, FeeRuleMaxMinSchema]).annotate(
  { description: 'The rules around the fee being applied' },
)

export type FeeRule = Schema.Schema.Type<typeof FeeRuleSchema>

export const BusinessServiceSchema = Schema.Struct({
  service: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT',
      'WITHDRAWAL',
      'LODGEMENT',
      'ADD_ACCOUNT',
      'INTERNAL_TRANSFER',
      'PAYMENT_REQUEST',
      'FX_INT_TRANS_FROM',
      'FX_INT_TRANS_TO',
      'CARD_TOP_UP',
      'CREATE_CARD',
      'NB2P_TO',
      'NP2B_FROM',
      'NP2P_TO',
      'NP2P_FROM',
      'CARAPAY_TRANSFER_FROM',
      'CARAPAY_TRANSFER_TO',
      'CARD_POS_CONTACT_DEBIT',
      'CARD_POS_CONTACT_CREDIT',
      'CARD_POS_CONTACTLESS_DEBIT',
      'CARD_POS_CONTACTLESS_CREDIT',
      'CARD_ECOMMERCE_DEBIT',
      'CARD_ECOMMERCE_CREDIT',
      'CARD_ATM_DEBIT',
      'CARD_ATM_CREDIT',
      'CARD_INTERNATIONAL_POS_CONTACT_DEBIT',
      'CARD_INTERNATIONAL_POS_CONTACT_CREDIT',
      'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT',
      'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT',
      'CARD_INTERNATIONAL_ECOMMERCE_DEBIT',
      'CARD_INTERNATIONAL_ECOMMERCE_CREDIT',
      'CARD_INTERNATIONAL_ATM_DEBIT',
      'CARD_INTERNATIONAL_ATM_CREDIT',
      'CARD_POS_CONTACT_DEBIT_REVERSAL',
      'CARD_POS_CONTACT_CREDIT_REVERSAL',
      'CARD_POS_CONTACTLESS_DEBIT_REVERSAL',
      'CARD_POS_CONTACTLESS_CREDIT_REVERSAL',
      'CARD_ECOMMERCE_DEBIT_REVERSAL',
      'CARD_ECOMMERCE_CREDIT_REVERSAL',
      'CARD_ATM_DEBIT_REVERSAL',
      'CARD_ATM_CREDIT_REVERSAL',
      'CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL',
      'CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL',
      'CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL',
      'CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL',
      'CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL',
      'CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL',
      'CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL',
      'CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL',
      'INSTANT_LODGEMENT',
      'INSTANT_WITHDRAWAL',
      'INSTANT_WITHDRAWAL_REVERSAL',
      'INSTANT_WITHDRAWAL_RETURNED',
      'INSTANT_LODGEMENT_REVERSAL',
      'INSTANT_LODGEMENT_RETURNED',
    ]).annotate({ description: 'The service type of the action' }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
  feeRule: Schema.optionalKey(FeeRuleSchema),
})

export type BusinessService = Schema.Schema.Type<typeof BusinessServiceSchema>

export const FxRateSchema = Schema.Struct({
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FX transfer provider',
      jsonSchemaExamples: ['TCC'],
    }),
  ),
  buyCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the funds will be exchanged to',
      jsonSchemaExamples: ['GBP'],
    }),
  ),
  sellCurrency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the funds are currently in',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  fixedSide: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The fixed side of the FX transfer',
      jsonSchemaExamples: ['SELL'],
    }),
  ),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Amount to buy (in buy currency)' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Amount to sell (in sell currency)' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [8381] }),
  ),
})

export type FxRate = Schema.Schema.Type<typeof FxRateSchema>

export const ItemSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'status of the batch',
      jsonSchemaExamples: ['SUCCEEDED'],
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
          .annotate({
            description: 'This is the code returned indicating response type',
            jsonSchemaExamples: [510001],
          }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'This is the message indicating whether the call was a success',
          jsonSchemaExamples: ['SUCCESS'],
        }),
      ),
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
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'International Banking Account number belonging to the new Payees',
      jsonSchemaExamples: ['IE81AIBK96735642764123'],
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name on the account of the new payee',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  accountHolderName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the new payee',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ServiceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Level Type (always "SERVICE")',
      jsonSchemaExamples: ['SERVICE'],
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The service type for the limit',
      jsonSchemaExamples: ['CREATE_CARD'],
    }),
  ),
}).annotate({ description: 'Utilisation Level Type' })

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const ServiceGroupSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the service group type',
      jsonSchemaExamples: ['BUSINESS_WITHDRAWAL_FULL_DAILY_MONETARY_IE'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is a description of the service group type',
      jsonSchemaExamples: ['BUSINESS_WITHDRAWAL'],
    }),
  ),
})

export type ServiceGroup = Schema.Schema.Type<typeof ServiceGroupSchema>

export const LevelSchema = Schema.Union([ServiceSchema, ServiceGroupSchema]).annotate({
  description: 'Details of the level used for the limit',
})

export type Level = Schema.Schema.Type<typeof LevelSchema>

export const LimitSchema = Schema.Struct({
  limitType: Schema.optionalKey(
    Schema.Literals([
      'STATIC_MONETARY',
      'STATIC_COUNT',
      'DAILY_MONETARY',
      'DAILY_COUNT',
      'TOTAL_MONETARY',
      'TOTAL_COUNT',
    ]).annotate({ description: 'This is type of the limit itself' }),
  ),
  level: Schema.optionalKey(LevelSchema),
  country: Schema.optionalKey(CountrySchema),
  currency: Schema.optionalKey(CurrencySchema),
  value: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'This the total availability based on the limit type defined' }),
  ),
  remainingValue: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the remaining availability based on the limit type defined',
      }),
  ),
})

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const NewPayeesBatchSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of new Payees', jsonSchemaExamples: [1] }),
  ),
  items: Schema.optionalKey(Schema.Array(ItemSchema)),
})

export type NewPayeesBatch = Schema.Schema.Type<typeof NewPayeesBatchSchema>

export const PaymentRequestReportSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency payment request was sent in',
      jsonSchemaExamples: ['EUR'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Amount in payment request' }),
  ),
  numberOfTimes: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Payments made for this amount and currency' }),
  ),
})

export type PaymentRequestReport = Schema.Schema.Type<typeof PaymentRequestReportSchema>

export const PaymentRequestSummarySchema = Schema.Struct({
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name on the Account',
      jsonSchemaExamples: ['Euro Account'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Amount of the transaction' }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    ).annotate({
      description: 'The code that was returned when you created the payment request',
      jsonSchemaExamples: ['1234abcd'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency transaction was completed in',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the date the payment was initiated.',
      jsonSchemaExamples: ['2024-09-12T14:55:03.857Z'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A public facing description of the request. This will be shown to the user when they tap or scan the request. Fire will truncate to 18 characters to ensure it is accepted by all banks. It is safest to use only numbers, letters, spaces and a fullstop (.) Special characters are not accepted by most banks and errors will only occur after the customer has approved the payment.',
      jsonSchemaExamples: ['FIRE/John Doe'],
    }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment direction', jsonSchemaExamples: ['SENT'] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
        jsonSchemaExamples: [66204],
      }),
  ),
  maxNumberPayments: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        jsonSchemaExamples: [1],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal description of the request.',
      jsonSchemaExamples: ['Terminal'],
    }),
  ),
  orderDetails: Schema.optionalKey(OrderDetailsSchema),
  status: Schema.optionalKey(
    Schema.Literals([
      'AWAITING_AUTHORISATION',
      'AUTHORISED',
      'AWAITING_MULTI_AUTHORISATION',
      'NOT_AUTHORISED',
      'SETTLED',
      'REJECTED',
      'ACCEPTED',
      'RECEIVED',
      'FUNDS_CONFIRMED',
    ]).annotate({ description: 'The status of the transaction' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'OTHER',
      'DIRECT',
      'SHAREABLE',
      'PARTY_TO_PARTY',
      'BILL_PAYMENT',
      'ECOMMERCE_GOODS',
      'ECOMMERCE_SERVICES',
    ]).annotate({ description: 'The type of Fire Open Payment that was created' }),
  ),
})

export type PaymentRequestSummary = Schema.Schema.Type<typeof PaymentRequestSummarySchema>

export const PaymentRequestsSentSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total number of payment request payments in the list.',
        jsonSchemaExamples: [3],
      }),
  ),
  dateRangeTo: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Date Range', jsonSchemaExamples: [1726571260003] }),
  ),
  paymentRequests: Schema.optionalKey(Schema.Array(PaymentRequestSummarySchema)),
})

export type PaymentRequestsSent = Schema.Schema.Type<typeof PaymentRequestsSentSchema>

export const SenderSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the type of account the sender holds',
      jsonSchemaExamples: ['BUSINESS'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the name of the sender',
      jsonSchemaExamples: ['johndoe'],
    }),
  ),
  businessAddress: Schema.optionalKey(BusinessAddressSchema),
})

export type Sender = Schema.Schema.Type<typeof SenderSchema>

export const PublicPaymentRequestSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the payment request code',
      jsonSchemaExamples: ['abcdefgh'],
    }),
  ),
  pisp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Payment Initiation Service Provider',
      jsonSchemaExamples: ['FIRE'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the status of the payment request',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  currency: Schema.optionalKey(CurrencySchema),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The amount sent in the payment request' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the reference description that was added to the payment request',
      jsonSchemaExamples: ['test'],
    }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the date the payment was initiated.',
      jsonSchemaExamples: ['2024-09-12T14:55:03.857Z'],
    }),
  ),
  mandatoryFields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For the hosted option, these fields will be mandatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or  'comment1’ fields respectively.",
      jsonSchemaExamples: ['REFERNCE'],
    }),
  ),
  sender: Schema.optionalKey(SenderSchema),
})

export type PublicPaymentRequest = Schema.Schema.Type<typeof PublicPaymentRequestSchema>

export const ResultSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the code returned indicating response type',
        jsonSchemaExamples: [510001],
      }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the message indicating whether the call was a success',
      jsonSchemaExamples: ['SUCCESS'],
    }),
  ),
})

export type Result = Schema.Schema.Type<typeof ResultSchema>

export const WebhookTokenSchema = Schema.Struct({
  tokenId: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'This is the token ID', jsonSchemaExamples: [271] }),
  ),
  publicToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the public token (key) shared with the client',
      jsonSchemaExamples: ['1287bbbd-e8a8-4ffe-94e3-911896cafd61'],
    }),
  ),
  privateToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the private token that Fire keeps',
      jsonSchemaExamples: ['d48c6590-dea2-46bf-b8e1-f715de144aca'],
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This is whether or not the webhook token is active' }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2017-11-09T15:57:15.710Z'] }),
  ),
})

export type WebhookToken = Schema.Schema.Type<typeof WebhookTokenSchema>

export const WebhookSchema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the ID for the webhook created',
        jsonSchemaExamples: [411],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'This is the associated ID for the business using the webhook',
        jsonSchemaExamples: [543],
      }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the URL where the webhook is embedded',
      jsonSchemaExamples: ['https://webhook.site/756b7f6b-8c05-4067-93cd-d1cbca824e99'],
    }),
  ),
  failedSendingCounter: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'This is the counter of the number of times the webhook has failed, for any reason',
        jsonSchemaExamples: [24],
      }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const EventsSchema = Schema.Array(
  Schema.Literals([
    'LODGEMENT_RECEIVED',
    'PAYMENT_RECEIVED',
    'PAYMENT_REQUEST_PAYMENT_RECEIVED',
    'ACCOUNT_CREATED',
    'CARD_CREATED',
    'CARD_AUTHORISATION',
    'CARD_SETTLEMENT',
    'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
    'PIS_LODGEMENT_RECEIVE',
  ]).annotate({ jsonSchemaExamples: ['CARD_AUTHORISATION'] }),
)

export type Events = Schema.Schema.Type<typeof EventsSchema>

export const WebhookEventSchema = Schema.Struct({
  webhook: Schema.optionalKey(WebhookSchema),
  events: Schema.optionalKey(EventsSchema),
})

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const BatchItemBankTransferMode1Schema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        jsonSchemaExamples: [2001],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [500],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
    }),
  ),
  yourRef: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      jsonSchemaExamples: ['ACME LTD - INV 23434'],
    }),
  ),
})

export type BatchItemBankTransferMode1 = Schema.Schema.Type<typeof BatchItemBankTransferMode1Schema>

export const BatchItemBankTransferMode2Schema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID for the fire.com account the funds are taken from.',
        jsonSchemaExamples: [2001],
      }),
  ),
  payeeType: Schema.optionalKey(
    Schema.Literal('ACCOUNT_DETAILS').annotate({
      description:
        'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
      jsonSchemaExamples: ['ACCOUNT_DETAILS'],
    }),
  ),
  destIban: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 34, {
        expected: 'a string of at most 34 characters',
      }),
    ).annotate({
      description: 'The destination IBAN if a Euro Bank transfer',
      jsonSchemaExamples: ['IE00AIBK93123412341234'],
    }),
  ),
  destNsc: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ).annotate({
      description: 'The destination Nsc if a GBP bank transfer',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  destAccountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 8, {
        expected: 'a string of at most 8 characters',
      }),
    ).annotate({
      description: 'The destination Account Number if a GBP bank transfer',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  destAccountHolderName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ).annotate({
      description: 'The destination account holder name',
      jsonSchemaExamples: ['John Smith'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        jsonSchemaExamples: [500],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The reference on the transaction for your records - not shown to the beneficiary.',
      jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
    }),
  ),
  yourRef: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The reference on the transaction - displayed on the beneficiary bank statement.',
      jsonSchemaExamples: ['ACME LTD - INV 23434'],
    }),
  ),
})

export type BatchItemBankTransferMode2 = Schema.Schema.Type<typeof BatchItemBankTransferMode2Schema>

export const BankPayRefundRequestSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.Literals(['EUR', 'GBP']).annotate({
      description: 'Must correspond to the currency of the original payment',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The amount to refund. Must be within a certain percentage of the original payment.',
        jsonSchemaExamples: [1000],
      }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal description of the refund request.',
      jsonSchemaExamples: ['Fees Refunded'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A public facing description of the refund request.',
      jsonSchemaExamples: ['Gym Fees Refunded Oct 2020'],
    }),
  ),
  orderDetails: Schema.optionalKey(
    Schema.Struct({
      merchantNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Your Merchant Number (if applicable).',
          jsonSchemaExamples: ['1234567'],
        }),
      ),
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A reason for the refund.',
      jsonSchemaExamples: ['Gym Closed for repairs.'],
    }),
  ),
})

export type BankPayRefundRequest = Schema.Schema.Type<typeof BankPayRefundRequestSchema>

export const BankPayRefundResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['REQUEST_ACCEPTED', 'REQUEST_REJECTED', 'REJECTED', 'RECEIVED']).annotate({
      description: 'Status of the refund request.',
    }),
  ),
  refundRequestUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id for the refund request',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
  paymentUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique id for the original payment.',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
})

export type BankPayRefundResponse = Schema.Schema.Type<typeof BankPayRefundResponseSchema>

export const AppCreatedSchema = Schema.Struct({
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the ID of client associated with the application',
      jsonSchemaExamples: ['G0919C06D23D-362A-H5D3-E76D8687D6AE'],
    }),
  ),
  refreshToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is the refresh token associated with the application',
      jsonSchemaExamples: ['9C332CF3-1687-4548-8E0E-55E4F0599800'],
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Client Key of the new API Application',
      jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
    }),
  ),
})

export type AppCreated = Schema.Schema.Type<typeof AppCreatedSchema>

export const ApiErrorV2Schema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Error Code', jsonSchemaExamples: [50051] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message',
      jsonSchemaExamples: ['Sorry, we are unable to proceed with your request.'],
    }),
  ),
})

export type ApiErrorV2 = Schema.Schema.Type<typeof ApiErrorV2Schema>

export const ApiErrorV3Schema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Error Code', jsonSchemaExamples: [50051] }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error message',
      jsonSchemaExamples: ['Sorry, we are unable to proceed with your request.'],
    }),
  ),
})

export type ApiErrorV3 = Schema.Schema.Type<typeof ApiErrorV3Schema>

export const WebhookEventsSchema = Schema.Unknown

export type WebhookEvents = Schema.Schema.Type<typeof WebhookEventsSchema>

export const BatchRequestSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'INTERNAL_TRANSFER',
      'BANK_TRANSFER',
      'NEW_PAYEE',
      'DEPRECATED_LOGIN',
      'DEPRECATED_MANUALLY_ADDED_NEW_PAYEE',
      'DEPRECATED_NEW_USER',
      'INTERNATIONAL_TRANSFER',
    ]).annotate({ description: 'The type of batch' }),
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
    ]).annotate({ description: 'Status of the batch' }),
  ),
  sourceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source name',
      jsonSchemaExamples: ['Account Information Test'],
    }),
  ),
  batchName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name assigned to the batch',
      jsonSchemaExamples: ['Test Batch'],
    }),
  ),
  jobNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name assigned to identiy the batch job executed',
      jsonSchemaExamples: ['1234optional'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the batch job is executed in',
      jsonSchemaExamples: ['EUR'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of payments in the batch', jsonSchemaExamples: [1] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total value of the payments in the batch',
        jsonSchemaExamples: [100],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of payments in the batch that failed',
        jsonSchemaExamples: [1],
      }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total value of failed payments in the batch',
        jsonSchemaExamples: [100],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of payments in the batch that succeeded',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Total value of successful payments in the batch',
        jsonSchemaExamples: [0],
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
})

export type BatchRequest = Schema.Schema.Type<typeof BatchRequestSchema>

export const BatchItemInternalTransferSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'status of the batch if internal trasnfer',
      jsonSchemaExamples: ['SUCCEEDED'],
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
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] })),
    }).annotate({ description: 'The outcome of the attempted transaction.' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID for the fire.com account the funds are sent to.',
        jsonSchemaExamples: [1002],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of funds to send. In cent or pence',
        jsonSchemaExamples: [10000],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
        jsonSchemaExamples: [123782],
      }),
  ),
}).annotate({ description: 'The items contained in an internal transfer batch' })

export type BatchItemInternalTransfer = Schema.Schema.Type<typeof BatchItemInternalTransferSchema>

export const BatchItemInternationalTransferSchema = Schema.Struct({
  batchItemUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID for this item.',
      jsonSchemaExamples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED']).annotate({
      description: 'status of the batch if internal trasnfer',
      jsonSchemaExamples: ['SUCCEEDED'],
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
      message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] })),
    }).annotate({ description: 'The outcome of the attempted transaction.' }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The fee charged by fire.com for the payment. In pence or cent.',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
        jsonSchemaExamples: [0],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of the transfer after fees and taxes. in pence or cent.',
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Fire account ID of the source account.',
        jsonSchemaExamples: [2150],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the payee', jsonSchemaExamples: [1234] }),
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The amount of funds to send. In cent or pence',
        jsonSchemaExamples: [10000],
      }),
  ),
  paymentReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for sending', jsonSchemaExamples: ['Other'] }),
  ),
  myRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference on the transaction.',
      jsonSchemaExamples: ['Testing a transfer via batch'],
    }),
  ),
  yourRef: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference on payee account',
      jsonSchemaExamples: ['Testing payee ref'],
    }),
  ),
}).annotate({ description: 'The items contained in an internal transfer batch' })

export type BatchItemInternationalTransfer = Schema.Schema.Type<
  typeof BatchItemInternationalTransferSchema
>

export const AliasSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The alias of the mandate',
      jsonSchemaExamples: ['Mandate1'],
    }),
  ),
})

export type Alias = Schema.Schema.Type<typeof AliasSchema>

export const LocalDetailsSchema = Schema.Struct({
  nsc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the Sort Code of the account',
      jsonSchemaExamples: ['232221'],
    }),
  ),
  accountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the account number of the account',
      jsonSchemaExamples: ['86449007'],
    }),
  ),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the BIC of the account',
      jsonSchemaExamples: ['CPAYIE2D'],
    }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the IBAN of the account',
      jsonSchemaExamples: ['IE93CPAY99119986449007'],
    }),
  ),
})

export type LocalDetails = Schema.Schema.Type<typeof LocalDetailsSchema>

export const InternationalDetailsSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['NONE', 'REQUESTED', 'LIVE']).annotate({
      description: 'The status associated with the request for international account details.',
    }),
  ),
  swiftCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SWIFT reachable BIC on the account (if it has international account details)',
      jsonSchemaExamples: ['TCCLGB2BXXX'],
    }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SWIFT reachable IBAN on the account (if it has international account details)',
      jsonSchemaExamples: ['GB12TCCL1234567887654321'],
    }),
  ),
})

export type InternationalDetails = Schema.Schema.Type<typeof InternationalDetailsSchema>

export const AccountDetailsSchema = Schema.Struct({
  localDetails: Schema.optionalKey(LocalDetailsSchema),
  internationalDetails: Schema.optionalKey(InternationalDetailsSchema),
})

export type AccountDetails = Schema.Schema.Type<typeof AccountDetailsSchema>

export const AccountV2Schema = Schema.Struct({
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'identifier for the fire.com account (assigned by fire.com)',
        jsonSchemaExamples: [42],
      }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the name the user gives to the account to help them identify it.',
      jsonSchemaExamples: ['Main Account'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the account',
      jsonSchemaExamples: ['EUR'],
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        jsonSchemaExamples: [23950],
      }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['LIVE', 'BREXIT_MIGRATED']).annotate({
      description:
        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
    }),
  ),
  accountDetails: Schema.optionalKey(AccountDetailsSchema),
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
})

export type AccountV2 = Schema.Schema.Type<typeof AccountV2Schema>

export const StatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status to update the payment request to',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OrderParamParamsSchema = Schema.Literals(['ASC', 'DESC'])
export const OrderByParamParamsSchema = Schema.Literal('DATE')
export const LimitParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const OffsetParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'API Access Token',
}

export const UnauthorisedErrorResponse = { description: 'An error has occurred' }

export const postV1AppsAccesstokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthenticationDataSchema),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const getV1AccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ accounts: Schema.optionalKey(Schema.Array(AccountSchema)) }),
  ),
})

export const postV1AccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewAccountSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV1AccountsIcanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ican: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The ican of the account to retrieve' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV1CardsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ cards: Schema.optionalKey(Schema.Array(CardSchema)) }),
  ),
})

export const postV1CardsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewCardSchema),
  response: Schema.toStandardSchemaV1(NewCardResponseSchema),
})

export const getV1MeCardsCardIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The cardid of the card to retrieve the associated transactions' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The number of records to return' }),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'The page of records to return' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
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
              description: 'The total number of card transactions in the list.',
              jsonSchemaExamples: [1],
            }),
        ),
        dateRangeTo: Schema.optionalKey(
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
              description: 'milisecond timestamp of date range to value.',
              jsonSchemaExamples: [1547744156603],
            }),
        ),
        transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
      }),
    ),
  ),
})

export const postV1MeCardsCardIdBlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The cardid of the card to block' }),
    }),
  ),
})

export const postV1MeCardsCardIdUnblockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      cardId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The cardid of the card to unblock' }),
    }),
  ),
})

export const postV1PaymentrequestsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewPaymentRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentRequestResponseSchema),
})

export const getV1PaymentrequestsPaymentRequestCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentRequestCode: Schema.String.annotate({
        description: 'The unique 8-character code identifying the payment request.',
        jsonSchemaExamples: ['1234abcd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentRequestSchema),
})

export const getV1AspspsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of ASPSPs in the list.',
          jsonSchemaExamples: [10],
        }),
      ),
      aspsps: Schema.optionalKey(Schema.Array(AspspSchema)),
    }),
  ),
})

export const getV1UsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getV1AppsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ applications: Schema.optionalKey(Schema.Array(ApplicationSchema)) }),
  ),
})

export const postV1AppsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewApiApplicationSchema),
  response: Schema.toStandardSchemaV1(AppCreatedSchema),
})

export const getV1AppsApplicationIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      applicationId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({
        description: 'The number associated with the app to retrieve the associated permissions',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ permissions: Schema.optionalKey(Schema.Array(PermissionSchema)) }),
  ),
})

export const getV1AppsPermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ permissions: Schema.optionalKey(Schema.Array(PermissionSchema)) }),
  ),
})

export const getV1PayeesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
        }),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      total: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The total number of payees in the list.',
          jsonSchemaExamples: [1],
        }),
      ),
      fundingSources: Schema.optionalKey(Schema.Array(PayeeSchema)),
    }),
  ),
})

export const getV1PayeesPayeeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PayeeSchema),
})

export const getV1PayeesPayeeIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payeeId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            description: 'The total number of card transactions in the list.',
            jsonSchemaExamples: [1],
          }),
      ),
      dateRangeTo: Schema.optionalKey(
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
            description: 'milisecond timestamp of date range to value.',
            jsonSchemaExamples: [1547744156603],
          }),
      ),
      transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
    }),
  ),
})

export const getV1DirectdebitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ mandateUuid: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'Number of direct debits found', jsonSchemaExamples: [1] }),
      ),
      directdebits: Schema.optionalKey(Schema.Array(DirectDebitSchema)),
    }),
  ),
})

export const getV1DirectdebitsDirectDebitUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directDebitUuid: Schema.String.annotate({
        description: 'The uuid of the direct debit to retrieve.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DirectDebitSchema),
})

export const postV1DirectdebitsDirectDebitUuidRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      directDebitUuid: Schema.String.annotate({
        description: 'The uuid of the direct debit to retrieve.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
})

export const getV1MandatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'Number of direct debits found', jsonSchemaExamples: [1] }),
      ),
      mandates: Schema.optionalKey(Schema.Array(MandateSchema)),
    }),
  ),
})

export const getV1MandatesMandateUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mandateUuid: Schema.String.annotate({
        description: 'The uuid of the mandate to retrieve.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MandateSchema),
})

export const putV1MandatesMandateUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mandateUuid: Schema.String.annotate({
        description: 'The uuid of the mandate to update.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AliasSchema),
})

export const postV1MandatesMandateUuidCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mandateUuid: Schema.String.annotate({
        description: 'The uuid of the mandate to cancel.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
})

export const postV1MandatesMandateUuidActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      mandateUuid: Schema.String.annotate({
        description: 'The uuid of the mandate to activate.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
})

export const getV1BatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchTypes: Schema.optionalKey(
        Schema.Literals([
          'INTERNAL_TRANSFER',
          'BANK_TRANSFER',
          'INTERNATIONAL_TRANSFER',
          'NEW_PAYEE',
        ]).annotate({
          description: 'The type of the batch. Can be one of the listed enums.',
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
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          jsonSchemaExamples: ['0'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          jsonSchemaExamples: ['10'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'total number of batches returned', jsonSchemaExamples: [1] }),
      ),
      batchRequests: Schema.optionalKey(Schema.Array(BatchRequestSchema)),
    }),
  ),
})

export const postV1BatchesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NewBatchSchema),
  response: Schema.toStandardSchemaV1(NewBatchResponseSchema),
})

export const getV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          jsonSchemaExamples: ['0'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          jsonSchemaExamples: ['10'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'total number of batches returned', jsonSchemaExamples: [1] }),
      ),
      items: Schema.optionalKey(Schema.Array(BatchItemInternalTransferSchema)),
    }),
  ),
})

export const postV1BatchesBatchUuidInternaltransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
              'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            jsonSchemaExamples: [10000],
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
  response: Schema.toStandardSchemaV1(NewBatchItemResponseSchema),
})

export const getV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          jsonSchemaExamples: ['0'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          jsonSchemaExamples: ['10'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'total number of batches returned', jsonSchemaExamples: [1] }),
      ),
      items: Schema.optionalKey(Schema.Array(BatchItemBankTransferSchema)),
    }),
  ),
})

export const postV1BatchesBatchUuidBanktransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
  ),
  response: Schema.toStandardSchemaV1(NewBatchItemResponseSchema),
})

export const deleteV1BatchesBatchUuidInternaltransfersItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const deleteV1BatchesBatchUuidBanktransfersItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
      itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
    }),
  ),
})

export const getV1BatchesBatchUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const putV1BatchesBatchUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
})

export const deleteV1BatchesBatchUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
})

export const getV1BatchesBatchUuidApprovalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchApproverSchema),
})

export const getV2AccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ activities: Schema.optionalKey(Schema.Array(AccountV2Schema)) }),
  ),
})

export const getV2AccountsIcanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ican: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The ican of the account to retrieve' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountV2Schema),
})

export const putV2AccountsIcanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ican: Schema.String.annotate({
        description: 'The unique id for the account',
        jsonSchemaExamples: ['12345'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountConfigurationSchema),
})

export const putV2AccountsIcanInternationaldetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ican: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The ican of the account to retrieve' }),
    }),
  ),
})

export const getV2ActivitiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ activities: Schema.optionalKey(Schema.Array(ActivitySchema)) }),
  ),
})

export const getV2PaymentrequestsPaymentRequestCodePaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentRequestCode: Schema.String.annotate({
        description: 'The unique 8-character code identifying the payment request.',
        jsonSchemaExamples: ['1234abcd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentRequestPaymentSchema),
})

export const getV2PaymentrequestsPaymentRequestCodeReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentRequestCode: Schema.String.annotate({
        description: 'The unique 8-character code identifying the payment request.',
        jsonSchemaExamples: ['1234abcd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentRequestReportSchema),
})

export const getV2PaymentrequestsSentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PaymentRequestsSentSchema),
})

export const getV2PaymentrequestsPaymentRequestCodePublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentRequestCode: Schema.String.annotate({
        description: 'The unique 8-character code identifying the payment request.',
        jsonSchemaExamples: ['1234abcd'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicPaymentRequestSchema),
})

export const getV2FxRateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sellCurrency: Schema.String.annotate({
        description: 'The currency the money is currently in',
      }),
      buyCurrency: Schema.String.annotate({
        description: 'The currency the money is being converted to',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FxRateSchema),
})

export const getV2LimitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LimitSchema),
})

export const getV2WebhooksWebhookIdEventsEventTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhookId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The ID of the webhook to test', jsonSchemaExamples: [32] }),
      event: Schema.Literals([
        'LODGEMENT_RECEIVED',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_AUTHORISATION',
        'CARD_SETTLEMENT',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PIS_LODGEMENT_RECEIVED',
      ]).annotate({
        description:
          'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
        jsonSchemaExamples: ['CARD_AUTHORISATION'],
      }),
    }),
  ),
})

export const getV2WebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV2BatchesBatchUuidNewpayeesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The UUID for the batch',
        jsonSchemaExamples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NewPayeesBatchSchema),
})

export const getV2PaymentsPaymentUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentUuid: Schema.String.annotate({
        description: 'The unique id for the transaction.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentRequestPaymentSchema),
})

export const getV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description:
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          jsonSchemaExamples: ['0'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
          jsonSchemaExamples: ['10'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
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
          .annotate({ description: 'total number of batches returned', jsonSchemaExamples: [1] }),
      ),
      items: Schema.optionalKey(Schema.Array(BatchItemInternationalTransferSchema)),
    }),
  ),
})

export const postV2BatchesBatchUuidInternationaltransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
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
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
            jsonSchemaExamples: [2001],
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
          .annotate({ description: 'The ID of the existing payee', jsonSchemaExamples: [15002] }),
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
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            jsonSchemaExamples: [500],
          }),
      ),
      myRef: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The reference on the transaction for your records - not shown to the beneficiary.',
          jsonSchemaExamples: ['Payment to John Smith for Consultancy in device.'],
        }),
      ),
      yourRef: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The reference on the transaction - displayed on the beneficiary bank statement.',
          jsonSchemaExamples: ['ACME LTD - INV 23434'],
        }),
      ),
      paymentReason: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
          jsonSchemaExamples: ['Invoice Payment, Salary/Dividend Payment'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NewBatchItemResponseSchema),
})

export const deleteV2BatchesBatchUuidInternationaltransfersItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      batchUuid: Schema.String.annotate({
        description: 'The uuid of the batch.',
        jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
      }),
      itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
    }),
  ),
})

export const getV2UsersUserIdAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AddressSchema),
})

export const getV2ServicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(BusinessServiceSchema)),
})

export const putV2PaymentrequestsPaymentRequestCodeStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      paymentRequestCode: Schema.String.annotate({
        description: 'The code of the payment request to update',
        jsonSchemaExamples: ['xyzabcde'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(StatusSchema),
})

export const getV3AccountsIcanTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ican: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ description: 'The ican of the account to retrieve' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'The number of records to return. Defaults to 10 - max is 200.',
        }),
      ),
      dateRangeFrom: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({
          description: 'A millisecond epoch time specifying the date range start date.',
        }),
      ),
      dateRangeTo: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'A millisecond epoch time specifying the date range end date.' }),
      ),
      startAfter: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      links: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            rel: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The relationship of this link to the current object - self, next, prev page.',
                jsonSchemaExamples: ['self'],
              }),
            ),
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of the linked page',
                jsonSchemaExamples: [
                  'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                ],
              }),
            ),
          }),
        ),
      ),
      content: Schema.optionalKey(Schema.Array(TransactionSchema)),
    }),
  ),
})
