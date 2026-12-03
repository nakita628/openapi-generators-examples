import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OauthGrantTypeSchema = Schema.Literals([
  'authorization_code',
  'refresh_token',
]).annotate({ jsonSchemaExamples: ['authorization_code'] })

export type OauthGrantType = Schema.Schema.Type<typeof OauthGrantTypeSchema>

export const OauthTokenTypeHintSchema = Schema.Literals(['access_token', 'refresh_token']).annotate(
  { jsonSchemaExamples: ['access_token'] },
)

export type OauthTokenTypeHint = Schema.Schema.Type<typeof OauthTokenTypeHintSchema>

export const ListCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(250),
).annotate({
  description:
    'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
  jsonSchemaExamples: [5],
})

export type ListCount = Schema.Schema.Type<typeof ListCountSchema>

export const BalanceTokenSchema = Schema.String.check(Schema.isPattern(/^bal_.+$/)).annotate({
  jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
})

export type BalanceToken = Schema.Schema.Type<typeof BalanceTokenSchema>

export const ModeSchema = Schema.Literals(['live', 'test']).annotate({
  description: 'Whether this entity was created in live mode or in test mode.',
  jsonSchemaExamples: ['live'],
  readOnly: true,
})

export type Mode = Schema.Schema.Type<typeof ModeSchema>

export const CreatedAtSchema = Schema.String.annotate({
  description:
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  jsonSchemaExamples: ['2024-03-20T09:13:37+00:00'],
  readOnly: true,
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const CurrenciesSchema = Schema.Literals([
  'EUR',
  'GBP',
  'CHF',
  'DKK',
  'NOK',
  'PLN',
  'SEK',
  'USD',
  'CZK',
  'HUF',
  'AUD',
  'CAD',
  'RON',
]).annotate({ jsonSchemaExamples: ['EUR'] })

export type Currencies = Schema.Schema.Type<typeof CurrenciesSchema>

export const BalanceStatusSchema = Schema.Literals(['active', 'inactive']).annotate({
  description: 'The status of the balance.',
  jsonSchemaExamples: ['active'],
})

export type BalanceStatus = Schema.Schema.Type<typeof BalanceStatusSchema>

export const BalanceTransferFrequencySchema = Schema.Literals([
  'every-day',
  'daily',
  'every-monday',
  'every-tuesday',
  'every-wednesday',
  'every-thursday',
  'every-friday',
  'monthly',
  'revenue-day',
  'never',
]).annotate({
  description:
    'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
  jsonSchemaExamples: ['daily'],
})

export type BalanceTransferFrequency = Schema.Schema.Type<typeof BalanceTransferFrequencySchema>

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description: 'A three-character ISO 4217 currency code.',
    jsonSchemaExamples: ['EUR'],
  }),
  value: Schema.String.annotate({
    description: 'A string containing an exact monetary amount in the given currency.',
    jsonSchemaExamples: ['10.00'],
  }),
}).annotate({
  description:
    'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BalanceTransferDestinationTypeSchema = Schema.Literal('bank-account').annotate({
  description:
    'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
  jsonSchemaExamples: ['bank-account'],
})

export type BalanceTransferDestinationType = Schema.Schema.Type<
  typeof BalanceTransferDestinationTypeSchema
>

export const UrlSchema = Schema.Struct({
  href: Schema.String.annotate({
    description: 'The actual URL string.',
    jsonSchemaExamples: ['https://...'],
  }),
  type: Schema.String.annotate({
    description: 'The content type of the page or endpoint the URL points to.',
    jsonSchemaExamples: ['application/hal+json'],
  }),
}).annotate({
  description:
    'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const EntityBalanceSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
    jsonSchemaExamples: ['balance'],
    readOnly: true,
  }),
  id: BalanceTokenSchema.annotate({
    description: 'The identifier uniquely referring to this balance.',
    readOnly: true,
  }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.annotate({
    description: "The balance's ISO 4217 currency code.",
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description:
      'The description or name of the balance. Can be used to denote the purpose of the balance.',
    jsonSchemaExamples: ['Balance description'],
    readOnly: true,
  }),
  status: BalanceStatusSchema.annotate({ readOnly: true }),
  transferFrequency: Schema.optionalKey(
    BalanceTransferFrequencySchema.annotate({ readOnly: true }),
  ),
  transferThreshold: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  transferReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The transfer reference set to be included in all the transfers for this balance.',
      jsonSchemaExamples: ['RF12-3456-7890-1234'],
      readOnly: true,
    }),
  ),
  transferDestination: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(BalanceTransferDestinationTypeSchema),
        bankAccount: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
            jsonSchemaExamples: [123456],
          }),
        ),
        beneficiaryName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The full name of the beneficiary the balance amount is to be transferred to.',
            jsonSchemaExamples: ['John Doe'],
          }),
        ),
      }),
    ).annotate({
      description:
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      readOnly: true,
    }),
  ),
  availableAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  pendingAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityBalance = Schema.Schema.Type<typeof EntityBalanceSchema>

export const UrlNullableSchema = Schema.NullOr(
  Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The actual URL string.',
        jsonSchemaExamples: ['https://...'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The content type of the page or endpoint the URL points to.',
        jsonSchemaExamples: ['application/hal+json'],
      }),
    ),
  }),
).annotate({
  description:
    'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
})

export type UrlNullable = Schema.Schema.Type<typeof UrlNullableSchema>

export const ListLinksSchema = Schema.Struct({
  self: UrlSchema.annotate({ description: 'The URL to the current set of items.' }),
  previous: UrlNullableSchema.annotate({ description: 'The previous set of items, if available.' }),
  next: UrlNullableSchema.annotate({ description: 'The next set of items, if available.' }),
  documentation: UrlSchema,
}).annotate({
  description:
    'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
})

export type ListLinks = Schema.Schema.Type<typeof ListLinksSchema>

export const ErrorResponseSchema = Schema.Struct({
  status: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(400),
    Schema.isLessThanOrEqualTo(599),
  ).annotate({
    description:
      'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
    jsonSchemaExamples: [404],
  }),
  title: Schema.String.annotate({
    description:
      'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
    jsonSchemaExamples: ['Not Found'],
  }),
  detail: Schema.String.annotate({
    description: 'A detailed human-readable description of the error that occurred.',
    jsonSchemaExamples: ['The resource does not exist'],
  }),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
      jsonSchemaExamples: ['description'],
    }),
  ),
  _links: Schema.Struct({
    documentation: Schema.Struct({
      href: Schema.String.annotate({ jsonSchemaExamples: ['https://docs.mollie.com/errors'] }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['text/html'] }),
    }).annotate({ description: 'The URL to the generic Mollie API error handling guide.' }),
  }),
}).annotate({ description: 'An error response object.' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const BalanceReportGroupingSchema = Schema.Literals([
  'status-balances',
  'transaction-categories',
]).annotate({ jsonSchemaExamples: ['status-balances'] })

export type BalanceReportGrouping = Schema.Schema.Type<typeof BalanceReportGroupingSchema>

export const PaymentMethodSchema = Schema.NullOr(
  Schema.Literals([
    'alma',
    'bacs',
    'applepay',
    'bancomatpay',
    'bancontact',
    'banktransfer',
    'belfius',
    'billie',
    'billink',
    'bizum',
    'bitcoin',
    'blik',
    'creditcard',
    'directdebit',
    'eps',
    'giftcard',
    'giropay',
    'googlepay',
    'ideal',
    'in3',
    'inghomepay',
    'kbc',
    'klarnapaylater',
    'klarnapaynow',
    'klarnasliceit',
    'klarna',
    'mbway',
    'mobilepay',
    'multibanco',
    'mybank',
    'paybybank',
    'paypal',
    'paysafecard',
    'przelewy24',
    'riverty',
    'satispay',
    'podiumcadeaukaart',
    'pointofsale',
    'sofort',
    'swish',
    'trustly',
    'twint',
    'vipps',
    'voucher',
    'wero',
  ]),
).annotate({ description: 'The payment method, if applicable', jsonSchemaExamples: ['creditcard'] })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const BalanceCardIssuerSchema = Schema.Literals([
  'amex',
  'maestro',
  'carte-bancaire',
  'other',
]).annotate({ jsonSchemaExamples: ['amex'] })

export type BalanceCardIssuer = Schema.Schema.Type<typeof BalanceCardIssuerSchema>

export const BalanceCardAudienceSchema = Schema.Literals(['corporate', 'other']).annotate({
  jsonSchemaExamples: ['other'],
})

export type BalanceCardAudience = Schema.Schema.Type<typeof BalanceCardAudienceSchema>

export const BalanceCardRegionSchema = Schema.Literals([
  'intra-eea',
  'intra-eu',
  'domestic',
  'other',
]).annotate({ jsonSchemaExamples: ['domestic'] })

export type BalanceCardRegion = Schema.Schema.Type<typeof BalanceCardRegionSchema>

export const BalanceFeeTypeSchema = Schema.Literals([
  'payment-fee',
  'direct-debit-failure-fee',
  'unauthorized-direct-debit-fee',
  'bank-charged-direct-debit-failure-fee',
  'partner-commission',
  'application-fee',
  'capture-fee',
  'refund-fee',
  'chargeback-fee',
  'payment-notification-fee',
  'transfer-notification-fee',
  'payout-fee',
  'fee-discount',
  'fee-reimbursement',
  'platform-volume-fee',
  'platform-connected-organizations-fee',
  'balance-charge-fee',
  '3ds-authentication-attempt-fee',
  'terminal-monthly-fee',
  'acceptance-risk-fee',
  'top-up-fee',
  'payment-gateway-fee',
  'mastercard-specialty-merchant-program-processing-fee',
  'mastercard-specialty-merchant-program-registration-fee',
  'visa-integrity-risk-program-processing-fee',
  'visa-integrity-risk-program-registration-fee',
  'minimum-invoice-amount-fee',
]).annotate({ jsonSchemaExamples: ['payment-fee'] })

export type BalanceFeeType = Schema.Schema.Type<typeof BalanceFeeTypeSchema>

export const BalancePrepaymentPartTypeSchema = Schema.Literals([
  'fee',
  'fee-reimbursement',
  'fee-discount',
  'fee-vat',
  'fee-rounding-compensation',
]).annotate({ jsonSchemaExamples: ['fee'] })

export type BalancePrepaymentPartType = Schema.Schema.Type<typeof BalancePrepaymentPartTypeSchema>

export const BalanceTransactionTypeSchema = Schema.Literals([
  'api-payment-rolling-reserve-release',
  'application-fee',
  'balance-charge-fee',
  'balance-correction',
  'balance-reserve',
  'balance-reserve-return',
  'balance-topup',
  'bank-charged-failure-fee',
  'canceled-transfer',
  'capture',
  'cash-collateral-issuance',
  'cash-collateral-release',
  'chargeback',
  'chargeback-compensation',
  'chargeback-reversal',
  'failed-payment',
  'failed-payment-fee',
  'failed-platform-split-payment',
  'failed-split-payment-compensation',
  'fee-prepayment',
  'held-rolling-reserve',
  'incoming-transfer',
  'invoice-compensation',
  'invoice-rounding-compensation',
  'loan',
  'movement',
  'outgoing-custom-amount-transfer',
  'outgoing-transfer',
  'payment',
  'payment-fee',
  'pending-rolling-reserve',
  'platform-payment-chargeback',
  'platform-payment-refund',
  'post-payment-split-payment',
  'refund',
  'refund-compensation',
  'released-rolling-reserve',
  'repayment',
  'returned-platform-payment-refund',
  'returned-refund',
  'returned-refund-compensation',
  'returned-transfer',
  'reversed-chargeback-compensation',
  'reversed-platform-payment-chargeback',
  'rolling-reserve-hold',
  'rolling-reserve-release',
  'split-payment',
  'split-transaction',
  'to-be-released-rolling-reserve',
  'topup',
]).annotate({ jsonSchemaExamples: ['payment'] })

export type BalanceTransactionType = Schema.Schema.Type<typeof BalanceTransactionTypeSchema>

export const SubTotalsSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of transactions of this type',
      jsonSchemaExamples: [50],
    }),
  ),
  method: Schema.optionalKey(
    PaymentMethodSchema.annotate({ description: 'Payment type of the transactions' }),
  ),
  cardIssuer: Schema.optionalKey(
    Schema.NullOr(BalanceCardIssuerSchema).annotate({
      description: 'In case of payments transactions with card, the card issuer will be available',
    }),
  ),
  cardAudience: Schema.optionalKey(
    Schema.NullOr(BalanceCardAudienceSchema).annotate({
      description:
        'In case of payments trnsactions with card, the card audience will be available.',
    }),
  ),
  cardRegion: Schema.optionalKey(
    Schema.NullOr(BalanceCardRegionSchema).annotate({
      description: 'In case of payments transactions with card, the card region will be available.',
    }),
  ),
  feeType: Schema.optionalKey(
    Schema.NullOr(BalanceFeeTypeSchema).annotate({
      description: 'Present when the transaction represents a fee.',
    }),
  ),
  prepaymentPartType: Schema.optionalKey(
    Schema.NullOr(BalancePrepaymentPartTypeSchema).annotate({
      description:
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    }),
  ),
  transactionType: Schema.optionalKey(
    Schema.NullOr(BalanceTransactionTypeSchema).annotate({
      description: 'Represents the transaction type',
    }),
  ),
})

export type SubTotals = Schema.Schema.Type<typeof SubTotalsSchema>

export const SubTotals2Schema = Schema.Struct({
  'sub-totals': Schema.optionalKey(Schema.NullOr(Schema.Array(SubTotalsSchema))),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of transactions of this type',
      jsonSchemaExamples: [50],
    }),
  ),
  method: Schema.optionalKey(
    PaymentMethodSchema.annotate({ description: 'Payment type of the transactions' }),
  ),
  cardIssuer: Schema.optionalKey(
    Schema.NullOr(BalanceCardIssuerSchema).annotate({
      description: 'In case of payments transactions with card, the card issuer will be available',
    }),
  ),
  cardAudience: Schema.optionalKey(
    Schema.NullOr(BalanceCardAudienceSchema).annotate({
      description:
        'In case of payments trnsactions with card, the card audience will be available.',
    }),
  ),
  cardRegion: Schema.optionalKey(
    Schema.NullOr(BalanceCardRegionSchema).annotate({
      description: 'In case of payments transactions with card, the card region will be available.',
    }),
  ),
  feeType: Schema.optionalKey(
    Schema.NullOr(BalanceFeeTypeSchema).annotate({
      description: 'Present when the transaction represents a fee.',
    }),
  ),
  prepaymentPartType: Schema.optionalKey(
    Schema.NullOr(BalancePrepaymentPartTypeSchema).annotate({
      description:
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    }),
  ),
  transactionType: Schema.optionalKey(
    Schema.NullOr(BalanceTransactionTypeSchema).annotate({
      description: 'Represents the transaction type',
    }),
  ),
})

export type SubTotals2 = Schema.Schema.Type<typeof SubTotals2Schema>

export const SubGroupSchema = Schema.Struct({
  amount: Schema.optionalKey(AmountSchema),
  subtotals: Schema.optionalKey(Schema.NullOr(Schema.Array(SubTotals2Schema))),
})

export type SubGroup = Schema.Schema.Type<typeof SubGroupSchema>

export const EntityBalanceReportSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
    jsonSchemaExamples: ['balance-report'],
    readOnly: true,
  }),
  balanceId: BalanceTokenSchema.annotate({
    description: 'The ID of the balance this report is generated for.',
  }),
  timeZone: Schema.String.annotate({
    description:
      'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
    jsonSchemaExamples: ['Europe/Amsterdam'],
  }),
  from: Schema.String.annotate({
    description:
      "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
    jsonSchemaExamples: ['2025-03-31'],
  }),
  until: Schema.String.annotate({
    description:
      "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
    jsonSchemaExamples: ['2025-03-31'],
  }),
  grouping: BalanceReportGroupingSchema,
  totals: Schema.Struct({
    pendingBalance: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          open: Schema.optionalKey(SubGroupSchema),
          close: Schema.optionalKey(SubGroupSchema),
          pending: Schema.optionalKey(SubGroupSchema),
          movedToAvailable: Schema.optionalKey(SubGroupSchema),
        }),
      ).annotate({
        description: 'The pending balance. Only available if grouping is `status-balances`.',
      }),
    ),
    availableBalance: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          open: Schema.optionalKey(SubGroupSchema),
          movedFromPending: Schema.optionalKey(SubGroupSchema),
          immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
          close: Schema.optionalKey(SubGroupSchema),
        }),
      ).annotate({
        description: 'The available balance. Only available if grouping is `status-balances`.',
      }),
    ),
    open: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        available: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    close: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        available: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    payments: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    refunds: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    chargebacks: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    capital: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    transfers: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    'fee-prepayments': Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    corrections: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
    topups: Schema.optionalKey(
      Schema.Struct({
        pending: Schema.optionalKey(SubGroupSchema),
        movedToAvailable: Schema.optionalKey(SubGroupSchema),
        immediatelyAvailable: Schema.optionalKey(SubGroupSchema),
      }).annotate({ description: 'Only available on `transaction-categories` grouping.' }),
    ),
  }).annotate({
    description:
      "Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a\ntypical grouping looks like.\n\nIf grouping `status-balances` is chosen, the main grouping is as follows:\n\n* `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and `close` sub-group\n* `availableBalance` containing an `open`, `movedFromPending`, `immediatelyAvailable`, and `close` sub-group\n\nIf grouping `transaction-categories` is chosen, the main grouping is as follows:\n\n* `open` and `close` groups, each containing a `pending` and `available` sub-group\n* Transaction type groups such as `payments`, `refunds`, `chargebacks`, `capital`, `transfers`, `fee-prepayments`, `corrections`, `topups`\neach containing a `pending`, `movedToAvailable`, and\n`immediatelyAvailable` sub-group\n\nEach sub-group typically has:\n\n* An `amount` object containing the group's total amount\n* A `count` integer if relevant (for example, counting the number of refunds)\n* A `subtotals` array containing more sub-group objects if applicable",
  }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityBalanceReport = Schema.Schema.Type<typeof EntityBalanceReportSchema>

export const BalanceTransactionTokenSchema = Schema.String.check(
  Schema.isPattern(/^baltr_.+$/),
).annotate({ jsonSchemaExamples: ['baltr_QM24QwzUWR4ev4Xfgyt29d'] })

export type BalanceTransactionToken = Schema.Schema.Type<typeof BalanceTransactionTokenSchema>

export const AmountNullableSchema = Schema.NullOr(
  Schema.Struct({
    currency: Schema.String.annotate({
      description: 'A three-character ISO 4217 currency code.',
      jsonSchemaExamples: ['EUR'],
    }),
    value: Schema.String.annotate({
      description: 'A string containing an exact monetary amount in the given currency.',
      jsonSchemaExamples: ['10.00'],
    }),
  }),
).annotate({
  description:
    'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
})

export type AmountNullable = Schema.Schema.Type<typeof AmountNullableSchema>

export const PaymentTokenSchema = Schema.String.check(Schema.isPattern(/^tr_.+$/)).annotate({
  jsonSchemaExamples: ['tr_5B8cwPMGnU'],
})

export type PaymentToken = Schema.Schema.Type<typeof PaymentTokenSchema>

export const CaptureTokenSchema = Schema.String.check(Schema.isPattern(/^cpt_.+$/)).annotate({
  jsonSchemaExamples: ['cpt_vytxeTZskVKR7C7WgdSP3d'],
})

export type CaptureToken = Schema.Schema.Type<typeof CaptureTokenSchema>

export const RefundTokenSchema = Schema.String.check(Schema.isPattern(/^re_.+$/)).annotate({
  jsonSchemaExamples: ['re_5B8cwPMGnU'],
})

export type RefundToken = Schema.Schema.Type<typeof RefundTokenSchema>

export const ChargebackTokenSchema = Schema.String.check(Schema.isPattern(/^chb_.+$/)).annotate({
  jsonSchemaExamples: ['chb_xFzwUN4ci8HAmSGUACS4J'],
})

export type ChargebackToken = Schema.Schema.Type<typeof ChargebackTokenSchema>

export const TransferTokenSchema = Schema.String.check(Schema.isPattern(/^trf_.+$/)).annotate({
  jsonSchemaExamples: ['trf_nyjwa2'],
})

export type TransferToken = Schema.Schema.Type<typeof TransferTokenSchema>

export const SettlementTokenSchema = Schema.String.check(Schema.isPattern(/^stl_.+$/)).annotate({
  jsonSchemaExamples: ['stl_5B8cwPMGnU'],
})

export type SettlementToken = Schema.Schema.Type<typeof SettlementTokenSchema>

export const InvoiceTokenSchema = Schema.String.check(Schema.isPattern(/^inv_.+$/)).annotate({
  jsonSchemaExamples: ['inv_aHbjjdrUdm'],
})

export type InvoiceToken = Schema.Schema.Type<typeof InvoiceTokenSchema>

export const OrganizationTokenSchema = Schema.String.check(Schema.isPattern(/^org_.+$/)).annotate({
  jsonSchemaExamples: ['org_1234567'],
})

export type OrganizationToken = Schema.Schema.Type<typeof OrganizationTokenSchema>

export const EntityBalanceTransactionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
    jsonSchemaExamples: ['balance-transaction'],
    readOnly: true,
  }),
  id: BalanceTransactionTokenSchema.annotate({
    description: 'The identifier uniquely referring to this balance transaction.',
    readOnly: true,
  }),
  type: BalanceTransactionTypeSchema.annotate({
    description:
      'The type of transaction, for example `payment` or `refund`. Values include the below examples, although this list\nis not definitive.\n\n* Regular payment processing: `payment` `capture` `unauthorized-direct-debit` `failed-payment`\n* Refunds and chargebacks: `refund` `returned-refund` `chargeback` `chargeback-reversal`\n* Settlements: `outgoing-transfer` `canceled-outgoing-transfer` `returned-transfer`\n* Invoicing: `invoice-compensation` `balance-correction`\n* Mollie Connect: `application-fee` `split-payment` `platform-payment-refund` `platform-payment-chargeback`',
  }),
  resultAmount: AmountSchema.annotate({
    description:
      'The final amount that was moved to or from the balance. If the transaction moves funds away from the balance, for\nexample when it concerns a refund, the amount will be negative.',
  }),
  initialAmount: AmountSchema.annotate({
    description:
      'The amount that was to be moved to or from the balance, excluding deductions. If the transaction moves funds away\nfrom the balance, for example when it concerns a refund, the amount will be negative.',
  }),
  deductions: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The total amount of deductions withheld from the movement. For example, if we charge a €0.29 fee on a €10 payment,\nthe deductions amount will be `{"currency":"EUR", "value":"-0.29"}`.\n\nWhen moving funds to a balance, we always round the deduction to a \'real\' amount. Any differences between these\nreal-time rounded amounts and the final invoice will be compensated when the invoice is generated.',
    }),
  ),
  deductionDetails: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        fees: Schema.optionalKey(
          AmountNullableSchema.annotate({
            description: 'The amount deducted for all transaction fees.',
          }),
        ),
        commissions: Schema.optionalKey(
          AmountNullableSchema.annotate({
            description: 'The amount deducted for commissions (e.g Application fees).',
          }),
        ),
        repayments: Schema.optionalKey(
          AmountNullableSchema.annotate({
            description: 'The amount deducted for Mollie Capital repayments.',
          }),
        ),
        reservations: Schema.optionalKey(
          AmountNullableSchema.annotate({
            description: 'The amount deducted for rolling reservations.',
          }),
        ),
      }),
    ).annotate({
      description:
        'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
    }),
  ),
  context: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        paymentId: Schema.optionalKey(PaymentTokenSchema),
        paymentDescription: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Payment Description'] }),
        ),
        captureId: Schema.optionalKey(CaptureTokenSchema),
        captureDescription: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Capture Description'] }),
        ),
        refundId: Schema.optionalKey(RefundTokenSchema),
        refundDescription: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Refund Description'] }),
        ),
        chargebackId: Schema.optionalKey(ChargebackTokenSchema),
        chargebackDescription: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Chargeback Description'] }),
        ),
        transferId: Schema.optionalKey(TransferTokenSchema),
        settlementId: Schema.optionalKey(SettlementTokenSchema),
        invoiceId: Schema.optionalKey(InvoiceTokenSchema),
        payingOwner: Schema.optionalKey(OrganizationTokenSchema),
        paymentOwner: Schema.optionalKey(OrganizationTokenSchema),
        organizationId: Schema.optionalKey(OrganizationTokenSchema),
        feeType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['feeType'] })),
        feeId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['feeId'] })),
      }),
    ).annotate({
      description:
        'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
    }),
  ),
  createdAt: CreatedAtSchema,
})

export type EntityBalanceTransaction = Schema.Schema.Type<typeof EntityBalanceTransactionSchema>

export const ReportTypeSchema = Schema.Literal('transaction-margin').annotate({
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  jsonSchemaExamples: ['transaction-margin'],
})

export type ReportType = Schema.Schema.Type<typeof ReportTypeSchema>

export const CreateReportRequestSchema = Schema.Struct({
  reportType: ReportTypeSchema,
  fromDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
    jsonSchemaExamples: ['2026-08-01'],
  }),
  untilDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
    jsonSchemaExamples: ['2026-08-31'],
  }),
}).annotate({
  description: 'Generate a transaction margin report for your organization over a date range.',
})

export type CreateReportRequest = Schema.Schema.Type<typeof CreateReportRequestSchema>

export const ReportTokenSchema = Schema.String.check(Schema.isPattern(/^rpt_.+$/)).annotate({
  jsonSchemaExamples: ['rpt_XRAG3v9EUyCDcX99pJ2Vc'],
})

export type ReportToken = Schema.Schema.Type<typeof ReportTokenSchema>

export const ReportStatusSchema = Schema.Literals(['pending', 'completed', 'failed']).annotate({
  description: "The report's current status.",
  jsonSchemaExamples: ['completed'],
  readOnly: true,
})

export type ReportStatus = Schema.Schema.Type<typeof ReportStatusSchema>

export const ReportTypeResponseSchema = Schema.Literal('transaction-margin').annotate({
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  jsonSchemaExamples: ['transaction-margin'],
})

export type ReportTypeResponse = Schema.Schema.Type<typeof ReportTypeResponseSchema>

export const CreateReportResponseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
    jsonSchemaExamples: ['report'],
    readOnly: true,
  }),
  id: (() => {
    const M0 = ReportTokenSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  reportType: ReportTypeResponseSchema,
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The start date of the report period. Only present for date-range report types.',
      jsonSchemaExamples: ['2026-08-01'],
      readOnly: true,
    }),
  ),
  untilDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The end date of the report period. Only present for date-range report types.',
      jsonSchemaExamples: ['2026-08-31'],
      readOnly: true,
    }),
  ),
  status: ReportStatusSchema.annotate({ readOnly: true }),
  createdAt: CreatedAtSchema,
  _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type CreateReportResponse = Schema.Schema.Type<typeof CreateReportResponseSchema>

export const ReportStatusReasonCodeSchema = Schema.Literals([
  'generation-failed',
  'validation-failed',
  'empty-report',
]).annotate({
  description: 'A machine-readable code for the failure reason.',
  jsonSchemaExamples: ['generation-failed'],
  readOnly: true,
})

export type ReportStatusReasonCode = Schema.Schema.Type<typeof ReportStatusReasonCodeSchema>

export const ReportStatusReasonSchema = Schema.Struct({
  code: ReportStatusReasonCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable explanation of why the report failed.',
    jsonSchemaExamples: [
      'An error occurred while generating the report. Please try again or contact support if the issue persists.',
    ],
  }),
}).annotate({
  description: 'Present when `status` is `failed`. Explains what went wrong.',
  readOnly: true,
})

export type ReportStatusReason = Schema.Schema.Type<typeof ReportStatusReasonSchema>

export const EntityReportSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
    jsonSchemaExamples: ['report'],
    readOnly: true,
  }),
  id: (() => {
    const M0 = ReportTokenSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  reportType: ReportTypeResponseSchema,
  fromDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The start date of the report period. Only present for date-range report types.',
      jsonSchemaExamples: ['2026-08-01'],
      readOnly: true,
    }),
  ),
  untilDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The end date of the report period. Only present for date-range report types.',
      jsonSchemaExamples: ['2026-08-31'],
      readOnly: true,
    }),
  ),
  status: ReportStatusSchema.annotate({ readOnly: true }),
  statusReason: Schema.optionalKey(ReportStatusReasonSchema),
  createdAt: CreatedAtSchema,
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      jsonSchemaExamples: ['2026-09-01T09:01:12+00:00'],
      readOnly: true,
    }),
  ),
  failedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
      jsonSchemaExamples: ['2026-09-01T09:03:00+00:00'],
      readOnly: true,
    }),
  ),
  downloadExpiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      jsonSchemaExamples: ['2026-09-01T09:16:12+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    download: Schema.optionalKey(
      (() => {
        const M0 = UrlSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A time-limited, pre-signed download link for the report file. Only present when `status` is\n`completed`.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
    documentation: UrlSchema,
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityReport = Schema.Schema.Type<typeof EntityReportSchema>

export const SettlementStatusSchema = Schema.Literals([
  'open',
  'pending',
  'processing',
  'processing-at-bank',
  'paidout',
  'failed',
]).annotate({ description: 'The status of the settlement.', jsonSchemaExamples: ['paidout'] })

export type SettlementStatus = Schema.Schema.Type<typeof SettlementStatusSchema>

export const SettlementMethodSchema = Schema.NullOr(
  Schema.Literals([
    'alma',
    'applicationfee',
    'authorizationreversal',
    'bacs',
    'bancomatpay',
    'bancontact',
    'banktransfer',
    'belfius',
    'billie',
    'billink',
    'bitcoin',
    'bizum',
    'blik',
    'capture',
    'chargeback',
    'creditcard',
    'directdebit',
    'eps',
    'giftcard',
    'giropay',
    'ideal',
    'in3',
    'inghomepay',
    'kbc',
    'kickback',
    'klarna',
    'klarnapaylater',
    'klarnapaynow',
    'klarnasliceit',
    'mbway',
    'mobilepay',
    'multibanco',
    'mybank',
    'paybybank',
    'paypal',
    'paysafecard',
    'podiumcadeaukaart',
    'pointofsale',
    'przelewy24',
    'refund',
    'riverty',
    'rollingreserve',
    'satispay',
    'shiftedfee',
    'sofort',
    'swish',
    'trustly',
    'twint',
    'vipps',
    'voucher',
    'wero',
  ]),
).annotate({
  description:
    'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
  jsonSchemaExamples: ['creditcard'],
})

export type SettlementMethod = Schema.Schema.Type<typeof SettlementMethodSchema>

export const EntitySettlementBaseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
    jsonSchemaExamples: ['settlement'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The identifier uniquely referring to this settlement.',
    jsonSchemaExamples: ['stl_5B8cwPMGnU'],
    readOnly: true,
  }),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  reference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
      jsonSchemaExamples: ['07049691.2406.01'],
      readOnly: true,
    }),
  ),
  settledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
      jsonSchemaExamples: ['2025-03-31T12:54:39+00:00'],
      readOnly: true,
    }),
  ),
  status: SettlementStatusSchema.annotate({ readOnly: true }),
  amount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({ description: 'The total amount of the settlement.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  balanceId: BalanceTokenSchema.annotate({
    description: 'The balance token that the settlement was settled to.',
    readOnly: true,
  }),
  invoiceId: Schema.optionalKey(
    Schema.NullOr(InvoiceTokenSchema).annotate({
      description:
        'The ID of the oldest invoice created for all the periods, if the invoice has been created yet.',
      readOnly: true,
    }),
  ),
  periods: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Struct({
          costs: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'A description of the cost subtotal',
                  jsonSchemaExamples: ['Credit card - Visa debit consumer domestic'],
                }),
                method: SettlementMethodSchema,
                count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of fees',
                  jsonSchemaExamples: [10],
                }),
                rate: Schema.Struct({
                  fixed: AmountNullableSchema,
                  percentage: Schema.NullOr(Schema.String).annotate({
                    jsonSchemaExamples: ['2.5'],
                  }),
                }).annotate({
                  description:
                    'The service rates, further divided into `fixed` and `percentage` costs.\n\nFor pass-through fees, which are charged by an external party rather than at an agreed Mollie\nrate, both `fixed` and `percentage` are `null`.',
                }),
                amountNet: AmountSchema.annotate({
                  description: 'The net total cost, i.e. excluding VAT',
                }),
                amountVat: AmountNullableSchema.annotate({ description: 'The applicable VAT' }),
                amountGross: AmountSchema.annotate({
                  description: 'The gross total cost, i.e. including VAT',
                }),
              }),
            ).annotate({
              description:
                'An array of cost objects, describing the fees withheld for each payment method during this period.',
            }),
          ),
          revenue: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'A description of the revenue subtotal',
                  jsonSchemaExamples: ['Credit card'],
                }),
                method: SettlementMethodSchema,
                count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of payments',
                  jsonSchemaExamples: [10],
                }),
                amountNet: AmountSchema.annotate({
                  description: 'The net total of received funds, i.e. excluding VAT',
                }),
                amountVat: AmountNullableSchema.annotate({ description: 'The applicable VAT' }),
                amountGross: AmountSchema.annotate({
                  description: 'The gross total of received funds, i.e. including VAT',
                }),
              }),
            ).annotate({
              description:
                'An array of revenue objects containing the total revenue for each payment method during this period.',
            }),
          ),
          invoiceId: Schema.optionalKey(
            Schema.NullOr(InvoiceTokenSchema).annotate({
              description:
                'The ID of the invoice created for this period, if the invoice has been created already.',
            }),
          ),
          invoiceReference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The invoice reference, if the invoice has been created already.',
              jsonSchemaExamples: ['MOLR2021.0001399669'],
            }),
          ),
        }),
      ),
    ).annotate({
      description:
        'For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These\ntransactions are grouped into \'period\' objects — one for each calendar month.\n\nFor example, if a settlement includes funds from 15 April until 4 May, it will include two period objects. One for\nall transactions processed between 15 April and 30 April, and one for all transactions between 1 May and 4 May.\n\nPeriod objects are grouped by year, and then by month. So in the above example, the full `periods` collection will\nlook as follows: `{"2024": {"04": {...}, "05": {...}}}`. The year and month in this documentation are referred as `<year>` and `<month>`.\n\nThe example response should give a good idea of what this looks like in practise.',
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({}).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntitySettlementBase = Schema.Schema.Type<typeof EntitySettlementBaseSchema>

export const SettlementIdSchema = SettlementTokenSchema.annotate({
  description: 'The identifier uniquely referring to this settlement.',
  readOnly: true,
})

export type SettlementId = Schema.Schema.Type<typeof SettlementIdSchema>

export const SettlementLinksSchema = Schema.Struct({
  self: UrlSchema,
  payments: Schema.optionalKey(
    UrlSchema.annotate({
      description:
        'The API resource URL of the [payments](list-payments) included in this settlement.',
    }),
  ),
  captures: Schema.optionalKey(
    UrlSchema.annotate({
      description:
        'The API resource URL of the [captures](list-captures) included in this settlement.',
    }),
  ),
  refunds: Schema.optionalKey(
    UrlSchema.annotate({
      description:
        'The API resource URL of the [refunds](list-refunds) deducted from this settlement.',
    }),
  ),
  chargebacks: Schema.optionalKey(
    UrlSchema.annotate({
      description:
        'The API resource URL of the [chargebacks](list-chargebacks) deducted from this settlement.',
    }),
  ),
  invoice: Schema.optionalKey(
    UrlNullableSchema.annotate({
      description: 'The API resource URL of the [invoice](list-invoices).',
    }),
  ),
  documentation: Schema.optionalKey(UrlSchema),
}).annotate({
  description:
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  readOnly: true,
})

export type SettlementLinks = Schema.Schema.Type<typeof SettlementLinksSchema>

export const EntitySettlementSchema = (() => {
  const M0 = EntitySettlementBaseSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(SettlementIdSchema),
    _links: Schema.optionalKey(SettlementLinksSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EntitySettlement = Schema.Schema.Type<typeof EntitySettlementSchema>

export const OpenSettlementIdSchema = Schema.Literal('open').annotate({
  jsonSchemaExamples: ['open'],
  readOnly: true,
})

export type OpenSettlementId = Schema.Schema.Type<typeof OpenSettlementIdSchema>

export const SettlementConvenienceLinksSchema = Schema.Struct({
  self: UrlSchema,
  documentation: Schema.optionalKey(UrlSchema),
}).annotate({
  description:
    "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
  readOnly: true,
})

export type SettlementConvenienceLinks = Schema.Schema.Type<typeof SettlementConvenienceLinksSchema>

export const NextSettlementIdSchema = Schema.Literal('next').annotate({
  jsonSchemaExamples: ['next'],
  readOnly: true,
})

export type NextSettlementId = Schema.Schema.Type<typeof NextSettlementIdSchema>

export const SortingSchema = Schema.Literals(['asc', 'desc']).annotate({
  jsonSchemaExamples: ['desc'],
})

export type Sorting = Schema.Schema.Type<typeof SortingSchema>

export const ProfileTokenSchema = Schema.String.check(Schema.isPattern(/^pfl_.+$/)).annotate({
  description:
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  jsonSchemaExamples: ['pfl_5B8cwPMGnU'],
})

export type ProfileToken = Schema.Schema.Type<typeof ProfileTokenSchema>

export const PaymentLineTypeSchema = Schema.Literals([
  'physical',
  'digital',
  'shipping_fee',
  'discount',
  'store_credit',
  'gift_card',
  'surcharge',
  'tip',
]).annotate({
  description:
    'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
  jsonSchemaExamples: ['physical'],
})

export type PaymentLineType = Schema.Schema.Type<typeof PaymentLineTypeSchema>

export const LineCategoriesSchema = Schema.Literals([
  'eco',
  'gift',
  'meal',
  'sport_culture',
  'additional',
  'consume',
]).annotate({ jsonSchemaExamples: ['eco'] })

export type LineCategories = Schema.Schema.Type<typeof LineCategoriesSchema>

export const PaymentLineItemSchema = Schema.Struct({
  type: Schema.optionalKey(PaymentLineTypeSchema),
  description: Schema.String.annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  quantityUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      jsonSchemaExamples: ['pcs'],
    }),
  ),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
    }),
  ),
  totalAmount: AmountSchema.annotate({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      jsonSchemaExamples: ['21.00'],
    }),
  ),
  vatAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      jsonSchemaExamples: ['9780241661628'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(LineCategoriesSchema).annotate({
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      jsonSchemaExamples: [['meal', 'eco']],
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to an image of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
  productUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
})

export type PaymentLineItem = Schema.Schema.Type<typeof PaymentLineItemSchema>

export const RecurringLineItemSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the recurring item. If not present, the main description of the item will be used.',
      jsonSchemaExamples: ['Gym subscription'],
    }),
  ),
  interval: Schema.String.check(Schema.isPattern(/^(\d+) (days?|weeks?|months?)$/)).annotate({
    description:
      'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
    jsonSchemaExamples: ['12 months'],
  }),
  amount: Schema.optionalKey(
    AmountSchema.annotate({ description: 'Total amount and currency of the recurring item.' }),
  ),
  times: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
      jsonSchemaExamples: [1],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
      jsonSchemaExamples: ['2024-12-12'],
    }),
  ),
})

export type RecurringLineItem = Schema.Schema.Type<typeof RecurringLineItemSchema>

export const PaymentAddressSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the person, for example *Mr.* or *Mrs.*.',
      jsonSchemaExamples: ['Mr.'],
    }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['Piet'],
    }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['Mondriaan'],
    }),
  ),
  organizationName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the organization, in case the addressee is an organization.',
      jsonSchemaExamples: ['Mollie B.V.'],
    }),
  ),
  streetAndNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['Keizersgracht 126'],
    }),
  ),
  streetAdditional: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Any additional addressing details, for example an apartment number.',
      jsonSchemaExamples: ['Apt. 1'],
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['1234AB'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['piet@example.org'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
      jsonSchemaExamples: [31208202070],
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['Amsterdam'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The top-level administrative subdivision of the country. For example: Noord-Holland.',
      jsonSchemaExamples: ['Noord-Holland'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      jsonSchemaExamples: ['NL'],
    }),
  ),
})

export type PaymentAddress = Schema.Schema.Type<typeof PaymentAddressSchema>

export const LocaleSchema = Schema.NullOr(
  Schema.Literals([
    'ca_ES',
    'cs_CZ',
    'da_DK',
    'de_AT',
    'de_CH',
    'de_DE',
    'de_LU',
    'el_GR',
    'en_BE',
    'en_GB',
    'en_NL',
    'en_US',
    'es_ES',
    'fi_FI',
    'fr_BE',
    'fr_FR',
    'fr_LU',
    'hu_HU',
    'is_IS',
    'it_IT',
    'lt_LT',
    'lv_LV',
    'nb_NO',
    'nl_BE',
    'nl_NL',
    'pl_PL',
    'pt_PT',
    'sk_SK',
    'sl_SI',
    'sv_SE',
    'tr_TR',
  ]),
).annotate({
  description: 'Sets the language for customer-facing content and communications.',
  jsonSchemaExamples: ['en_US'],
})

export type Locale = Schema.Schema.Type<typeof LocaleSchema>

export const MetadataSchema = Schema.Union([
  Schema.String,
  Schema.Number,
  Schema.Struct({}),
  Schema.Array(Schema.String),
  Schema.Null,
]).annotate({
  description:
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const CaptureModeSchema = Schema.NullOr(Schema.Literals(['automatic', 'manual'])).annotate({
  description:
    'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
  jsonSchemaExamples: ['manual'],
})

export type CaptureMode = Schema.Schema.Type<typeof CaptureModeSchema>

export const RouteTokenSchema = Schema.String.check(Schema.isPattern(/^rt_.+$/)).annotate({
  jsonSchemaExamples: ['rt_5B8cwPMGnU'],
})

export type RouteToken = Schema.Schema.Type<typeof RouteTokenSchema>

export const RouteDestinationTypeSchema = Schema.Literal('organization').annotate({
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type RouteDestinationType = Schema.Schema.Type<typeof RouteDestinationTypeSchema>

export const EntityPaymentRouteSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
    jsonSchemaExamples: ['route'],
    readOnly: true,
  }),
  id: RouteTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  amount: AmountSchema.annotate({
    description:
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  }),
  destination: Schema.Struct({
    type: RouteDestinationTypeSchema,
    organizationId: OrganizationTokenSchema.annotate({
      description:
        'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    }),
  }).annotate({ description: 'The destination of this portion of the payment.' }),
  createdAt: Schema.String.annotate({
    description:
      'The date and time when the route was created. The date is given in ISO 8601 format.',
    jsonSchemaExamples: ['2024-12-12T10:00:00+00:00'],
    readOnly: true,
  }),
  releaseDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      jsonSchemaExamples: ['2024-12-12'],
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    payment: UrlSchema.annotate({
      description: 'The API resource URL of the [payment](get-payment) that belong to this route.',
    }),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityPaymentRoute = Schema.Schema.Type<typeof EntityPaymentRouteSchema>

export const SequenceTypeSchema = Schema.Literals(['oneoff', 'first', 'recurring']).annotate({
  jsonSchemaExamples: ['oneoff'],
})

export type SequenceType = Schema.Schema.Type<typeof SequenceTypeSchema>

export const SubscriptionTokenSchema = Schema.String.check(Schema.isPattern(/^sub_.+$/)).annotate({
  jsonSchemaExamples: ['sub_5B8cwPMGnU'],
})

export type SubscriptionToken = Schema.Schema.Type<typeof SubscriptionTokenSchema>

export const MandateTokenSchema = Schema.String.check(Schema.isPattern(/^mdt_.+$/)).annotate({
  jsonSchemaExamples: ['mdt_5B8cwPMGnU'],
})

export type MandateToken = Schema.Schema.Type<typeof MandateTokenSchema>

export const CustomerTokenSchema = Schema.String.check(Schema.isPattern(/^cst_.+$/)).annotate({
  jsonSchemaExamples: ['cst_5B8cwPMGnU'],
})

export type CustomerToken = Schema.Schema.Type<typeof CustomerTokenSchema>

export const OrderTokenSchema = Schema.String.check(Schema.isPattern(/^ord_.+$/)).annotate({
  jsonSchemaExamples: ['ord_5B8cwPMGnU'],
})

export type OrderToken = Schema.Schema.Type<typeof OrderTokenSchema>

export const PaymentStatusSchema = Schema.Literals([
  'open',
  'pending',
  'authorized',
  'paid',
  'canceled',
  'expired',
  'failed',
]).annotate({
  description:
    "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
  jsonSchemaExamples: ['open'],
  readOnly: true,
})

export type PaymentStatus = Schema.Schema.Type<typeof PaymentStatusSchema>

export const StatusReasonCardSchemeSchema = Schema.Literals([
  'approved_or_completed_successfully',
  'refer_to_card_issuer',
  'invalid_merchant',
  'capture_card',
  'do_not_honor',
  'error',
  'partial_approval',
  'invalid_transaction',
  'invalid_amount',
  'invalid_issuer',
  'lost_card',
  'stolen_card',
  'insufficient_funds',
  'expired_card',
  'invalid_pin',
  'transaction_not_permitted_to_cardholder',
  'transaction_not_allowed_at_terminal',
  'exceeds_withdrawal_amount_limit',
  'restricted_card',
  'security_violation',
  'exceeds_withdrawal_count_limit',
  'allowable_number_of_pin_tries_exceeded',
  'no_reason_to_decline',
  'cannot_verify_pin',
  'issuer_unavailable',
  'unable_to_route_transaction',
  'duplicate_transaction',
  'system_malfunction',
  'honor_with_id',
  'invalid_card_number',
  'format_error',
  'contact_card_issuer',
  'pin_not_changed',
  'invalid_nonexistent_to_account_specified',
  'invalid_nonexistent_from_account_specified',
  'invalid_nonexistent_account_specified',
  'lifecycle_related',
  'domestic_debit_transaction_not_allowed',
  'policy_related',
  'fraud_security_related',
  'invalid_authorization_life_cycle',
  'purchase_amount_only_no_cash_back_allowed',
  'cryptographic_failure',
  'unacceptable_pin',
  'refer_to_card_issuer_special_condition',
  'pick_up_card_special_condition',
  'vip_approval',
  'invalid_account_number',
  're_enter_transaction',
  'no_action_taken',
  'unable_to_locate_record',
  'file_temporarily_unavailable',
  'no_credit_account',
  'closed_account',
  'no_checking_account',
  'no_savings_account',
  'suspected_fraud',
  'transaction_does_not_fulfill_aml_requirement',
  'pin_data_required',
  'unable_to_locate_previous_message',
  'previous_message_located_inconsistent_data',
  'blocked_first_used',
  'transaction_reversed',
  'credit_issuer_unavailable',
  'pin_cryptographic_error_found',
  'negative_online_cam_result',
  'violation_of_law',
  'force_stip',
  'cash_service_not_available',
  'cashback_request_exceeds_issuer_limit',
  'decline_for_cvv2_failure',
  'transaction_amount_exceeds_pre_authorized_amount',
  'invalid_biller_information',
  'pin_change_unblock_request_declined',
  'unsafe_pin',
  'card_authentication_failed',
  'stop_payment_order',
  'revocation_of_authorization',
  'revocation_of_all_authorizations',
  'forward_to_issuer_xa',
  'forward_to_issuer_xd',
  'unable_to_go_online',
  'additional_customer_authentication_required',
])

export type StatusReasonCardScheme = Schema.Schema.Type<typeof StatusReasonCardSchemeSchema>

export const StatusReasonMerchantSchema = Schema.Literals([
  'merchant_id_not_found',
  'merchant_account_closed',
  'terminal_id_not_found',
  'terminal_closed',
  'invalid_category_code',
  'invalid_currency',
  'missing_cvv2_cvc2',
  'cvv2_not_allowed',
  'merchant_not_registered_vbv',
  'merchant_not_registered_for_amex',
  'transaction_not_permitted_at_terminal',
  'agreement_terminal_not_related',
  'invalid_processor_id',
  'invalid_merchant_data',
  'sub_merchant_account_closed',
])

export type StatusReasonMerchant = Schema.Schema.Type<typeof StatusReasonMerchantSchema>

export const StatusReasonTerminalSchema = Schema.Literals(['terminal_busy', 'terminal_unreachable'])

export type StatusReasonTerminal = Schema.Schema.Type<typeof StatusReasonTerminalSchema>

export const StatusReasonVoucherSchema = Schema.Literals([
  'service_failed',
  'invalid_operation',
  'authorization_error',
  'login_failed_without_reason',
  'invalid_retailer',
  'refer_to_card_issuer',
  'card_does_not_exist',
  'expired_card',
  'card_is_blocked',
  'insufficient_funds',
  'invalid_card_id',
  'card_is_transferred',
  'card_is_not_active',
  'incorrect_purchase_value',
  'card_not_available',
  'wrong_currency',
  'login_failed_unknown_user',
  'login_failed_invalid_password',
  'invalid_pin',
  'invalid_ean_code',
])

export type StatusReasonVoucher = Schema.Schema.Type<typeof StatusReasonVoucherSchema>

export const StatusReasonCardSchemeResponseSchema = Schema.Literals([
  'approved_or_completed_successfully',
  'refer_to_card_issuer',
  'invalid_merchant',
  'capture_card',
  'do_not_honor',
  'error',
  'partial_approval',
  'invalid_transaction',
  'invalid_amount',
  'invalid_issuer',
  'lost_card',
  'stolen_card',
  'insufficient_funds',
  'expired_card',
  'invalid_pin',
  'transaction_not_permitted_to_cardholder',
  'transaction_not_allowed_at_terminal',
  'exceeds_withdrawal_amount_limit',
  'restricted_card',
  'security_violation',
  'exceeds_withdrawal_count_limit',
  'allowable_number_of_pin_tries_exceeded',
  'no_reason_to_decline',
  'cannot_verify_pin',
  'issuer_unavailable',
  'unable_to_route_transaction',
  'duplicate_transaction',
  'system_malfunction',
  'honor_with_id',
  'invalid_card_number',
  'format_error',
  'contact_card_issuer',
  'pin_not_changed',
  'invalid_nonexistent_to_account_specified',
  'invalid_nonexistent_from_account_specified',
  'invalid_nonexistent_account_specified',
  'lifecycle_related',
  'domestic_debit_transaction_not_allowed',
  'policy_related',
  'fraud_security_related',
  'invalid_authorization_life_cycle',
  'purchase_amount_only_no_cash_back_allowed',
  'cryptographic_failure',
  'unacceptable_pin',
  'refer_to_card_issuer_special_condition',
  'pick_up_card_special_condition',
  'vip_approval',
  'invalid_account_number',
  're_enter_transaction',
  'no_action_taken',
  'unable_to_locate_record',
  'file_temporarily_unavailable',
  'no_credit_account',
  'closed_account',
  'no_checking_account',
  'no_savings_account',
  'suspected_fraud',
  'transaction_does_not_fulfill_aml_requirement',
  'pin_data_required',
  'unable_to_locate_previous_message',
  'previous_message_located_inconsistent_data',
  'blocked_first_used',
  'transaction_reversed',
  'credit_issuer_unavailable',
  'pin_cryptographic_error_found',
  'negative_online_cam_result',
  'violation_of_law',
  'force_stip',
  'cash_service_not_available',
  'cashback_request_exceeds_issuer_limit',
  'decline_for_cvv2_failure',
  'transaction_amount_exceeds_pre_authorized_amount',
  'invalid_biller_information',
  'pin_change_unblock_request_declined',
  'unsafe_pin',
  'card_authentication_failed',
  'stop_payment_order',
  'revocation_of_authorization',
  'revocation_of_all_authorizations',
  'forward_to_issuer_xa',
  'forward_to_issuer_xd',
  'unable_to_go_online',
  'additional_customer_authentication_required',
])

export type StatusReasonCardSchemeResponse = Schema.Schema.Type<
  typeof StatusReasonCardSchemeResponseSchema
>

export const StatusReasonMerchantResponseSchema = Schema.Literals([
  'merchant_id_not_found',
  'merchant_account_closed',
  'terminal_id_not_found',
  'terminal_closed',
  'invalid_category_code',
  'invalid_currency',
  'missing_cvv2_cvc2',
  'cvv2_not_allowed',
  'merchant_not_registered_vbv',
  'merchant_not_registered_for_amex',
  'transaction_not_permitted_at_terminal',
  'agreement_terminal_not_related',
  'invalid_processor_id',
  'invalid_merchant_data',
  'sub_merchant_account_closed',
])

export type StatusReasonMerchantResponse = Schema.Schema.Type<
  typeof StatusReasonMerchantResponseSchema
>

export const StatusReasonTerminalResponseSchema = Schema.Literals([
  'terminal_busy',
  'terminal_unreachable',
])

export type StatusReasonTerminalResponse = Schema.Schema.Type<
  typeof StatusReasonTerminalResponseSchema
>

export const StatusReasonVoucherResponseSchema = Schema.Literals([
  'service_failed',
  'invalid_operation',
  'authorization_error',
  'login_failed_without_reason',
  'invalid_retailer',
  'refer_to_card_issuer',
  'card_does_not_exist',
  'expired_card',
  'card_is_blocked',
  'insufficient_funds',
  'invalid_card_id',
  'card_is_transferred',
  'card_is_not_active',
  'incorrect_purchase_value',
  'card_not_available',
  'wrong_currency',
  'login_failed_unknown_user',
  'login_failed_invalid_password',
  'invalid_pin',
  'invalid_ean_code',
])

export type StatusReasonVoucherResponse = Schema.Schema.Type<
  typeof StatusReasonVoucherResponseSchema
>

export const StatusReasonSchema = Schema.NullOr(
  Schema.Struct({
    code: Schema.String.annotate({
      description: "A machine-readable code that indicates the reason for the payment's status.",
      jsonSchemaExamples: ['insufficient_funds'],
    }).check(
      Schema.makeFilter((input) =>
        Schema.is(
          Schema.Union([
            StatusReasonCardSchemeResponseSchema,
            StatusReasonMerchantResponseSchema,
            StatusReasonTerminalResponseSchema,
            StatusReasonVoucherResponseSchema,
          ]),
        )(input),
      ),
    ),
    message: Schema.String.annotate({
      description:
        'A description of the status reason, localized according to the payment `locale`.',
      jsonSchemaExamples: [
        'The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.',
      ],
    }),
  }),
).annotate({
  description:
    'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
  readOnly: true,
})

export type StatusReason = Schema.Schema.Type<typeof StatusReasonSchema>

export const PaymentDetailsCardAuditionSchema = Schema.NullOr(
  Schema.Literals(['consumer', 'business']),
).annotate({
  description: "The card's target audience, if known.",
  jsonSchemaExamples: ['consumer'],
})

export type PaymentDetailsCardAudition = Schema.Schema.Type<typeof PaymentDetailsCardAuditionSchema>

export const PaymentDetailsCardLabelSchema = Schema.NullOr(
  Schema.Literals([
    'American Express',
    'Carta Si',
    'Carte Bleue',
    'Cartes Bancaires',
    'Dankort',
    'Diners Club',
    'Discover',
    'JCB',
    'Laser',
    'Maestro',
    'Mastercard',
    'Unionpay',
    'Visa',
    'Vpay',
  ]),
).annotate({ description: "The card's label, if known.", jsonSchemaExamples: ['Mastercard'] })

export type PaymentDetailsCardLabel = Schema.Schema.Type<typeof PaymentDetailsCardLabelSchema>

export const PaymentDetailsCardFundingSchema = Schema.NullOr(
  Schema.Literals(['debit', 'credit', 'prepaid', 'deferred-debit']),
).annotate({ description: 'The card type.', jsonSchemaExamples: ['credit'] })

export type PaymentDetailsCardFunding = Schema.Schema.Type<typeof PaymentDetailsCardFundingSchema>

export const PaymentDetailsCardSecuritySchema = Schema.NullOr(
  Schema.Literals(['normal', '3dsecure']),
).annotate({
  description: 'The level of security applied during card processing.',
  jsonSchemaExamples: ['normal'],
})

export type PaymentDetailsCardSecurity = Schema.Schema.Type<typeof PaymentDetailsCardSecuritySchema>

export const PaymentDetailsFeeRegionSchema = Schema.NullOr(
  Schema.Literals([
    'american-express',
    'amex-intra-eea',
    'carte-bancaire',
    'cartes-bancaires-business',
    'cartes-bancaires-consumer',
    'domestic',
    'inter',
    'intra-eu',
    'intra-eu-corporate',
    'intra_eea',
    'maestro',
    'mastercard-credit-business-domestic',
    'mastercard-credit-consumer-domestic',
    'mastercard-credit-consumer-intra-eea',
    'mastercard-debit-business-domestic',
    'mastercard-debit-business-intra-eea',
    'mastercard-debit-consumer-domestic',
    'mastercard-debit-consumer-inter',
    'mastercard-debit-consumer-intra-eea',
    'other',
    'visa-credit-business-domestic',
    'visa-credit-consumer-domestic',
    'visa-credit-consumer-inter',
    'visa-credit-consumer-intra-eea',
    'visa-debit-business-domestic',
    'visa-debit-business-intra-eea',
    'visa-debit-consumer-domestic',
    'visa-debit-consumer-inter',
    'visa-debit-consumer-intra-eea',
  ]),
).annotate({ description: 'The applicable card fee region.', jsonSchemaExamples: ['maestro'] })

export type PaymentDetailsFeeRegion = Schema.Schema.Type<typeof PaymentDetailsFeeRegionSchema>

export const PaymentDetailsFailureReasonSchema = Schema.NullOr(
  Schema.Literals([
    'authentication_abandoned',
    'authentication_failed',
    'authentication_required',
    'authentication_unavailable_acs',
    'card_declined',
    'card_expired',
    'inactive_card',
    'insufficient_funds',
    'invalid_cvv',
    'invalid_card_holder_name',
    'invalid_card_number',
    'invalid_card_type',
    'possible_fraud',
    'refused_by_issuer',
    'unknown_reason',
  ]),
).annotate({
  description: 'A failure code to help understand why the payment failed.',
  jsonSchemaExamples: ['card_declined'],
})

export type PaymentDetailsFailureReason = Schema.Schema.Type<
  typeof PaymentDetailsFailureReasonSchema
>

export const PaymentDetailsWalletSchema = Schema.NullOr(
  Schema.Literals(['applepay', 'googlepay']),
).annotate({
  description: 'The wallet used when creating the payment.',
  jsonSchemaExamples: ['applepay'],
})

export type PaymentDetailsWallet = Schema.Schema.Type<typeof PaymentDetailsWalletSchema>

export const PaymentDetailsSellerProtectionSchema = Schema.NullOr(
  Schema.Literals(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE']),
).annotate({
  description:
    "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
  jsonSchemaExamples: ['ELIGIBLE'],
})

export type PaymentDetailsSellerProtection = Schema.Schema.Type<
  typeof PaymentDetailsSellerProtectionSchema
>

export const PaymentDetailsCardAuditionResponseSchema = Schema.NullOr(
  Schema.Literals(['consumer', 'business']),
).annotate({
  description: "The card's target audience, if known.",
  jsonSchemaExamples: ['consumer'],
})

export type PaymentDetailsCardAuditionResponse = Schema.Schema.Type<
  typeof PaymentDetailsCardAuditionResponseSchema
>

export const PaymentDetailsCardLabelResponseSchema = Schema.NullOr(
  Schema.Literals([
    'American Express',
    'Carta Si',
    'Carte Bleue',
    'Cartes Bancaires',
    'Dankort',
    'Diners Club',
    'Discover',
    'JCB',
    'Laser',
    'Maestro',
    'Mastercard',
    'Unionpay',
    'Visa',
    'Vpay',
  ]),
).annotate({ description: "The card's label, if known.", jsonSchemaExamples: ['Mastercard'] })

export type PaymentDetailsCardLabelResponse = Schema.Schema.Type<
  typeof PaymentDetailsCardLabelResponseSchema
>

export const PaymentDetailsCardFundingResponseSchema = Schema.NullOr(
  Schema.Literals(['debit', 'credit', 'prepaid', 'deferred-debit']),
).annotate({ description: 'The card type.', jsonSchemaExamples: ['credit'] })

export type PaymentDetailsCardFundingResponse = Schema.Schema.Type<
  typeof PaymentDetailsCardFundingResponseSchema
>

export const PaymentDetailsCardSecurityResponseSchema = Schema.NullOr(
  Schema.Literals(['normal', '3dsecure']),
).annotate({
  description: 'The level of security applied during card processing.',
  jsonSchemaExamples: ['normal'],
})

export type PaymentDetailsCardSecurityResponse = Schema.Schema.Type<
  typeof PaymentDetailsCardSecurityResponseSchema
>

export const PaymentDetailsFeeRegionResponseSchema = Schema.NullOr(
  Schema.Literals([
    'american-express',
    'amex-intra-eea',
    'carte-bancaire',
    'cartes-bancaires-business',
    'cartes-bancaires-consumer',
    'domestic',
    'inter',
    'intra-eu',
    'intra-eu-corporate',
    'intra_eea',
    'maestro',
    'mastercard-credit-business-domestic',
    'mastercard-credit-consumer-domestic',
    'mastercard-credit-consumer-intra-eea',
    'mastercard-debit-business-domestic',
    'mastercard-debit-business-intra-eea',
    'mastercard-debit-consumer-domestic',
    'mastercard-debit-consumer-inter',
    'mastercard-debit-consumer-intra-eea',
    'other',
    'visa-credit-business-domestic',
    'visa-credit-consumer-domestic',
    'visa-credit-consumer-inter',
    'visa-credit-consumer-intra-eea',
    'visa-debit-business-domestic',
    'visa-debit-business-intra-eea',
    'visa-debit-consumer-domestic',
    'visa-debit-consumer-inter',
    'visa-debit-consumer-intra-eea',
  ]),
).annotate({ description: 'The applicable card fee region.', jsonSchemaExamples: ['maestro'] })

export type PaymentDetailsFeeRegionResponse = Schema.Schema.Type<
  typeof PaymentDetailsFeeRegionResponseSchema
>

export const PaymentDetailsFailureReasonResponseSchema = Schema.NullOr(
  Schema.Literals([
    'authentication_abandoned',
    'authentication_failed',
    'authentication_required',
    'authentication_unavailable_acs',
    'card_declined',
    'card_expired',
    'inactive_card',
    'insufficient_funds',
    'invalid_cvv',
    'invalid_card_holder_name',
    'invalid_card_number',
    'invalid_card_type',
    'possible_fraud',
    'refused_by_issuer',
    'unknown_reason',
  ]),
).annotate({
  description: 'A failure code to help understand why the payment failed.',
  jsonSchemaExamples: ['card_declined'],
})

export type PaymentDetailsFailureReasonResponse = Schema.Schema.Type<
  typeof PaymentDetailsFailureReasonResponseSchema
>

export const PaymentDetailsWalletResponseSchema = Schema.NullOr(
  Schema.Literals(['applepay', 'googlepay']),
).annotate({
  description: 'The wallet used when creating the payment.',
  jsonSchemaExamples: ['applepay'],
})

export type PaymentDetailsWalletResponse = Schema.Schema.Type<
  typeof PaymentDetailsWalletResponseSchema
>

export const PaymentDetailsSellerProtectionResponseSchema = Schema.NullOr(
  Schema.Literals([
    'ELIGIBLE',
    'PARTIALLY_ELIGIBLE',
    'NOT_ELIGIBLE',
    'Eligible',
    'Ineligible',
    'Partially Eligible - INR Only',
    'Partially Eligible - Unauth Only',
    'Partially Eligible',
    'None',
    'Active',
    'Fraud Control - Unauth Premium Eligible',
  ]),
).annotate({
  description:
    "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
  jsonSchemaExamples: ['ELIGIBLE'],
})

export type PaymentDetailsSellerProtectionResponse = Schema.Schema.Type<
  typeof PaymentDetailsSellerProtectionResponseSchema
>

export const PaymentDetailsSchema = Schema.NullOr(
  Schema.Struct({
    consumerName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
        jsonSchemaExamples: ['John Doe'],
      }),
    ),
    consumerAccount: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
        jsonSchemaExamples: ['NL91ABNA0417164300'],
      }),
    ),
    consumerBic: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The BIC of the customer's bank account, if applicable.",
        jsonSchemaExamples: ['ABNANL2A'],
      }),
    ),
    shippingAddress: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
      }),
    ),
    cardNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The customer's masked card number.",
        jsonSchemaExamples: ['************1234'],
      }),
    ),
    bankName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the bank that the customer will need to make the bank transfer payment towards.',
        jsonSchemaExamples: ['Mollie Bank'],
      }),
    ),
    bankAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The bank account number the customer will need to make the bank transfer payment towards.',
        jsonSchemaExamples: ['NL91ABNA0417164300'],
      }),
    ),
    bankBic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The BIC of the bank the customer will need to make the bank transfer payment towards.',
        jsonSchemaExamples: ['ABNANL2A'],
      }),
    ),
    transferReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    bizumReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Bizum payment reference of the transaction.',
        jsonSchemaExamples: ['2901tq2ure1d'],
      }),
    ),
    cardFingerprint: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A unique fingerprint for this specific card. Can be used to identify returning customers.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    cardHolder: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The customer's name as shown on their card.",
        jsonSchemaExamples: ['John Doe'],
      }),
    ),
    cardAudience: Schema.optionalKey(PaymentDetailsCardAuditionResponseSchema),
    cardLabel: Schema.optionalKey(PaymentDetailsCardLabelResponseSchema),
    cardCountryCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
        jsonSchemaExamples: ['NL'],
      }),
    ),
    cardExpiryDate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The expiry date (`MM/YY`) of the card as displayed on the card.',
        jsonSchemaExamples: ['12/25'],
      }),
    ),
    cardFunding: Schema.optionalKey(PaymentDetailsCardFundingResponseSchema),
    cardSecurity: Schema.optionalKey(
      Schema.NullOr(PaymentDetailsCardSecurityResponseSchema).annotate({
        description:
          'The level of security applied during card processing.\n\nPossible values: `normal` `3dsecure`',
      }),
    ),
    feeRegion: Schema.optionalKey(PaymentDetailsFeeRegionResponseSchema),
    cardMaskedNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The first6 and last4 digits of the card number.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    card3dsEci: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
        jsonSchemaExamples: ['...'],
      }),
    ),
    cardBin: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The first6 digit of the card bank identification number.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    cardIssuer: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The issuer of the Card.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    failureReason: Schema.optionalKey(
      PaymentDetailsFailureReasonResponseSchema.annotate({
        description: 'A failure code to help understand why the payment failed.',
      }),
    ),
    failureMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
        jsonSchemaExamples: ['Your card was declined.'],
      }),
    ),
    wallet: Schema.optionalKey(
      PaymentDetailsWalletResponseSchema.annotate({
        description: 'The wallet used when creating the payment.',
      }),
    ),
    multibancoReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Multibanco payment reference of the transaction.',
        jsonSchemaExamples: [123456789],
      }),
    ),
    multibancoEntity: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Multibanco entity reference of the transaction.',
        jsonSchemaExamples: [98765],
      }),
    ),
    paypalReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "PayPal's reference for the payment.",
        jsonSchemaExamples: ['...'],
      }),
    ),
    paypalPayerId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "ID of the customer's PayPal account.",
        jsonSchemaExamples: ['...'],
      }),
    ),
    sellerProtection: Schema.optionalKey(
      PaymentDetailsSellerProtectionResponseSchema.annotate({
        description:
          "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, if the information is made available by PayPal.\n\nClassic values: `Eligible` `Ineligible` `Partially Eligible - INR Only`\n`Partially Eligible - Unauth Only` `PartiallyEligible` `None` `Active`\n`Fraud Control - Unauth Premium Eligible`\n\nCurrent values: `ELIGIBLE` `PARTIALLY_ELIGIBLE` `NOT_ELIGIBLE`\n\n_Note:_ Classic values are legacy and may still appear in older payments.",
      }),
    ),
    paypalFee: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if\nPayPal will not charge a fee for this transaction.',
      }),
    ),
    customerReference: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    terminalId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the terminal device where the payment took place on.',
        jsonSchemaExamples: ['term_12345'],
      }),
    ),
    maskedNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The first 6 digits & last 4 digits of the customer's masked card number.",
        jsonSchemaExamples: ['...'],
      }),
    ),
    creditorIdentifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    dueDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
        jsonSchemaExamples: ['2025-01-01'],
      }),
    ),
    signatureDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
        jsonSchemaExamples: ['2024-03-20'],
      }),
    ),
    bankReasonCode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    bankReason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A human-friendly description of the failure reason.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    endToEndIdentifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The end-to-end identifier you provided in the batch file.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    mandateReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The mandate reference you provided in the batch file.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    batchReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The batch reference you provided in the batch file.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    fileReference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The file reference you provided in the batch file.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    qrCode: Schema.optionalKey(
      Schema.Struct({
        height: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The height of the QR code image in pixels.',
            jsonSchemaExamples: [300],
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The width of the QR code image in pixels.',
            jsonSchemaExamples: [300],
          }),
        ),
        src: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The URL to the QR code image.',
            jsonSchemaExamples: ['https://www.mollie.com/images/qr-code.png'],
          }),
        ),
      }).annotate({
        description:
          '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
      }),
    ),
    voucherNumber: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    giftcards: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'An array of detail objects for each gift card that was used on this payment, if any.',
      }),
    ),
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description: 'For payments with vouchers: the brand name of the first voucher applied.',
        jsonSchemaExamples: ['...'],
      }),
    ),
    vouchers: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          'An array of detail objects for each voucher that was used on this payment, if any.',
      }),
    ),
    remainderAmount: Schema.optionalKey(
      AmountSchema.annotate({
        description:
          'An amount object for the amount that remained after all gift cards or vouchers were applied.',
      }),
    ),
    remainderMethod: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
        jsonSchemaExamples: ['creditcard'],
      }),
    ),
    remainderDetails: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          '**Optional include.** The full payment method details of the remainder payment.',
      }),
    ),
  }),
).annotate({
  description:
    "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
  readOnly: true,
})

export type PaymentDetails = Schema.Schema.Type<typeof PaymentDetailsSchema>

export const TestmodeCreateSchema = Schema.NullOr(Schema.Boolean).annotate({
  description:
    'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  jsonSchemaExamples: [false],
  writeOnly: true,
})

export type TestmodeCreate = Schema.Schema.Type<typeof TestmodeCreateSchema>

export const EntityPaymentSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      jsonSchemaExamples: ['payment'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      jsonSchemaExamples: ['Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
    }),
  ),
  amountRefunded: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountRemaining: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountCaptured: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already captured for this payment. Only available when this payment supports captures.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountChargedBack: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      jsonSchemaExamples: ['https://example.org/redirect'],
    }),
  ),
  cancelUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      jsonSchemaExamples: ['https://example.org/cancel'],
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      jsonSchemaExamples: ['https://example.org/webhooks'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        (() => {
          const M0 = PaymentLineItemSchema
          const M1 = Schema.Struct({
            recurring: Schema.optionalKey(
              RecurringLineItemSchema.annotate({
                description:
                  'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ).annotate({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    (() => {
      const M0 = PaymentAddressSchema
      const M1 = Schema.Struct({
        organizationName: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleSchema).annotate({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ),
    ).annotate({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      jsonSchemaExamples: ['BE'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(Schema.Unknown),
  issuer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      jsonSchemaExamples: ['ideal_INGBNL2A'],
      writeOnly: true,
    }),
  ),
  restrictPaymentMethodsToCountry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      jsonSchemaExamples: ['NL'],
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  captureMode: Schema.optionalKey(CaptureModeSchema),
  captureDelay: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+ (hours?|days?)$/))).annotate({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      jsonSchemaExamples: ['8 hours'],
    }),
  ),
  captureBefore: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  applicationFee: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        amount: AmountSchema.annotate({
          description:
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
        }),
        description: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          jsonSchemaExamples: ['Platform fee'],
        }),
      }),
    ).annotate({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    }),
  ),
  routing: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EntityPaymentRouteSchema)).annotate({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    }),
  ),
  sequenceType: Schema.optionalKey(
    SequenceTypeSchema.annotate({
      description:
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
    }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.NullOr(SubscriptionTokenSchema).annotate({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(CustomerTokenSchema).annotate({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.NullOr(OrderTokenSchema).annotate({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(PaymentStatusSchema.annotate({ readOnly: true })),
  statusReason: Schema.optionalKey(StatusReasonSchema),
  isCancelable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  details: Schema.optionalKey(PaymentDetailsSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  authorizedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  failedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      jsonSchemaExamples: ['2025-01-01'],
      writeOnly: true,
    }),
  ),
  storeCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      jsonSchemaExamples: [true],
      writeOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      checkout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
        }),
      ),
      mobileAppCheckout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
        }),
      ),
      changePaymentState: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
        }),
      ),
      dashboard: UrlSchema.annotate({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
        }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
        }),
      ),
      captures: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
        }),
      ),
      settlement: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
        }),
      ),
      customer: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [customer](get-customer).',
        }),
      ),
      mandate: Schema.optionalKey(
        UrlSchema.annotate({ description: 'The API resource URL of the [mandate](get-mandate).' }),
      ),
      subscription: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [subscription](get-subscription).',
        }),
      ),
      order: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
        }),
      ),
      terminal: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
      status: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
        }),
      ),
      payOnline: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityPayment = Schema.Schema.Type<typeof EntityPaymentSchema>

export const MethodSchema = Schema.NullOr(
  Schema.Literals([
    'alma',
    'applepay',
    'bacs',
    'bancomatpay',
    'bancontact',
    'banktransfer',
    'belfius',
    'billie',
    'billink',
    'bizum',
    'blik',
    'creditcard',
    'directdebit',
    'eps',
    'giftcard',
    'ideal',
    'in3',
    'kbc',
    'klarna',
    'mbway',
    'mobilepay',
    'multibanco',
    'mybank',
    'paybybank',
    'paypal',
    'paysafecard',
    'pointofsale',
    'przelewy24',
    'riverty',
    'satispay',
    'swish',
    'trustly',
    'twint',
    'vipps',
    'voucher',
    'wero',
  ]),
).annotate({ jsonSchemaExamples: ['ideal'] })

export type Method = Schema.Schema.Type<typeof MethodSchema>

export const PaymentLineTypeResponseSchema = Schema.Literals([
  'physical',
  'digital',
  'shipping_fee',
  'discount',
  'store_credit',
  'gift_card',
  'surcharge',
  'tip',
]).annotate({
  description:
    'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
  jsonSchemaExamples: ['physical'],
})

export type PaymentLineTypeResponse = Schema.Schema.Type<typeof PaymentLineTypeResponseSchema>

export const LineCategoriesResponseSchema = Schema.Literals([
  'eco',
  'gift',
  'meal',
  'sport_culture',
  'additional',
  'consume',
]).annotate({ jsonSchemaExamples: ['eco'] })

export type LineCategoriesResponse = Schema.Schema.Type<typeof LineCategoriesResponseSchema>

export const PaymentLineItemResponseSchema = Schema.Struct({
  type: Schema.optionalKey(PaymentLineTypeResponseSchema),
  description: Schema.String.annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  quantityUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      jsonSchemaExamples: ['pcs'],
    }),
  ),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
    }),
  ),
  totalAmount: AmountSchema.annotate({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      jsonSchemaExamples: ['21.00'],
    }),
  ),
  vatAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      jsonSchemaExamples: ['9780241661628'],
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(LineCategoriesResponseSchema).annotate({
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      jsonSchemaExamples: [['meal', 'eco']],
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to an image of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
  productUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
})

export type PaymentLineItemResponse = Schema.Schema.Type<typeof PaymentLineItemResponseSchema>

export const LocaleResponseSchema = Schema.NullOr(
  Schema.Literals([
    'ca_ES',
    'cs_CZ',
    'da_DK',
    'de_AT',
    'de_CH',
    'de_DE',
    'de_LU',
    'el_GR',
    'en_BE',
    'en_GB',
    'en_NL',
    'en_US',
    'es_ES',
    'fi_FI',
    'fr_BE',
    'fr_FR',
    'fr_LU',
    'hu_HU',
    'is_IS',
    'it_IT',
    'lt_LT',
    'lv_LV',
    'nb_NO',
    'nl_BE',
    'nl_NL',
    'pl_PL',
    'pt_PT',
    'sk_SK',
    'sl_SI',
    'sv_SE',
    'tr_TR',
  ]),
).annotate({
  description: 'Sets the language for customer-facing content and communications.',
  jsonSchemaExamples: ['en_US'],
})

export type LocaleResponse = Schema.Schema.Type<typeof LocaleResponseSchema>

export const CaptureModeResponseSchema = Schema.NullOr(
  Schema.Literals(['automatic', 'manual']),
).annotate({
  description:
    'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
  jsonSchemaExamples: ['manual'],
})

export type CaptureModeResponse = Schema.Schema.Type<typeof CaptureModeResponseSchema>

export const RouteDestinationTypeResponseSchema = Schema.Literal('organization').annotate({
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type RouteDestinationTypeResponse = Schema.Schema.Type<
  typeof RouteDestinationTypeResponseSchema
>

export const EntityPaymentRouteResponseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
    jsonSchemaExamples: ['route'],
    readOnly: true,
  }),
  id: RouteTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  amount: AmountSchema.annotate({
    description:
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  }),
  destination: Schema.Struct({
    type: RouteDestinationTypeResponseSchema,
    organizationId: OrganizationTokenSchema.annotate({
      description:
        'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    }),
  }).annotate({ description: 'The destination of this portion of the payment.' }),
  createdAt: Schema.String.annotate({
    description:
      'The date and time when the route was created. The date is given in ISO 8601 format.',
    jsonSchemaExamples: ['2024-12-12T10:00:00+00:00'],
    readOnly: true,
  }),
  releaseDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      jsonSchemaExamples: ['2024-12-12'],
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    payment: UrlSchema.annotate({
      description: 'The API resource URL of the [payment](get-payment) that belong to this route.',
    }),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityPaymentRouteResponse = Schema.Schema.Type<typeof EntityPaymentRouteResponseSchema>

export const SequenceTypeResponseSchema = Schema.Literals([
  'oneoff',
  'first',
  'recurring',
]).annotate({ jsonSchemaExamples: ['oneoff'] })

export type SequenceTypeResponse = Schema.Schema.Type<typeof SequenceTypeResponseSchema>

export const EntityPaymentResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      jsonSchemaExamples: ['payment'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      jsonSchemaExamples: ['Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
    }),
  ),
  amountRefunded: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountRemaining: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountCaptured: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already captured for this payment. Only available when this payment supports captures.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountChargedBack: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      jsonSchemaExamples: ['https://example.org/redirect'],
    }),
  ),
  cancelUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      jsonSchemaExamples: ['https://example.org/cancel'],
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      jsonSchemaExamples: ['https://example.org/webhooks'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        (() => {
          const M0 = PaymentLineItemResponseSchema
          const M1 = Schema.Struct({
            recurring: Schema.optionalKey(
              RecurringLineItemSchema.annotate({
                description:
                  'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ).annotate({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    (() => {
      const M0 = PaymentAddressSchema
      const M1 = Schema.Struct({
        organizationName: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleResponseSchema).annotate({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ),
    ).annotate({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      jsonSchemaExamples: ['BE'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(Schema.Unknown),
  issuer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      jsonSchemaExamples: ['ideal_INGBNL2A'],
      writeOnly: true,
    }),
  ),
  restrictPaymentMethodsToCountry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      jsonSchemaExamples: ['NL'],
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  captureMode: Schema.optionalKey(CaptureModeResponseSchema),
  captureDelay: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+ (hours?|days?)$/))).annotate({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      jsonSchemaExamples: ['8 hours'],
    }),
  ),
  captureBefore: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  applicationFee: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        amount: AmountSchema.annotate({
          description:
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
        }),
        description: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          jsonSchemaExamples: ['Platform fee'],
        }),
      }),
    ).annotate({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    }),
  ),
  routing: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EntityPaymentRouteResponseSchema)).annotate({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    }),
  ),
  sequenceType: Schema.optionalKey(
    SequenceTypeResponseSchema.annotate({
      description:
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
    }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.NullOr(SubscriptionTokenSchema).annotate({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(CustomerTokenSchema).annotate({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.NullOr(OrderTokenSchema).annotate({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(PaymentStatusSchema.annotate({ readOnly: true })),
  statusReason: Schema.optionalKey(StatusReasonSchema),
  isCancelable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  details: Schema.optionalKey(PaymentDetailsSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  authorizedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  failedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      jsonSchemaExamples: ['2025-01-01'],
      writeOnly: true,
    }),
  ),
  storeCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      jsonSchemaExamples: [true],
      writeOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      checkout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
        }),
      ),
      mobileAppCheckout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
        }),
      ),
      changePaymentState: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
        }),
      ),
      dashboard: UrlSchema.annotate({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
        }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
        }),
      ),
      captures: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
        }),
      ),
      settlement: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
        }),
      ),
      customer: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [customer](get-customer).',
        }),
      ),
      mandate: Schema.optionalKey(
        UrlSchema.annotate({ description: 'The API resource URL of the [mandate](get-mandate).' }),
      ),
      subscription: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [subscription](get-subscription).',
        }),
      ),
      order: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
        }),
      ),
      terminal: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
      status: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
        }),
      ),
      payOnline: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityPaymentResponse = Schema.Schema.Type<typeof EntityPaymentResponseSchema>

export const MethodResponseSchema = Schema.NullOr(
  Schema.Literals([
    'alma',
    'applepay',
    'bacs',
    'bancomatpay',
    'bancontact',
    'banktransfer',
    'belfius',
    'billie',
    'billink',
    'bizum',
    'blik',
    'creditcard',
    'directdebit',
    'eps',
    'giftcard',
    'ideal',
    'in3',
    'kbc',
    'klarna',
    'mbway',
    'mobilepay',
    'multibanco',
    'mybank',
    'paybybank',
    'paypal',
    'paysafecard',
    'pointofsale',
    'przelewy24',
    'riverty',
    'satispay',
    'swish',
    'trustly',
    'twint',
    'vipps',
    'voucher',
    'wero',
    'klarnapaylater',
    'klarnapaynow',
    'klarnasliceit',
    'payconiq',
  ]),
).annotate({ jsonSchemaExamples: ['ideal'] })

export type MethodResponse = Schema.Schema.Type<typeof MethodResponseSchema>

export const PaymentResponseSchema = (() => {
  const M0 = EntityPaymentResponseSchema
  const M1 = Schema.Struct({
    method: Schema.optionalKey(
      MethodResponseSchema.annotate({
        description:
          'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PaymentResponse = Schema.Schema.Type<typeof PaymentResponseSchema>

export const SettlementModeSchema = Schema.Literal('live').annotate({
  description:
    'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
  jsonSchemaExamples: ['live'],
  readOnly: true,
})

export type SettlementMode = Schema.Schema.Type<typeof SettlementModeSchema>

export const SettlementPaymentStatusSchema = Schema.Literal('paid').annotate({
  description: "The payment's status. Settlement payments always have a status of `paid`.",
  jsonSchemaExamples: ['paid'],
  readOnly: true,
})

export type SettlementPaymentStatus = Schema.Schema.Type<typeof SettlementPaymentStatusSchema>

export const SettlementPaymentResponseSchema = (() => {
  const M0 = PaymentResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementPaymentStatusSchema),
    settlementAmount: Schema.optionalKey(
      (() => {
        const M0 = AmountSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SettlementPaymentResponse = Schema.Schema.Type<typeof SettlementPaymentResponseSchema>

export const CaptureStatusSchema = Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
  description: "The capture's status.",
  jsonSchemaExamples: ['succeeded'],
})

export type CaptureStatus = Schema.Schema.Type<typeof CaptureStatusSchema>

export const ShipmentTokenSchema = Schema.String.check(Schema.isPattern(/^shp_.+$/)).annotate({
  jsonSchemaExamples: ['shp_5x4xQJDWGNcY3tKGL7X5J'],
})

export type ShipmentToken = Schema.Schema.Type<typeof ShipmentTokenSchema>

export const EntityCaptureSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      jsonSchemaExamples: ['capture'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CaptureTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The description of the capture.',
      jsonSchemaExamples: ['Capture for cart #12345'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
    }),
  ),
  status: Schema.optionalKey(CaptureStatusSchema.annotate({ readOnly: true })),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.NullOr(ShipmentTokenSchema).annotate({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
        }),
      ),
      shipment: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityCapture = Schema.Schema.Type<typeof EntityCaptureSchema>

export const CaptureStatusResponseSchema = Schema.Literals([
  'pending',
  'succeeded',
  'failed',
]).annotate({ description: "The capture's status.", jsonSchemaExamples: ['succeeded'] })

export type CaptureStatusResponse = Schema.Schema.Type<typeof CaptureStatusResponseSchema>

export const EntityCaptureResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      jsonSchemaExamples: ['capture'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CaptureTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The description of the capture.',
      jsonSchemaExamples: ['Capture for cart #12345'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
    }),
  ),
  status: Schema.optionalKey(CaptureStatusResponseSchema.annotate({ readOnly: true })),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.NullOr(ShipmentTokenSchema).annotate({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
        }),
      ),
      shipment: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityCaptureResponse = Schema.Schema.Type<typeof EntityCaptureResponseSchema>

export const CaptureResponseSchema = EntityCaptureResponseSchema

export type CaptureResponse = Schema.Schema.Type<typeof CaptureResponseSchema>

export const SettlementCaptureStatusSchema = Schema.Literal('succeeded').annotate({
  description: "The capture's status. Settlement captures always have a status of `succeeded`.",
  jsonSchemaExamples: ['succeeded'],
  readOnly: true,
})

export type SettlementCaptureStatus = Schema.Schema.Type<typeof SettlementCaptureStatusSchema>

export const SettlementCaptureResponseSchema = (() => {
  const M0 = CaptureResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementCaptureStatusSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount settled to your account for this capture, converted to the currency your account is settled in.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SettlementCaptureResponse = Schema.Schema.Type<typeof SettlementCaptureResponseSchema>

export const RefundStatusSchema = Schema.Literals([
  'queued',
  'pending',
  'processing',
  'refunded',
  'failed',
  'canceled',
]).annotate({ jsonSchemaExamples: ['queued'] })

export type RefundStatus = Schema.Schema.Type<typeof RefundStatusSchema>

export const RefundExternalReferenceTypeSchema = Schema.Literal('acquirer-reference').annotate({
  description: 'Specifies the reference type',
  jsonSchemaExamples: ['acquirer-reference'],
})

export type RefundExternalReferenceType = Schema.Schema.Type<
  typeof RefundExternalReferenceTypeSchema
>

export const RefundRoutingReversalsSourceTypeSchema = Schema.Literal('organization').annotate({
  description: 'The type of source. Currently only the source type `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type RefundRoutingReversalsSourceType = Schema.Schema.Type<
  typeof RefundRoutingReversalsSourceTypeSchema
>

export const EntityRefundSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      jsonSchemaExamples: ['refund'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    RefundTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      jsonSchemaExamples: ['Refunding a Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(RefundStatusSchema.annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  externalReference: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(RefundExternalReferenceTypeSchema),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique reference from the payment provider',
          jsonSchemaExamples: [123456789012345],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  reverseRouting: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      jsonSchemaExamples: [false],
      writeOnly: true,
    }),
  ),
  routingReversals: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(
            AmountSchema.annotate({ description: 'The amount that will be pulled back.' }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                RefundRoutingReversalsSourceTypeSchema.annotate({ writeOnly: true }),
              ),
              organizationId: Schema.optionalKey(
                OrganizationTokenSchema.annotate({
                  description:
                    'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                }),
              ),
            }).annotate({ description: 'Where the funds will be pulled back from.' }),
          ),
        }),
      ),
    ).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityRefund = Schema.Schema.Type<typeof EntityRefundSchema>

export const RefundStatusResponseSchema = Schema.Literals([
  'queued',
  'pending',
  'processing',
  'refunded',
  'failed',
  'canceled',
]).annotate({ jsonSchemaExamples: ['queued'] })

export type RefundStatusResponse = Schema.Schema.Type<typeof RefundStatusResponseSchema>

export const RefundExternalReferenceTypeResponseSchema = Schema.Literal(
  'acquirer-reference',
).annotate({
  description: 'Specifies the reference type',
  jsonSchemaExamples: ['acquirer-reference'],
})

export type RefundExternalReferenceTypeResponse = Schema.Schema.Type<
  typeof RefundExternalReferenceTypeResponseSchema
>

export const RefundRoutingReversalsSourceTypeResponseSchema = Schema.Literal(
  'organization',
).annotate({
  description: 'The type of source. Currently only the source type `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type RefundRoutingReversalsSourceTypeResponse = Schema.Schema.Type<
  typeof RefundRoutingReversalsSourceTypeResponseSchema
>

export const EntityRefundResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      jsonSchemaExamples: ['refund'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    RefundTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      jsonSchemaExamples: ['Refunding a Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(RefundStatusResponseSchema.annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  externalReference: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(RefundExternalReferenceTypeResponseSchema),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique reference from the payment provider',
          jsonSchemaExamples: [123456789012345],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  reverseRouting: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      jsonSchemaExamples: [false],
      writeOnly: true,
    }),
  ),
  routingReversals: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(
            AmountSchema.annotate({ description: 'The amount that will be pulled back.' }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                RefundRoutingReversalsSourceTypeResponseSchema.annotate({ writeOnly: true }),
              ),
              organizationId: Schema.optionalKey(
                OrganizationTokenSchema.annotate({
                  description:
                    'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                }),
              ),
            }).annotate({ description: 'Where the funds will be pulled back from.' }),
          ),
        }),
      ),
    ).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityRefundResponse = Schema.Schema.Type<typeof EntityRefundResponseSchema>

export const RefundResponseSchema = EntityRefundResponseSchema

export type RefundResponse = Schema.Schema.Type<typeof RefundResponseSchema>

export const SettlementRefundStatusSchema = Schema.Literals(['refunded', 'failed']).annotate({
  description:
    "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
  jsonSchemaExamples: ['refunded'],
  readOnly: true,
})

export type SettlementRefundStatus = Schema.Schema.Type<typeof SettlementRefundStatusSchema>

export const SettlementRefundResponseSchema = (() => {
  const M0 = RefundResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementRefundStatusSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SettlementRefundResponse = Schema.Schema.Type<typeof SettlementRefundResponseSchema>

export const EntityChargebackSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
    jsonSchemaExamples: ['chargeback'],
    readOnly: true,
  }),
  id: ChargebackTokenSchema.annotate({
    description: 'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
    readOnly: true,
  }),
  amount: AmountSchema.annotate({ description: 'The amount charged back by the customer.' }),
  reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        code: Schema.String.annotate({
          description: 'Technical code provided by the bank.',
          jsonSchemaExamples: ['AC01'],
        }),
        description: Schema.String.annotate({
          description: 'A more detailed human-friendly description.',
          jsonSchemaExamples: ['Account identifier incorrect (i.e. invalid IBAN)'],
        }),
      }),
    ).annotate({
      description:
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      readOnly: true,
    }),
  ),
  paymentId: PaymentTokenSchema.annotate({
    description:
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      readOnly: true,
    }),
  ),
  createdAt: CreatedAtSchema,
  reversedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      jsonSchemaExamples: ['2024-03-21T09:13:37+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    payment: UrlSchema.annotate({
      description:
        'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
    }),
    settlement: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
      }),
    ),
    documentation: UrlSchema,
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityChargeback = Schema.Schema.Type<typeof EntityChargebackSchema>

export const SettlementChargebackResponseSchema = (() => {
  const M0 = EntityChargebackSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SettlementChargebackResponse = Schema.Schema.Type<
  typeof SettlementChargebackResponseSchema
>

export const InvoiceStatusSchema = Schema.Literals(['open', 'paid', 'overdue']).annotate({
  description: 'Status of the invoice.',
  jsonSchemaExamples: ['open'],
})

export type InvoiceStatus = Schema.Schema.Type<typeof InvoiceStatusSchema>

export const EntityInvoiceSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
    jsonSchemaExamples: ['invoice'],
    readOnly: true,
  }),
  id: InvoiceTokenSchema.annotate({ readOnly: true }),
  reference: Schema.String.annotate({
    description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
    jsonSchemaExamples: ['2024.10000'],
    readOnly: true,
  }),
  vatNumber: Schema.NullOr(Schema.String).annotate({
    description: 'The VAT number to which the invoice was issued to, if applicable.',
    jsonSchemaExamples: ['NL123456789B01'],
    readOnly: true,
  }),
  status: InvoiceStatusSchema.annotate({ readOnly: true }),
  netAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Total amount of the invoice, excluding VAT.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  vatAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  grossAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Total amount of the invoice, including VAT.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  lines: Schema.Array(
    Schema.Struct({
      period: Schema.String.annotate({
        description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
        jsonSchemaExamples: ['2024-01'],
      }),
      description: Schema.String.annotate({
        description: 'Description of the product.',
        jsonSchemaExamples: ['Product #1'],
      }),
      count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of products invoiced. For example, the number of payments.',
        jsonSchemaExamples: [3],
      }),
      vatPercentage: Schema.Number.check(Schema.isInt()).annotate({
        description: 'VAT percentage rate that applies to this product.',
        jsonSchemaExamples: [21],
      }),
      amount: AmountSchema.annotate({ description: 'Line item amount excluding VAT.' }),
    }),
  ).annotate({
    description: 'The collection of products which make up the invoice.',
    readOnly: true,
  }),
  issuedAt: Schema.String.annotate({
    description: 'The invoice date in `YYYY-MM-DD` format.',
    jsonSchemaExamples: ['2024-01-15'],
    readOnly: true,
  }),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2024-01-20'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2024-01-30'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: Schema.optionalKey(
      UrlSchema.annotate({ description: 'URL to the current invoice resource.' }),
    ),
    pdf: Schema.optionalKey(
      UrlSchema.annotate({ description: 'URL to a downloadable PDF of the invoice.' }),
    ),
    documentation: Schema.optionalKey(
      UrlSchema.annotate({ description: 'URL to the API documentation.' }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityInvoice = Schema.Schema.Type<typeof EntityInvoiceSchema>

export const PermissionTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ jsonSchemaExamples: ['payments.read'] })

export type PermissionToken = Schema.Schema.Type<typeof PermissionTokenSchema>

export const EntityPermissionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
    jsonSchemaExamples: ['permission'],
    readOnly: true,
  }),
  id: PermissionTokenSchema.annotate({
    description: 'The identifier uniquely referring to this permission. Example: `payments.read`.',
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description: 'A short description of what kind of access the permission enables.',
    jsonSchemaExamples: ['View your payments'],
    readOnly: true,
  }),
  granted: Schema.Boolean.annotate({
    description: 'Whether this permission is granted to the app by the organization.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityPermission = Schema.Schema.Type<typeof EntityPermissionSchema>

export const AddressSchema = Schema.Struct({
  streetAndNumber: Schema.String.annotate({
    description: 'A street and street number.',
    jsonSchemaExamples: ['Keizersgracht 126'],
  }),
  postalCode: Schema.String.annotate({
    description:
      'A postal code. This field may be required if the provided country has a postal code system.',
    jsonSchemaExamples: ['1015 CW'],
  }),
  city: Schema.String.annotate({ jsonSchemaExamples: ['Amsterdam'] }),
  country: Schema.String.annotate({
    description:
      'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    jsonSchemaExamples: ['NL'],
  }),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const OrganizationVatRegulationSchema = Schema.NullOr(
  Schema.Literals(['dutch', 'british', 'shifted']),
).annotate({
  description:
    'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
  jsonSchemaExamples: ['dutch'],
})

export type OrganizationVatRegulation = Schema.Schema.Type<typeof OrganizationVatRegulationSchema>

export const EntityOrganizationSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
    jsonSchemaExamples: ['organization'],
    readOnly: true,
  }),
  id: OrganizationTokenSchema.annotate({ readOnly: true }),
  name: Schema.String.annotate({
    description: 'The name of the organization.',
    jsonSchemaExamples: ['My Online Store'],
    readOnly: true,
  }),
  email: Schema.String.annotate({
    description:
      'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    jsonSchemaExamples: ['example@mail.com'],
    readOnly: true,
  }),
  locale: LocaleResponseSchema.annotate({
    description: 'The preferred locale of the merchant, as set in their Mollie dashboard.',
    readOnly: true,
  }),
  address: Schema.optionalKey(
    AddressSchema.annotate({ description: 'The address of the organization.' }),
  ),
  registrationNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      jsonSchemaExamples: ['12345678'],
    }),
  ),
  vatNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
      jsonSchemaExamples: ['NL123456789B01'],
    }),
  ),
  vatRegulation: Schema.optionalKey(OrganizationVatRegulationSchema),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    dashboard: Schema.optionalKey(
      UrlSchema.annotate({ description: "Direct link to the organization's Mollie dashboard." }),
    ),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityOrganization = Schema.Schema.Type<typeof EntityOrganizationSchema>

export const ProfileStatusSchema = Schema.Literals(['unverified', 'verified', 'blocked']).annotate({
  description:
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  jsonSchemaExamples: ['unverified'],
})

export type ProfileStatus = Schema.Schema.Type<typeof ProfileStatusSchema>

export const ProfileReviewStatusSchema = Schema.Literals(['pending', 'rejected']).annotate({
  description: 'The status of the requested changes.',
  jsonSchemaExamples: ['pending'],
})

export type ProfileReviewStatus = Schema.Schema.Type<typeof ProfileReviewStatusSchema>

export const EntityProfileSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      jsonSchemaExamples: ['profile'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema.annotate({ jsonSchemaExamples: ['live'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      jsonSchemaExamples: ['My website name'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      jsonSchemaExamples: ['test@mollie.com'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number associated with the profile's trade name or brand.",
      jsonSchemaExamples: ['+31208202070'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: "The products or services offered by the profile's website or application.",
      jsonSchemaExamples: ['My website description'],
    }),
  ),
  countriesOfActivity: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      jsonSchemaExamples: [['NL', 'GB']],
    }),
  ),
  businessCategory: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      jsonSchemaExamples: ['OTHER_MERCHANDISE'],
    }),
  ),
  status: Schema.optionalKey(ProfileStatusSchema.annotate({ readOnly: true })),
  review: Schema.optionalKey(
    Schema.Struct({ status: Schema.optionalKey(ProfileReviewStatusSchema) }).annotate({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      jsonSchemaExamples: [{ status: 'pending' }],
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    CreatedAtSchema.annotate({ jsonSchemaExamples: ['2022-01-19T12:30:22+00:00'] }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      dashboard: Schema.optionalKey(
        UrlSchema.annotate({ description: 'Link to the profile in the Mollie dashboard.' }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the chargebacks that belong to this profile.',
        }),
      ),
      methods: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the methods that are enabled for this profile.',
        }),
      ),
      payments: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the payments that belong to this profile.',
        }),
      ),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the refunds that belong to this profile.',
        }),
      ),
      checkoutPreviewUrl: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The hosted checkout preview URL. You need to be logged in to access this page.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      jsonSchemaExamples: [
        {
          self: { href: '...', type: 'application/hal+json' },
          dashboard: {
            href: 'https://www.mollie.com/dashboard/org_7049691/settings/profiles/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          chargebacks: {
            href: 'https://api.mollie.com/v2/chargebacks?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          methods: {
            href: 'https://api.mollie.com/v2/methods?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          payments: {
            href: 'https://api.mollie.com/v2/payments?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          refunds: {
            href: 'https://api.mollie.com/v2/refunds?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          checkoutPreviewUrl: {
            href: 'https://www.mollie.com/checkout/preview/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          documentation: { href: '...', type: 'text/html' },
        },
      ],
      readOnly: true,
    }),
  ),
})

export type EntityProfile = Schema.Schema.Type<typeof EntityProfileSchema>

export const BusinessCategorySchema = Schema.NullOr(Schema.String).annotate({
  description:
    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  jsonSchemaExamples: ['OTHER_MERCHANDISE'],
})

export type BusinessCategory = Schema.Schema.Type<typeof BusinessCategorySchema>

export const ProfileStatusResponseSchema = Schema.Literals([
  'unverified',
  'verified',
  'blocked',
]).annotate({
  description:
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  jsonSchemaExamples: ['unverified'],
})

export type ProfileStatusResponse = Schema.Schema.Type<typeof ProfileStatusResponseSchema>

export const ProfileReviewStatusResponseSchema = Schema.Literals(['pending', 'rejected']).annotate({
  description: 'The status of the requested changes.',
  jsonSchemaExamples: ['pending'],
})

export type ProfileReviewStatusResponse = Schema.Schema.Type<
  typeof ProfileReviewStatusResponseSchema
>

export const EntityProfileResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      jsonSchemaExamples: ['profile'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema.annotate({ jsonSchemaExamples: ['live'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      jsonSchemaExamples: ['My website name'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      jsonSchemaExamples: ['test@mollie.com'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number associated with the profile's trade name or brand.",
      jsonSchemaExamples: ['+31208202070'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: "The products or services offered by the profile's website or application.",
      jsonSchemaExamples: ['My website description'],
    }),
  ),
  countriesOfActivity: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      jsonSchemaExamples: [['NL', 'GB']],
    }),
  ),
  businessCategory: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      jsonSchemaExamples: ['OTHER_MERCHANDISE'],
    }),
  ),
  status: Schema.optionalKey(ProfileStatusResponseSchema.annotate({ readOnly: true })),
  review: Schema.optionalKey(
    Schema.Struct({ status: Schema.optionalKey(ProfileReviewStatusResponseSchema) }).annotate({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      jsonSchemaExamples: [{ status: 'pending' }],
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    CreatedAtSchema.annotate({ jsonSchemaExamples: ['2022-01-19T12:30:22+00:00'] }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      dashboard: Schema.optionalKey(
        UrlSchema.annotate({ description: 'Link to the profile in the Mollie dashboard.' }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the chargebacks that belong to this profile.',
        }),
      ),
      methods: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the methods that are enabled for this profile.',
        }),
      ),
      payments: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the payments that belong to this profile.',
        }),
      ),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the refunds that belong to this profile.',
        }),
      ),
      checkoutPreviewUrl: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The hosted checkout preview URL. You need to be logged in to access this page.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      jsonSchemaExamples: [
        {
          self: { href: '...', type: 'application/hal+json' },
          dashboard: {
            href: 'https://www.mollie.com/dashboard/org_7049691/settings/profiles/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          chargebacks: {
            href: 'https://api.mollie.com/v2/chargebacks?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          methods: {
            href: 'https://api.mollie.com/v2/methods?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          payments: {
            href: 'https://api.mollie.com/v2/payments?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          refunds: {
            href: 'https://api.mollie.com/v2/refunds?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          checkoutPreviewUrl: {
            href: 'https://www.mollie.com/checkout/preview/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          documentation: { href: '...', type: 'text/html' },
        },
      ],
      readOnly: true,
    }),
  ),
})

export type EntityProfileResponse = Schema.Schema.Type<typeof EntityProfileResponseSchema>

export const ProfileResponseSchema = (() => {
  const M0 = EntityProfileResponseSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ businessCategory: Schema.NullOr(BusinessCategorySchema) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'name',
        'website',
        'email',
        'phone',
        'status',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProfileResponse = Schema.Schema.Type<typeof ProfileResponseSchema>

export const ProfileRequestSchema = (() => {
  const M0 = EntityProfileSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['name', 'website', 'email', 'phone'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ProfileRequest = Schema.Schema.Type<typeof ProfileRequestSchema>

export const OnboardingStatusSchema = Schema.Literals([
  'needs-data',
  'in-review',
  'completed',
]).annotate({
  description: "The current status of the organization's onboarding process.",
  jsonSchemaExamples: ['completed'],
})

export type OnboardingStatus = Schema.Schema.Type<typeof OnboardingStatusSchema>

export const EntityOnboardingStatusSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
    jsonSchemaExamples: ['onboarding'],
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description: 'The name of the organization.',
    jsonSchemaExamples: ['My webshop'],
    readOnly: true,
  }),
  status: OnboardingStatusSchema.annotate({ readOnly: true }),
  canReceivePayments: Schema.Boolean.annotate({
    description: 'Whether the organization can receive payments.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  canReceiveSettlements: Schema.Boolean.annotate({
    description: 'Whether the organization can receive settlements to their external bank account.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  signedUpAt: Schema.String.annotate({
    description:
      'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2023-01-15T13:45:30+00:00'],
    readOnly: true,
  }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    dashboard: Schema.optionalKey(
      UrlSchema.annotate({
        description:
          'Direct link to the onboarding process in the Mollie dashboard. The merchant can be redirected to this page to\ncomplete their onboarding.',
      }),
    ),
    organization: Schema.optionalKey(
      UrlSchema.annotate({ description: 'The API resource URL of the organization.' }),
    ),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityOnboardingStatus = Schema.Schema.Type<typeof EntityOnboardingStatusSchema>

export const OnboardingVatRegulationSchema = Schema.NullOr(
  Schema.Literals(['dutch', 'british', 'shifted']),
).annotate({
  description:
    'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
  jsonSchemaExamples: ['dutch'],
})

export type OnboardingVatRegulation = Schema.Schema.Type<typeof OnboardingVatRegulationSchema>

export const CapabilityStatusSchema = Schema.Literals([
  'unrequested',
  'enabled',
  'disabled',
  'pending',
]).annotate({ jsonSchemaExamples: ['pending'] })

export type CapabilityStatus = Schema.Schema.Type<typeof CapabilityStatusSchema>

export const CapabilityStatusReasonSchema = Schema.NullOr(
  Schema.Literals(['requirement-past-due', 'onboarding-information-needed']),
).annotate({ jsonSchemaExamples: ['requirement-past-due'] })

export type CapabilityStatusReason = Schema.Schema.Type<typeof CapabilityStatusReasonSchema>

export const CapabilityRequirementStatusSchema = Schema.Literals([
  'currently-due',
  'past-due',
  'requested',
]).annotate({
  description:
    'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
  jsonSchemaExamples: ['past-due'],
})

export type CapabilityRequirementStatus = Schema.Schema.Type<
  typeof CapabilityRequirementStatusSchema
>

export const EntityCapabilityRequirementSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
    jsonSchemaExamples: ['needs-data'],
  }),
  status: CapabilityRequirementStatusSchema,
  dueDate: Schema.NullOr(Schema.String).annotate({
    description:
      'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
    jsonSchemaExamples: ['2024-01-01T12:00:00+00:00'],
  }),
  _links: Schema.Struct({
    dashboard: Schema.optionalKey(
      UrlSchema.annotate({
        description:
          'If known, a deep link to the Mollie dashboard of the client, where the requirement can be fulfilled.\nFor example, where necessary documents are to be uploaded.',
      }),
    ),
  }),
})

export type EntityCapabilityRequirement = Schema.Schema.Type<
  typeof EntityCapabilityRequirementSchema
>

export const EntityCapabilitySchema = Schema.Struct({
  resource: Schema.String.annotate({
    description: 'Always the word `capability` for this resource type.',
    jsonSchemaExamples: ['capability'],
  }),
  name: Schema.String.annotate({
    description: 'A unique name for this capability like `payments` / `settlements`.',
    jsonSchemaExamples: ['payments'],
  }),
  status: CapabilityStatusSchema,
  statusReason: CapabilityStatusReasonSchema,
  requirements: Schema.Array(EntityCapabilityRequirementSchema),
})

export type EntityCapability = Schema.Schema.Type<typeof EntityCapabilitySchema>

export const EntityClientSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
    jsonSchemaExamples: ['client'],
    readOnly: true,
  }),
  id: OrganizationTokenSchema.annotate({
    description: 'The identifier uniquely referring to this client. Example: `org_12345678`.',
    readOnly: true,
  }),
  commission: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The commission count.',
            jsonSchemaExamples: [10],
          }),
        ),
      }),
    ).annotate({ description: 'The commission object.' }),
  ),
  organizationCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    organization: Schema.optionalKey(
      UrlSchema.annotate({ description: "The API resource URL of the client's organization." }),
    ),
    onboarding: Schema.optionalKey(
      UrlSchema.annotate({
        description: "The API resource URL of the client's onboarding status.",
      }),
    ),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityClient = Schema.Schema.Type<typeof EntityClientSchema>

export const EntityClientLinkSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      jsonSchemaExamples: ['client-link'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      jsonSchemaExamples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
      readOnly: true,
    }),
  ),
  owner: Schema.optionalKey(
    Schema.Struct({
      email: Schema.String.annotate({
        description:
          'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        jsonSchemaExamples: ['john@example.org'],
      }),
      givenName: Schema.String.annotate({
        description: 'The given name (first name) of your customer.',
        jsonSchemaExamples: ['John'],
      }),
      familyName: Schema.String.annotate({
        description: 'The family name (surname) of your customer.',
        jsonSchemaExamples: ['Doe'],
      }),
      locale: Schema.optionalKey(
        Schema.NullOr(LocaleResponseSchema).annotate({
          description:
            'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
        }),
      ),
    }).annotate({ description: 'Personal data of your customer.', writeOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the organization.',
      jsonSchemaExamples: ['Acme Corporation'],
      writeOnly: true,
    }),
  ),
  address: Schema.optionalKey(
    Schema.Struct({
      streetAndNumber: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The street name and house number of the organization.',
          jsonSchemaExamples: ['Main Street 123'],
        }),
      ),
      postalCode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
          jsonSchemaExamples: ['1234AB'],
        }),
      ),
      city: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The city of the organization. Required if a street address is provided.',
          jsonSchemaExamples: ['Amsterdam'],
        }),
      ),
      country: Schema.String.annotate({
        description:
          'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        jsonSchemaExamples: ['NL'],
      }),
    }).annotate({ description: 'Address of the organization.', writeOnly: true }),
  ),
  registrationNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      jsonSchemaExamples: [12345678],
      writeOnly: true,
    }),
  ),
  vatNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      jsonSchemaExamples: ['NL123456789B01'],
      writeOnly: true,
    }),
  ),
  legalEntity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      jsonSchemaExamples: ['nl-bv'],
      writeOnly: true,
    }),
  ),
  registrationOffice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      jsonSchemaExamples: ['aachen'],
      writeOnly: true,
    }),
  ),
  incorporationDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
      jsonSchemaExamples: ['2024-12-24'],
      writeOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      clientLink: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityClientLink = Schema.Schema.Type<typeof EntityClientLinkSchema>

export const ClientLinkRequestSchema = (() => {
  const M0 = EntityClientLinkSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['owner', 'name', 'address'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClientLinkRequest = Schema.Schema.Type<typeof ClientLinkRequestSchema>

export const EntityClientLinkResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      jsonSchemaExamples: ['client-link'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      jsonSchemaExamples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
      readOnly: true,
    }),
  ),
  owner: Schema.optionalKey(
    Schema.Struct({
      email: Schema.String.annotate({
        description:
          'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        jsonSchemaExamples: ['john@example.org'],
      }),
      givenName: Schema.String.annotate({
        description: 'The given name (first name) of your customer.',
        jsonSchemaExamples: ['John'],
      }),
      familyName: Schema.String.annotate({
        description: 'The family name (surname) of your customer.',
        jsonSchemaExamples: ['Doe'],
      }),
      locale: Schema.optionalKey(
        Schema.NullOr(LocaleResponseSchema).annotate({
          description:
            'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
        }),
      ),
    }).annotate({ description: 'Personal data of your customer.', writeOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the organization.',
      jsonSchemaExamples: ['Acme Corporation'],
      writeOnly: true,
    }),
  ),
  address: Schema.optionalKey(
    Schema.Struct({
      streetAndNumber: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The street name and house number of the organization.',
          jsonSchemaExamples: ['Main Street 123'],
        }),
      ),
      postalCode: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
          jsonSchemaExamples: ['1234AB'],
        }),
      ),
      city: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The city of the organization. Required if a street address is provided.',
          jsonSchemaExamples: ['Amsterdam'],
        }),
      ),
      country: Schema.String.annotate({
        description:
          'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        jsonSchemaExamples: ['NL'],
      }),
    }).annotate({ description: 'Address of the organization.', writeOnly: true }),
  ),
  registrationNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The registration number of the organization at their local chamber of commerce.',
      jsonSchemaExamples: [12345678],
      writeOnly: true,
    }),
  ),
  vatNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      jsonSchemaExamples: ['NL123456789B01'],
      writeOnly: true,
    }),
  ),
  legalEntity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      jsonSchemaExamples: ['nl-bv'],
      writeOnly: true,
    }),
  ),
  registrationOffice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      jsonSchemaExamples: ['aachen'],
      writeOnly: true,
    }),
  ),
  incorporationDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
      jsonSchemaExamples: ['2024-12-24'],
      writeOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      clientLink: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityClientLinkResponse = Schema.Schema.Type<typeof EntityClientLinkResponseSchema>

export const ClientLinkResponseSchema = (() => {
  const M0 = EntityClientLinkResponseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['resource', 'id', '_links'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ClientLinkResponse = Schema.Schema.Type<typeof ClientLinkResponseSchema>

export const WebhookEventTypesSchema = Schema.Literals([
  'payment.paid',
  'payment.authorized',
  'payment.failed',
  'payment.canceled',
  'payment.expired',
  'payment.pending',
  'refund.queued',
  'refund.pending',
  'refund.processing',
  'refund.refunded',
  'refund.failed',
  'refund.canceled',
  'chargeback.received',
  'chargeback.reversed',
  'capture.succeeded',
  'capture.failed',
  'payment-link.paid',
  'balance-transaction.created',
  'payout.initiated',
  'payout.processing-at-bank',
  'payout.completed',
  'payout.canceled',
  'payout.failed',
  'sales-invoice.created',
  'sales-invoice.issued',
  'sales-invoice.canceled',
  'sales-invoice.paid',
  'sales-invoice.e-invoice-failed',
  'sales-invoice.e-invoice-issued',
  'business-account-transfer.requested',
  'business-account-transfer.initiated',
  'business-account-transfer.pending-review',
  'business-account-transfer.processed',
  'business-account-transfer.failed',
  'business-account-transfer.blocked',
  'business-account-transfer.returned',
  'business-account-draft-transfer.created',
  'business-account-draft-transfer.approved',
  'business-account-draft-transfer.declined',
  'business-account.created',
  'unmatched-credit-transfer.received',
  'unmatched-credit-transfer.matched',
  'unmatched-credit-transfer.returned',
  'unmatched-credit-transfer.expired',
  'unmatched-credit-transfer.match.completed',
  'unmatched-credit-transfer.match.failed',
  'unmatched-credit-transfer.return.completed',
  'unmatched-credit-transfer.return.failed',
  'report.completed',
  'report.failed',
  'dispute.created',
  'dispute.updated',
  'dispute.resolved',
  'file.accepted',
  'file.rejected',
  'file.failed',
  '*',
]).annotate({
  description:
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  jsonSchemaExamples: ['payment-link.paid'],
})

export type WebhookEventTypes = Schema.Schema.Type<typeof WebhookEventTypesSchema>

export const WebhookStatusSchema = Schema.Literals([
  'enabled',
  'blocked',
  'disabled',
  'deleted',
]).annotate({ description: "The subscription's current status.", jsonSchemaExamples: ['enabled'] })

export type WebhookStatus = Schema.Schema.Type<typeof WebhookStatusSchema>

export const WebhookEventTypesResponseSchema = Schema.Literals([
  'payment.paid',
  'payment.authorized',
  'payment.failed',
  'payment.canceled',
  'payment.expired',
  'payment.pending',
  'refund.queued',
  'refund.pending',
  'refund.processing',
  'refund.refunded',
  'refund.failed',
  'refund.canceled',
  'chargeback.received',
  'chargeback.reversed',
  'capture.succeeded',
  'capture.failed',
  'payment-link.paid',
  'balance-transaction.created',
  'payout.initiated',
  'payout.processing-at-bank',
  'payout.completed',
  'payout.canceled',
  'payout.failed',
  'sales-invoice.created',
  'sales-invoice.issued',
  'sales-invoice.canceled',
  'sales-invoice.paid',
  'sales-invoice.e-invoice-failed',
  'sales-invoice.e-invoice-issued',
  'business-account-transfer.requested',
  'business-account-transfer.initiated',
  'business-account-transfer.pending-review',
  'business-account-transfer.processed',
  'business-account-transfer.failed',
  'business-account-transfer.blocked',
  'business-account-transfer.returned',
  'business-account-draft-transfer.created',
  'business-account-draft-transfer.approved',
  'business-account-draft-transfer.declined',
  'business-account.created',
  'unmatched-credit-transfer.received',
  'unmatched-credit-transfer.matched',
  'unmatched-credit-transfer.returned',
  'unmatched-credit-transfer.expired',
  'unmatched-credit-transfer.match.completed',
  'unmatched-credit-transfer.match.failed',
  'unmatched-credit-transfer.return.completed',
  'unmatched-credit-transfer.return.failed',
  'report.completed',
  'report.failed',
  'dispute.created',
  'dispute.updated',
  'dispute.resolved',
  'file.accepted',
  'file.rejected',
  'file.failed',
  '*',
]).annotate({
  description:
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  jsonSchemaExamples: ['payment-link.paid'],
})

export type WebhookEventTypesResponse = Schema.Schema.Type<typeof WebhookEventTypesResponseSchema>

export const EntityWebhookSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
    jsonSchemaExamples: ['webhook'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The identifier uniquely referring to this subscription.',
    jsonSchemaExamples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
    readOnly: true,
  }),
  url: Schema.String.annotate({
    description: "The subscription's events destination.",
    jsonSchemaExamples: ['https://example.com/webhook-endpoint'],
  }),
  profileId: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier uniquely referring to the profile that created the subscription.',
    jsonSchemaExamples: ['pfl_YyoaNFjtHc'],
    readOnly: true,
  }),
  createdAt: Schema.String.annotate({
    description: "The subscription's date time of creation.",
    jsonSchemaExamples: ['2023-03-15T10:00:00+00:00'],
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description: "The subscription's name.",
    jsonSchemaExamples: ['Profile Updates Webhook'],
  }),
  eventTypes: Schema.Array(WebhookEventTypesResponseSchema).annotate({
    description: 'The events types that are subscribed.',
    jsonSchemaExamples: [['profile.create', 'profile.blocked']],
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityWebhook = Schema.Schema.Type<typeof EntityWebhookSchema>

export const OauthTestmodeCreateSchema = Schema.Boolean.annotate({
  description:
    'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
  jsonSchemaExamples: [false],
  writeOnly: true,
})

export type OauthTestmodeCreate = Schema.Schema.Type<typeof OauthTestmodeCreateSchema>

export const CreateWebhookSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
    jsonSchemaExamples: ['webhook'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The identifier uniquely referring to this subscription.',
    jsonSchemaExamples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
    readOnly: true,
  }),
  url: Schema.String.annotate({
    description: "The subscription's events destination.",
    jsonSchemaExamples: ['https://example.com/webhook-endpoint'],
  }),
  profileId: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier uniquely referring to the profile that created the subscription.',
    jsonSchemaExamples: ['pfl_YyoaNFjtHc'],
    readOnly: true,
  }),
  createdAt: Schema.String.annotate({
    description: "The subscription's date time of creation.",
    jsonSchemaExamples: ['2023-01-01T12:00:00+00:00'],
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description: "The subscription's name.",
    jsonSchemaExamples: ['Profile Updates Webhook'],
  }),
  eventTypes: Schema.Array(WebhookEventTypesResponseSchema).annotate({
    description: 'The events types that are subscribed.',
    jsonSchemaExamples: [['sales-invoice.paid, sales-invoice.canceled']],
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  webhookSecret: Schema.String.annotate({
    description: "The subscription's secret.",
    jsonSchemaExamples: ['secret'],
  }),
  _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type CreateWebhook = Schema.Schema.Type<typeof CreateWebhookSchema>

export const WebhookTokenSchema = Schema.String.check(Schema.isPattern(/^hook_.+$/)).annotate({
  jsonSchemaExamples: ['hook_1234567890'],
})

export type WebhookToken = Schema.Schema.Type<typeof WebhookTokenSchema>

export const OauthTestmodeSchema = Schema.Boolean.annotate({
  description:
    'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  jsonSchemaExamples: [false],
  writeOnly: true,
})

export type OauthTestmode = Schema.Schema.Type<typeof OauthTestmodeSchema>

export const TestmodePatchSchema = Schema.Boolean.annotate({
  description:
    'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  jsonSchemaExamples: [false],
  writeOnly: true,
})

export type TestmodePatch = Schema.Schema.Type<typeof TestmodePatchSchema>

export const WebhookEventTokenSchema = Schema.String.check(Schema.isPattern(/^event_.+$/)).annotate(
  { jsonSchemaExamples: ['event_1234567890'] },
)

export type WebhookEventToken = Schema.Schema.Type<typeof WebhookEventTokenSchema>

export const PaymentLinkTokenSchema = Schema.String.check(Schema.isPattern(/^pl_.+$/)).annotate({
  jsonSchemaExamples: ['pl_d9fQur83kFdhH8hIhaZfq'],
})

export type PaymentLinkToken = Schema.Schema.Type<typeof PaymentLinkTokenSchema>

export const PaymentLinkMethodSchema = Schema.Literals([
  'applepay',
  'bacs',
  'bancomatpay',
  'bancontact',
  'banktransfer',
  'belfius',
  'billie',
  'blik',
  'creditcard',
  'eps',
  'giftcard',
  'googlepay',
  'ideal',
  'in3',
  'kbc',
  'klarna',
  'mbway',
  'multibanco',
  'mybank',
  'paybybank',
  'paypal',
  'paysafecard',
  'pointofsale',
  'przelewy24',
  'riverty',
  'satispay',
  'swish',
  'trustly',
  'twint',
  'voucher',
  'wero',
]).annotate({ jsonSchemaExamples: ['ideal'] })

export type PaymentLinkMethod = Schema.Schema.Type<typeof PaymentLinkMethodSchema>

export const PaymentLinkMethodsSchema = Schema.NullOr(
  Schema.Array(PaymentLinkMethodSchema),
).annotate({
  description:
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
})

export type PaymentLinkMethods = Schema.Schema.Type<typeof PaymentLinkMethodsSchema>

export const PaymentLinkSequenceTypeSchema = Schema.Literals(['oneoff', 'first']).annotate({
  jsonSchemaExamples: ['oneoff'],
})

export type PaymentLinkSequenceType = Schema.Schema.Type<typeof PaymentLinkSequenceTypeSchema>

export const PaymentLinkMethodResponseSchema = Schema.Literals([
  'applepay',
  'bacs',
  'bancomatpay',
  'bancontact',
  'banktransfer',
  'belfius',
  'billie',
  'blik',
  'creditcard',
  'eps',
  'giftcard',
  'googlepay',
  'ideal',
  'in3',
  'kbc',
  'klarna',
  'mbway',
  'multibanco',
  'mybank',
  'paybybank',
  'paypal',
  'paysafecard',
  'pointofsale',
  'przelewy24',
  'riverty',
  'satispay',
  'swish',
  'trustly',
  'twint',
  'voucher',
  'wero',
]).annotate({ jsonSchemaExamples: ['ideal'] })

export type PaymentLinkMethodResponse = Schema.Schema.Type<typeof PaymentLinkMethodResponseSchema>

export const PaymentLinkMethodsResponseSchema = Schema.NullOr(
  Schema.Array(PaymentLinkMethodResponseSchema),
).annotate({
  description:
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
})

export type PaymentLinkMethodsResponse = Schema.Schema.Type<typeof PaymentLinkMethodsResponseSchema>

export const PaymentLinkSequenceTypeResponseSchema = Schema.Literals(['oneoff', 'first']).annotate({
  jsonSchemaExamples: ['oneoff'],
})

export type PaymentLinkSequenceTypeResponse = Schema.Schema.Type<
  typeof PaymentLinkSequenceTypeResponseSchema
>

export const EntityPaymentLinkSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
      jsonSchemaExamples: ['payment-link'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    PaymentLinkTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
      jsonSchemaExamples: ['Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
    }),
  ),
  minimumAmount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
      jsonSchemaExamples: [false],
      readOnly: true,
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
      jsonSchemaExamples: ['https://webshop.example.org/payment-links/redirect/'],
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      jsonSchemaExamples: ['https://webshop.example.org/payment-links/webhook/'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(PaymentLineItemResponseSchema)).annotate({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
    }),
  ),
  reusable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
      jsonSchemaExamples: [false],
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the payment link became paid, in ISO 8601 format.',
      jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
      jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
    }),
  ),
  allowedMethods: Schema.optionalKey(PaymentLinkMethodsResponseSchema),
  applicationFee: Schema.optionalKey(
    Schema.Struct({
      amount: AmountSchema.annotate({
        description:
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      }),
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
        jsonSchemaExamples: ['Platform fee'],
      }),
    }).annotate({
      description:
        "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
    }),
  ),
  sequenceType: Schema.optionalKey(
    PaymentLinkSequenceTypeResponseSchema.annotate({
      description:
        'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
      jsonSchemaExamples: ['cst_XimFHuaEzd'],
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      paymentLink: UrlSchema.annotate({
        description:
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
      }),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityPaymentLink = Schema.Schema.Type<typeof EntityPaymentLinkSchema>

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export type PaymentLinkResponse = Schema.Schema.Type<typeof PaymentLinkResponseSchema>

export const PayoutStatusSchema = Schema.Literals([
  'requested',
  'initiated',
  'processing-at-bank',
  'completed',
  'failed',
  'canceled',
]).annotate({
  description: 'The status of the payout.',
  jsonSchemaExamples: ['requested'],
  readOnly: true,
})

export type PayoutStatus = Schema.Schema.Type<typeof PayoutStatusSchema>

export const PayoutStatusReasonCodeSchema = Schema.Literals([
  'requested',
  'initiated',
  'processing_at_bank',
  'completed',
  'canceled',
  'failed',
  'insufficient_funds',
  'returned',
  'invalid_request',
  'organization_inactive',
  'payouts_blocked',
  'bank_processing_failed',
  'balance_not_found',
  'expired',
]).annotate({
  description: "A machine-readable code describing the reason for the payout's current status.",
  jsonSchemaExamples: ['requested'],
  readOnly: true,
})

export type PayoutStatusReasonCode = Schema.Schema.Type<typeof PayoutStatusReasonCodeSchema>

export const PayoutStatusReasonSchema = Schema.Struct({
  code: PayoutStatusReasonCodeSchema,
  message: Schema.String.annotate({
    description: 'A human-readable description of the status reason.',
    jsonSchemaExamples: ['The payout has been requested.'],
  }),
}).annotate({ description: "The reason for the payout's current status.", readOnly: true })

export type PayoutStatusReason = Schema.Schema.Type<typeof PayoutStatusReasonSchema>

export const EntityPayoutSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    jsonSchemaExamples: ['payout'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description:
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
    readOnly: true,
  }),
  balanceId: Schema.String.annotate({
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
  }),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'The description that will appear on the bank statement for this payout.',
      jsonSchemaExamples: ['My payout description'],
    }),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      jsonSchemaExamples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    }),
  ),
  completedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      jsonSchemaExamples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      jsonSchemaExamples: [null],
      readOnly: true,
    }),
  ),
  mode: ModeSchema,
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema.annotate({ description: 'The URL to the current resource.' }),
      documentation: UrlSchema.annotate({
        description: 'The URL to the documentation of the current resource.',
      }),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityPayout = Schema.Schema.Type<typeof EntityPayoutSchema>

export const SalesInvoiceTokenSchema = Schema.String.check(
  Schema.isPattern(/^invoice_.+$/),
).annotate({ jsonSchemaExamples: ['invoice_4Y0eZitmBnQ6IDoMqZQKh'] })

export type SalesInvoiceToken = Schema.Schema.Type<typeof SalesInvoiceTokenSchema>

export const SalesInvoiceEInvoiceStatusSchema = Schema.Literals([
  'issuing',
  'issued',
  'failed',
]).annotate({
  description:
    'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
  jsonSchemaExamples: ['issuing'],
  readOnly: true,
})

export type SalesInvoiceEInvoiceStatus = Schema.Schema.Type<typeof SalesInvoiceEInvoiceStatusSchema>

export const SalesInvoiceVatSchemeSchema = Schema.Literals(['standard', 'one-stop-shop']).annotate({
  description:
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  jsonSchemaExamples: ['standard'],
})

export type SalesInvoiceVatScheme = Schema.Schema.Type<typeof SalesInvoiceVatSchemeSchema>

export const SalesInvoiceVatModeSchema = Schema.Literals(['exclusive', 'inclusive']).annotate({
  description:
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  jsonSchemaExamples: ['exclusive'],
})

export type SalesInvoiceVatMode = Schema.Schema.Type<typeof SalesInvoiceVatModeSchema>

export const SalesInvoicePaymentTermSchema = Schema.NullOr(
  Schema.Literals(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days']),
).annotate({
  description: 'The payment term to be set on the invoice.',
  jsonSchemaExamples: ['30 days'],
})

export type SalesInvoicePaymentTerm = Schema.Schema.Type<typeof SalesInvoicePaymentTermSchema>

export const SalesInvoiceEmailDetailsSchema = Schema.NullOr(
  Schema.Struct({
    subject: Schema.String.annotate({
      description: 'The subject of the email to be sent.',
      jsonSchemaExamples: ['Your invoice is available'],
    }),
    body: Schema.String.annotate({
      description:
        'The body of the email to be sent. To add newline characters, you can use `\\n`.',
      jsonSchemaExamples: ['Please find your invoice enclosed.'],
    }),
  }),
)

export type SalesInvoiceEmailDetails = Schema.Schema.Type<typeof SalesInvoiceEmailDetailsSchema>

export const SalesInvoiceRecipientTypeSchema = Schema.Literals(['consumer', 'business']).annotate({
  description:
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  jsonSchemaExamples: ['consumer'],
})

export type SalesInvoiceRecipientType = Schema.Schema.Type<typeof SalesInvoiceRecipientTypeSchema>

export const SalesInvoiceRecipientLocaleSchema = Schema.Literals([
  'en_US',
  'en_GB',
  'nl_NL',
  'nl_BE',
  'de_DE',
  'de_AT',
  'de_CH',
  'fr_FR',
  'fr_BE',
]).annotate({
  description:
    'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
  jsonSchemaExamples: ['nl_NL'],
})

export type SalesInvoiceRecipientLocale = Schema.Schema.Type<
  typeof SalesInvoiceRecipientLocaleSchema
>

export const SalesInvoiceRecipientSchema = Schema.NullOr(
  Schema.Struct({
    type: SalesInvoiceRecipientTypeSchema,
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        jsonSchemaExamples: ['Mrs.'],
      }),
    ),
    givenName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        jsonSchemaExamples: ['Jane'],
      }),
    ),
    familyName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        jsonSchemaExamples: ['Doe'],
      }),
    ),
    organizationName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The trading name of the `business` type recipient.',
        jsonSchemaExamples: ['Organization Corp.'],
      }),
    ),
    organizationNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        jsonSchemaExamples: ['12345678'],
      }),
    ),
    vatNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        jsonSchemaExamples: ['NL123456789B01'],
      }),
    ),
    email: Schema.String.annotate({
      description:
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['example@email.com'],
    }),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the recipient.',
        jsonSchemaExamples: ['+0123456789'],
      }),
    ),
    streetAndNumber: Schema.String.annotate({
      description: 'A street and street number.',
      jsonSchemaExamples: ['Keizersgracht 126'],
    }),
    streetAdditional: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Any additional addressing details, for example an apartment number.',
        jsonSchemaExamples: ['4th floor'],
      }),
    ),
    postalCode: Schema.String.annotate({
      description: 'A postal code.',
      jsonSchemaExamples: ['5678AB'],
    }),
    city: Schema.String.annotate({
      description: "The recipient's city.",
      jsonSchemaExamples: ['Amsterdam'],
    }),
    region: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The recipient's region.",
        jsonSchemaExamples: ['Noord-Holland'],
      }),
    ),
    country: Schema.String.annotate({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      jsonSchemaExamples: ['NL'],
    }),
    locale: SalesInvoiceRecipientLocaleSchema.annotate({ writeOnly: true }),
  }),
)

export type SalesInvoiceRecipient = Schema.Schema.Type<typeof SalesInvoiceRecipientSchema>

export const SalesInvoiceDiscountTypeSchema = Schema.Literals(['amount', 'percentage']).annotate({
  description: 'The type of discount.',
  jsonSchemaExamples: ['amount'],
})

export type SalesInvoiceDiscountType = Schema.Schema.Type<typeof SalesInvoiceDiscountTypeSchema>

export const SalesInvoiceDiscountSchema = Schema.NullOr(
  Schema.Struct({
    type: SalesInvoiceDiscountTypeSchema,
    value: Schema.String.annotate({
      description:
        'A string containing an exact monetary amount in the given currency, or the percentage.',
      jsonSchemaExamples: ['10.00'],
    }),
  }),
)

export type SalesInvoiceDiscount = Schema.Schema.Type<typeof SalesInvoiceDiscountSchema>

export const SalesInvoiceLineItemSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  vatRate: Schema.String.annotate({
    description: 'The vat rate to be applied to this line item.',
    jsonSchemaExamples: ['21.00'],
  }),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  }),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountSchema.annotate({
      description: 'The discount to be applied to the line item.',
    }),
  ),
})

export type SalesInvoiceLineItem = Schema.Schema.Type<typeof SalesInvoiceLineItemSchema>

export const EntitySalesInvoiceSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      jsonSchemaExamples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    SalesInvoiceTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  invoiceNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      jsonSchemaExamples: ['INV-0000001'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['draft'] })),
  eInvoiceStatus: Schema.optionalKey(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: Schema.optionalKey(SalesInvoiceVatSchemeSchema),
  vatMode: Schema.optionalKey(SalesInvoiceVatModeSchema),
  memo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      jsonSchemaExamples: ['This is a memo!'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    }),
  ),
  paymentTerm: Schema.optionalKey(SalesInvoicePaymentTermSchema),
  paymentDetails: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    }),
  ),
  emailDetails: Schema.optionalKey(
    SalesInvoiceEmailDetailsSchema.annotate({
      description:
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['cst_8wmqcHMN4U'],
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['mdt_pWUnw6pkBN'],
    }),
  ),
  recipientIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      jsonSchemaExamples: ['customer-xyz-0123'],
    }),
  ),
  recipient: Schema.optionalKey(SalesInvoiceRecipientSchema),
  lines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SalesInvoiceLineItemSchema)).annotate({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    }),
  ),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountSchema.annotate({
      description:
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
    }),
  ),
  isEInvoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      jsonSchemaExamples: [false],
    }),
  ),
  amountDue: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The amount that is left to be paid.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  subtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT before discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total amount with VAT.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalVatAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total VAT amount.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  discountedSubtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT after discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  issuedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      invoicePayment: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
        }),
      ),
      pdfLink: Schema.optionalKey(
        Schema.NullOr(UrlSchema).annotate({
          description: 'The URL the invoice is available at, if generated.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
      next: Schema.optionalKey(Schema.NullOr(UrlSchema)),
      previous: Schema.optionalKey(Schema.NullOr(UrlSchema)),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export type EntitySalesInvoice = Schema.Schema.Type<typeof EntitySalesInvoiceSchema>

export const SalesInvoiceStatusResponseSchema = Schema.Literals([
  'draft',
  'issuing',
  'issued',
  'pending-payment',
  'paid',
  'overdue',
  'payment-reversed',
  'cancelled',
  'expired',
  'failed',
]).annotate({ description: 'The current status of the invoice.', jsonSchemaExamples: ['draft'] })

export type SalesInvoiceStatusResponse = Schema.Schema.Type<typeof SalesInvoiceStatusResponseSchema>

export const SalesInvoicePaymentDetailsSourceSchema = Schema.Literals([
  'manual',
  'payment-link',
  'payment',
]).annotate({
  description: 'The way through which the invoice is to be set to paid.',
  jsonSchemaExamples: ['payment-link'],
})

export type SalesInvoicePaymentDetailsSource = Schema.Schema.Type<
  typeof SalesInvoicePaymentDetailsSourceSchema
>

export const SalesInvoicePaymentDetailsSchema = Schema.Struct({
  source: SalesInvoicePaymentDetailsSourceSchema,
  sourceReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      jsonSchemaExamples: ['pl_d9fQur83kFdhH8hIhaZfq'],
    }),
  ),
})

export type SalesInvoicePaymentDetails = Schema.Schema.Type<typeof SalesInvoicePaymentDetailsSchema>

export const SalesInvoiceVatSchemeResponseSchema = Schema.Literals([
  'standard',
  'one-stop-shop',
]).annotate({
  description:
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  jsonSchemaExamples: ['standard'],
})

export type SalesInvoiceVatSchemeResponse = Schema.Schema.Type<
  typeof SalesInvoiceVatSchemeResponseSchema
>

export const SalesInvoiceVatModeResponseSchema = Schema.Literals([
  'exclusive',
  'inclusive',
]).annotate({
  description:
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  jsonSchemaExamples: ['exclusive'],
})

export type SalesInvoiceVatModeResponse = Schema.Schema.Type<
  typeof SalesInvoiceVatModeResponseSchema
>

export const SalesInvoicePaymentTermResponseSchema = Schema.NullOr(
  Schema.Literals(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days']),
).annotate({
  description: 'The payment term to be set on the invoice.',
  jsonSchemaExamples: ['30 days'],
})

export type SalesInvoicePaymentTermResponse = Schema.Schema.Type<
  typeof SalesInvoicePaymentTermResponseSchema
>

export const SalesInvoiceRecipientTypeResponseSchema = Schema.Literals([
  'consumer',
  'business',
]).annotate({
  description:
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  jsonSchemaExamples: ['consumer'],
})

export type SalesInvoiceRecipientTypeResponse = Schema.Schema.Type<
  typeof SalesInvoiceRecipientTypeResponseSchema
>

export const SalesInvoiceRecipientLocaleResponseSchema = Schema.Literals([
  'en_US',
  'en_GB',
  'nl_NL',
  'nl_BE',
  'de_DE',
  'de_AT',
  'de_CH',
  'fr_FR',
  'fr_BE',
]).annotate({
  description:
    'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
  jsonSchemaExamples: ['nl_NL'],
})

export type SalesInvoiceRecipientLocaleResponse = Schema.Schema.Type<
  typeof SalesInvoiceRecipientLocaleResponseSchema
>

export const SalesInvoiceRecipientResponseSchema = Schema.NullOr(
  Schema.Struct({
    type: SalesInvoiceRecipientTypeResponseSchema,
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        jsonSchemaExamples: ['Mrs.'],
      }),
    ),
    givenName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        jsonSchemaExamples: ['Jane'],
      }),
    ),
    familyName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        jsonSchemaExamples: ['Doe'],
      }),
    ),
    organizationName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The trading name of the `business` type recipient.',
        jsonSchemaExamples: ['Organization Corp.'],
      }),
    ),
    organizationNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        jsonSchemaExamples: ['12345678'],
      }),
    ),
    vatNumber: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        jsonSchemaExamples: ['NL123456789B01'],
      }),
    ),
    email: Schema.String.annotate({
      description:
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['example@email.com'],
    }),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the recipient.',
        jsonSchemaExamples: ['+0123456789'],
      }),
    ),
    streetAndNumber: Schema.String.annotate({
      description: 'A street and street number.',
      jsonSchemaExamples: ['Keizersgracht 126'],
    }),
    streetAdditional: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Any additional addressing details, for example an apartment number.',
        jsonSchemaExamples: ['4th floor'],
      }),
    ),
    postalCode: Schema.String.annotate({
      description: 'A postal code.',
      jsonSchemaExamples: ['5678AB'],
    }),
    city: Schema.String.annotate({
      description: "The recipient's city.",
      jsonSchemaExamples: ['Amsterdam'],
    }),
    region: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The recipient's region.",
        jsonSchemaExamples: ['Noord-Holland'],
      }),
    ),
    country: Schema.String.annotate({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      jsonSchemaExamples: ['NL'],
    }),
    locale: SalesInvoiceRecipientLocaleResponseSchema.annotate({ writeOnly: true }),
  }),
)

export type SalesInvoiceRecipientResponse = Schema.Schema.Type<
  typeof SalesInvoiceRecipientResponseSchema
>

export const SalesInvoiceDiscountTypeResponseSchema = Schema.Literals([
  'amount',
  'percentage',
]).annotate({ description: 'The type of discount.', jsonSchemaExamples: ['amount'] })

export type SalesInvoiceDiscountTypeResponse = Schema.Schema.Type<
  typeof SalesInvoiceDiscountTypeResponseSchema
>

export const SalesInvoiceDiscountResponseSchema = Schema.NullOr(
  Schema.Struct({
    type: SalesInvoiceDiscountTypeResponseSchema,
    value: Schema.String.annotate({
      description:
        'A string containing an exact monetary amount in the given currency, or the percentage.',
      jsonSchemaExamples: ['10.00'],
    }),
  }),
)

export type SalesInvoiceDiscountResponse = Schema.Schema.Type<
  typeof SalesInvoiceDiscountResponseSchema
>

export const SalesInvoiceLineItemResponseSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  vatRate: Schema.String.annotate({
    description: 'The vat rate to be applied to this line item.',
    jsonSchemaExamples: ['21.00'],
  }),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  }),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountResponseSchema.annotate({
      description: 'The discount to be applied to the line item.',
    }),
  ),
})

export type SalesInvoiceLineItemResponse = Schema.Schema.Type<
  typeof SalesInvoiceLineItemResponseSchema
>

export const EntitySalesInvoiceResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      jsonSchemaExamples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    SalesInvoiceTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  invoiceNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      jsonSchemaExamples: ['INV-0000001'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['draft'] })),
  eInvoiceStatus: Schema.optionalKey(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: Schema.optionalKey(SalesInvoiceVatSchemeResponseSchema),
  vatMode: Schema.optionalKey(SalesInvoiceVatModeResponseSchema),
  memo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      jsonSchemaExamples: ['This is a memo!'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    }),
  ),
  paymentTerm: Schema.optionalKey(SalesInvoicePaymentTermResponseSchema),
  paymentDetails: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    }),
  ),
  emailDetails: Schema.optionalKey(
    SalesInvoiceEmailDetailsSchema.annotate({
      description:
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['cst_8wmqcHMN4U'],
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['mdt_pWUnw6pkBN'],
    }),
  ),
  recipientIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      jsonSchemaExamples: ['customer-xyz-0123'],
    }),
  ),
  recipient: Schema.optionalKey(SalesInvoiceRecipientResponseSchema),
  lines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SalesInvoiceLineItemResponseSchema)).annotate({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    }),
  ),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountResponseSchema.annotate({
      description:
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
    }),
  ),
  isEInvoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      jsonSchemaExamples: [false],
    }),
  ),
  amountDue: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The amount that is left to be paid.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  subtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT before discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total amount with VAT.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalVatAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total VAT amount.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  discountedSubtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT after discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  issuedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      invoicePayment: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
        }),
      ),
      pdfLink: Schema.optionalKey(
        Schema.NullOr(UrlSchema).annotate({
          description: 'The URL the invoice is available at, if generated.',
        }),
      ),
      documentation: Schema.optionalKey(UrlSchema),
      next: Schema.optionalKey(Schema.NullOr(UrlSchema)),
      previous: Schema.optionalKey(Schema.NullOr(UrlSchema)),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export type EntitySalesInvoiceResponse = Schema.Schema.Type<typeof EntitySalesInvoiceResponseSchema>

export const SalesInvoicePaymentDetailsSourceResponseSchema = Schema.Literals([
  'manual',
  'payment-link',
  'payment',
]).annotate({
  description: 'The way through which the invoice is to be set to paid.',
  jsonSchemaExamples: ['payment-link'],
})

export type SalesInvoicePaymentDetailsSourceResponse = Schema.Schema.Type<
  typeof SalesInvoicePaymentDetailsSourceResponseSchema
>

export const SalesInvoicePaymentDetailsResponseSchema = Schema.Struct({
  source: SalesInvoicePaymentDetailsSourceResponseSchema,
  sourceReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      jsonSchemaExamples: ['pl_d9fQur83kFdhH8hIhaZfq'],
    }),
  ),
})

export type SalesInvoicePaymentDetailsResponse = Schema.Schema.Type<
  typeof SalesInvoicePaymentDetailsResponseSchema
>

export const SalesInvoiceResponseSchema = (() => {
  const M0 = EntitySalesInvoiceResponseSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(SalesInvoiceStatusResponseSchema),
    paymentDetails: Schema.optionalKey(
      Schema.Array(SalesInvoicePaymentDetailsResponseSchema).annotate({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SalesInvoiceResponse = Schema.Schema.Type<typeof SalesInvoiceResponseSchema>

export const BusinessAccountTransferTokenSchema = Schema.String.check(
  Schema.isPattern(/^batrf_.+$/),
).annotate({ jsonSchemaExamples: ['batrf_87GByBuj4UCcUTEbs6aGJ'] })

export type BusinessAccountTransferToken = Schema.Schema.Type<
  typeof BusinessAccountTransferTokenSchema
>

export const TransferPartySchema = Schema.Struct({
  fullName: Schema.String.annotate({
    description: 'The full name of the account holder.',
    jsonSchemaExamples: ['Jan Jansen'],
  }),
  account: Schema.Struct({
    iban: Schema.String.annotate({
      description: 'The IBAN (International Bank Account Number) of the account holder.',
      jsonSchemaExamples: ['NL02ABNA0123456789'],
    }),
  }).annotate({ description: 'The bank account details of the party.' }),
}).annotate({
  description:
    "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
})

export type TransferParty = Schema.Schema.Type<typeof TransferPartySchema>

export const BusinessAccountTransactionTokenSchema = Schema.String.check(
  Schema.isPattern(/^batr_.+$/),
).annotate({ jsonSchemaExamples: ['batr_87GByBuj4UCcUTEbs6aGJ'] })

export type BusinessAccountTransactionToken = Schema.Schema.Type<
  typeof BusinessAccountTransactionTokenSchema
>

export const TransferSchemeTypeSchema = Schema.Literals([
  'sepa-credit-inst',
  'sepa-credit',
]).annotate({
  description:
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  jsonSchemaExamples: ['sepa-credit-inst'],
})

export type TransferSchemeType = Schema.Schema.Type<typeof TransferSchemeTypeSchema>

export const TransferSchemeSchema = Schema.Struct({ type: TransferSchemeTypeSchema }).annotate({
  description: 'The scheme, as requested by the client.',
})

export type TransferScheme = Schema.Schema.Type<typeof TransferSchemeSchema>

export const CreditDebitIndicatorSchema = Schema.Literals(['credit', 'debit']).annotate({
  description:
    'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
  jsonSchemaExamples: ['debit'],
  readOnly: true,
})

export type CreditDebitIndicator = Schema.Schema.Type<typeof CreditDebitIndicatorSchema>

export const TransferStatusSchema = Schema.Literals([
  'requested',
  'initiated',
  'pending-review',
  'processed',
  'failed',
  'blocked',
  'returned',
]).annotate({
  description: 'The status of the transfer.',
  jsonSchemaExamples: ['initiated'],
  readOnly: true,
})

export type TransferStatus = Schema.Schema.Type<typeof TransferStatusSchema>

export const StatusReasonCodeSchema = Schema.Literals([
  'insufficient-funds',
  'rejected',
  'error',
]).annotate({
  description: "A machine-readable code indicating the reason for the transfer's terminal status.",
  jsonSchemaExamples: ['insufficient-funds'],
})

export type StatusReasonCode = Schema.Schema.Type<typeof StatusReasonCodeSchema>

export const StatusReasonCodeResponseSchema = Schema.Literals([
  'insufficient-funds',
  'rejected',
  'error',
]).annotate({
  description: "A machine-readable code indicating the reason for the transfer's terminal status.",
  jsonSchemaExamples: ['insufficient-funds'],
})

export type StatusReasonCodeResponse = Schema.Schema.Type<typeof StatusReasonCodeResponseSchema>

export const StatusReason2Schema = Schema.NullOr(
  Schema.Struct({
    code: Schema.optionalKey(StatusReasonCodeResponseSchema),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
        jsonSchemaExamples: ['The creditor account does not exist.'],
      }),
    ),
  }),
).annotate({
  description:
    'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
  readOnly: true,
})

export type StatusReason2 = Schema.Schema.Type<typeof StatusReason2Schema>

export const StatusHistoryEntrySchema = Schema.Struct({
  status: TransferStatusSchema.annotate({
    description: 'The status that the transfer transitioned to.',
  }),
  createdAt: CreatedAtSchema,
  statusReason: Schema.optionalKey(StatusReason2Schema),
}).annotate({
  description:
    "Represents an entry in the transfer's status history, recording a past status transition.",
})

export type StatusHistoryEntry = Schema.Schema.Type<typeof StatusHistoryEntrySchema>

export const EntityTransferSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      jsonSchemaExamples: ['business-account-transfer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    BusinessAccountTransferTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  debtorIban: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      jsonSchemaExamples: ['NL55MLLE0123456789'],
      writeOnly: true,
    }),
  ),
  debtor: Schema.optionalKey(
    TransferPartySchema.annotate({
      description: 'The debtor (sender) of the transfer, including their name and account details.',
      readOnly: true,
    }),
  ),
  creditor: Schema.optionalKey(
    TransferPartySchema.annotate({
      description:
        'The creditor (recipient) of the transfer, including their name and account details.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).annotate({
      description:
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      jsonSchemaExamples: ['Invoice 12345'],
    }),
  ),
  businessAccountTransactionId: Schema.optionalKey(
    BusinessAccountTransactionTokenSchema.annotate({
      description:
        'The identifier of the corresponding transaction in the business accounts transaction resource.',
      readOnly: true,
    }),
  ),
  transferScheme: Schema.optionalKey(TransferSchemeSchema),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
  status: Schema.optionalKey(TransferStatusSchema),
  statusHistory: Schema.optionalKey(
    Schema.Array(StatusHistoryEntrySchema).annotate({
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  statusReason: Schema.optionalKey(StatusReason2Schema),
  metadata: Schema.optionalKey(MetadataSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
})

export type EntityTransfer = Schema.Schema.Type<typeof EntityTransferSchema>

export const TransferSchemeTypeResponseSchema = Schema.Literals([
  'sepa-credit-inst',
  'sepa-credit',
]).annotate({
  description:
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  jsonSchemaExamples: ['sepa-credit-inst'],
})

export type TransferSchemeTypeResponse = Schema.Schema.Type<typeof TransferSchemeTypeResponseSchema>

export const TransferSchemeResponseSchema = Schema.Struct({
  type: TransferSchemeTypeResponseSchema,
}).annotate({ description: 'The scheme, as requested by the client.' })

export type TransferSchemeResponse = Schema.Schema.Type<typeof TransferSchemeResponseSchema>

export const StatusHistoryEntryResponseSchema = Schema.Struct({
  status: TransferStatusSchema.annotate({
    description: 'The status that the transfer transitioned to.',
  }),
  createdAt: CreatedAtSchema,
  statusReason: Schema.optionalKey(StatusReason2Schema),
}).annotate({
  description:
    "Represents an entry in the transfer's status history, recording a past status transition.",
})

export type StatusHistoryEntryResponse = Schema.Schema.Type<typeof StatusHistoryEntryResponseSchema>

export const EntityTransferResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      jsonSchemaExamples: ['business-account-transfer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    BusinessAccountTransferTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  debtorIban: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      jsonSchemaExamples: ['NL55MLLE0123456789'],
      writeOnly: true,
    }),
  ),
  debtor: Schema.optionalKey(
    TransferPartySchema.annotate({
      description: 'The debtor (sender) of the transfer, including their name and account details.',
      readOnly: true,
    }),
  ),
  creditor: Schema.optionalKey(
    TransferPartySchema.annotate({
      description:
        'The creditor (recipient) of the transfer, including their name and account details.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/),
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).annotate({
      description:
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      jsonSchemaExamples: ['Invoice 12345'],
    }),
  ),
  businessAccountTransactionId: Schema.optionalKey(
    BusinessAccountTransactionTokenSchema.annotate({
      description:
        'The identifier of the corresponding transaction in the business accounts transaction resource.',
      readOnly: true,
    }),
  ),
  transferScheme: Schema.optionalKey(TransferSchemeResponseSchema),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
  status: Schema.optionalKey(TransferStatusSchema),
  statusHistory: Schema.optionalKey(
    Schema.Array(StatusHistoryEntryResponseSchema).annotate({
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  statusReason: Schema.optionalKey(StatusReason2Schema),
  metadata: Schema.optionalKey(MetadataSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
})

export type EntityTransferResponse = Schema.Schema.Type<typeof EntityTransferResponseSchema>

export const TransferResponseSchema = EntityTransferResponseSchema

export type TransferResponse = Schema.Schema.Type<typeof TransferResponseSchema>

export const DraftTransferTokenSchema = Schema.String.check(
  Schema.isPattern(/^badrt_.+$/),
).annotate({ jsonSchemaExamples: ['badrt_87GByBuj4UCcUTEbs6aGJ'] })

export type DraftTransferToken = Schema.Schema.Type<typeof DraftTransferTokenSchema>

export const DraftTransferPartySchema = Schema.Struct({
  fullName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ).annotate({
    description: 'The full name of the account holder.',
    jsonSchemaExamples: ['Jan Jansen'],
  }),
  account: Schema.Struct({
    iban: Schema.String.check(Schema.isPattern(/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/)).annotate({
      description: 'The IBAN (International Bank Account Number) of the account holder.',
      jsonSchemaExamples: ['NL02ABNA0123456789'],
    }),
  }).annotate({ description: 'The bank account details of the party.' }),
}).annotate({
  description:
    "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
})

export type DraftTransferParty = Schema.Schema.Type<typeof DraftTransferPartySchema>

export const DraftTransferStatusSchema = Schema.Literals([
  'pending-review',
  'approved',
  'declined',
]).annotate({
  description: 'The status of the draft transfer.',
  jsonSchemaExamples: ['pending-review'],
})

export type DraftTransferStatus = Schema.Schema.Type<typeof DraftTransferStatusSchema>

export const DraftTransferStatusReasonCodeSchema = Schema.Literals([
  'deleted-by-creator',
  'declined-by-initiator',
  'account-closed',
]).annotate({
  description:
    "A machine-readable code that indicates the reason for the draft transfer's current status.",
  jsonSchemaExamples: ['deleted-by-creator'],
})

export type DraftTransferStatusReasonCode = Schema.Schema.Type<
  typeof DraftTransferStatusReasonCodeSchema
>

export const DraftTransferStatusReasonCodeResponseSchema = Schema.Literals([
  'deleted-by-creator',
  'declined-by-initiator',
  'account-closed',
]).annotate({
  description:
    "A machine-readable code that indicates the reason for the draft transfer's current status.",
  jsonSchemaExamples: ['deleted-by-creator'],
})

export type DraftTransferStatusReasonCodeResponse = Schema.Schema.Type<
  typeof DraftTransferStatusReasonCodeResponseSchema
>

export const DraftTransferStatusReasonSchema = Schema.NullOr(
  Schema.Struct({
    code: DraftTransferStatusReasonCodeResponseSchema,
    message: Schema.String.annotate({
      description:
        "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
      jsonSchemaExamples: ['The draft transfer has been deleted by the user who created it'],
    }),
  }),
).annotate({
  description:
    "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
  readOnly: true,
})

export type DraftTransferStatusReason = Schema.Schema.Type<typeof DraftTransferStatusReasonSchema>

export const EntityDraftTransferSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      jsonSchemaExamples: ['business-account-draft-transfer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    DraftTransferTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  debtorIban: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)).annotate({
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      jsonSchemaExamples: ['NL55MLLE0123456789'],
      writeOnly: true,
    }),
  ),
  debtor: Schema.optionalKey(
    DraftTransferPartySchema.annotate({
      description:
        'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
      readOnly: true,
    }),
  ),
  creditor: Schema.optionalKey(
    DraftTransferPartySchema.annotate({
      description:
        'The creditor (recipient) of the draft transfer, including their name and account details.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).annotate({
      description:
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      jsonSchemaExamples: ['Invoice 12345'],
    }),
  ),
  scheduledExecutionDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      jsonSchemaExamples: ['2025-03-01'],
    }),
  ),
  status: Schema.optionalKey(DraftTransferStatusSchema.annotate({ readOnly: true })),
  statusReason: Schema.optionalKey(DraftTransferStatusReasonSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  approvedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  declinedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.Struct({
        href: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
            ],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['application/hal+json'] }),
        ),
      }).annotate({ description: 'The URL to this draft transfer.' }),
    }).annotate({ description: 'Links to related resources.', readOnly: true }),
  ),
})

export type EntityDraftTransfer = Schema.Schema.Type<typeof EntityDraftTransferSchema>

export const DraftTransferStatusResponseSchema = Schema.Literals([
  'pending-review',
  'approved',
  'declined',
]).annotate({
  description: 'The status of the draft transfer.',
  jsonSchemaExamples: ['pending-review'],
})

export type DraftTransferStatusResponse = Schema.Schema.Type<
  typeof DraftTransferStatusResponseSchema
>

export const EntityDraftTransferResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      jsonSchemaExamples: ['business-account-draft-transfer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    DraftTransferTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  debtorIban: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)).annotate({
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      jsonSchemaExamples: ['NL55MLLE0123456789'],
      writeOnly: true,
    }),
  ),
  debtor: Schema.optionalKey(
    DraftTransferPartySchema.annotate({
      description:
        'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
      readOnly: true,
    }),
  ),
  creditor: Schema.optionalKey(
    DraftTransferPartySchema.annotate({
      description:
        'The creditor (recipient) of the draft transfer, including their name and account details.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 140, {
          expected: 'a string of at most 140 characters',
        }),
      ),
    ).annotate({
      description:
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      jsonSchemaExamples: ['Invoice 12345'],
    }),
  ),
  scheduledExecutionDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      jsonSchemaExamples: ['2025-03-01'],
    }),
  ),
  status: Schema.optionalKey(DraftTransferStatusResponseSchema.annotate({ readOnly: true })),
  statusReason: Schema.optionalKey(DraftTransferStatusReasonSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  approvedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  declinedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      jsonSchemaExamples: ['2025-01-01T12:05:00+00:00'],
      readOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.Struct({
        href: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
            ],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['application/hal+json'] }),
        ),
      }).annotate({ description: 'The URL to this draft transfer.' }),
    }).annotate({ description: 'Links to related resources.', readOnly: true }),
  ),
})

export type EntityDraftTransferResponse = Schema.Schema.Type<
  typeof EntityDraftTransferResponseSchema
>

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export type DraftTransferResponse = Schema.Schema.Type<typeof DraftTransferResponseSchema>

export const BusinessAccountTokenSchema = Schema.String.check(Schema.isPattern(/^ba_.+$/)).annotate(
  { jsonSchemaExamples: ['ba_nopqrstuvwxyz23456789A'] },
)

export type BusinessAccountToken = Schema.Schema.Type<typeof BusinessAccountTokenSchema>

export const AccountDetailsSchema = Schema.Struct({
  accountHolderName: Schema.String.annotate({
    description: 'The name of the account holder.',
    jsonSchemaExamples: ['Mollie B.V.'],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A name of the account.',
      jsonSchemaExamples: ['Main Checking Account'],
    }),
  ),
  currency: Schema.String.annotate({
    description: 'The currency of the account in ISO 4217 format.',
    jsonSchemaExamples: ['EUR'],
  }),
  iban: Schema.String.annotate({
    description: 'The IBAN (International Bank Account Number) of the account.',
    jsonSchemaExamples: ['NL95MLLE1234567890'],
  }),
  bic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC (Bank Identifier Code) of the account.',
      jsonSchemaExamples: ['MLLENL2AXXX'],
    }),
  ),
}).annotate({
  description: 'The account holder details and bank account information for the business account.',
})

export type AccountDetails = Schema.Schema.Type<typeof AccountDetailsSchema>

export const BalanceSchema = Schema.Struct({
  total: AmountSchema.annotate({
    description: 'The total available balance of the business account.',
  }),
}).annotate({ description: 'The balance of the business account.' })

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const AccountStatusSchema = Schema.Literals(['active', 'blocked', 'closed']).annotate({
  description: 'The status of the business account.',
  jsonSchemaExamples: ['active'],
  readOnly: true,
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const EntityBusinessAccountSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
      jsonSchemaExamples: ['business-account'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    BusinessAccountTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this business account. Mollie assigns this identifier at account creation\ntime.',
      readOnly: true,
    }),
  ),
  accountDetails: Schema.optionalKey(AccountDetailsSchema),
  balance: Schema.optionalKey(BalanceSchema),
  status: Schema.optionalKey(AccountStatusSchema),
  mode: Schema.optionalKey(ModeSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
})

export type EntityBusinessAccount = Schema.Schema.Type<typeof EntityBusinessAccountSchema>

export const BusinessAccountResponseSchema = (() => {
  const M0 = EntityBusinessAccountSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Struct({
        self: UrlSchema.annotate({ description: 'The URL to this business account.' }),
        documentation: UrlSchema.annotate({
          description: 'The URL to the business account endpoint documentation.',
        }),
      }).annotate({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type BusinessAccountResponse = Schema.Schema.Type<typeof BusinessAccountResponseSchema>

export const DisputeTokenSchema = Schema.String.annotate({ jsonSchemaExamples: ['dsp_5B8cwPMGnU'] })

export type DisputeToken = Schema.Schema.Type<typeof DisputeTokenSchema>

export const DisputeStatusSchema = Schema.Literals([
  'open',
  'response-required',
  'under-review',
  'lost',
  'won',
]).annotate({
  description: 'The current status of the dispute.',
  jsonSchemaExamples: ['response-required'],
})

export type DisputeStatus = Schema.Schema.Type<typeof DisputeStatusSchema>

export const EntityDisputeSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
    jsonSchemaExamples: ['dispute'],
    readOnly: true,
  }),
  id: DisputeTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp of the latest accepted update to the dispute.',
    jsonSchemaExamples: ['2026-01-15T10:30:00Z'],
    readOnly: true,
  }),
  responseDueBefore: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2024-02-12T12:13:35.0Z'],
    readOnly: true,
  }),
  reason: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reason code received from the payment method provider.',
        jsonSchemaExamples: ['4855'],
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A human-readable description of the dispute reason.',
        jsonSchemaExamples: ['Goods or services not provided or not as described'],
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Details about the dispute reason.', readOnly: true }),
  status: DisputeStatusSchema.annotate({ readOnly: true }),
  amount: AmountSchema,
  paymentId: PaymentTokenSchema.annotate({ readOnly: true }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    payment: Schema.optionalKey(UrlSchema),
    defenses: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  }),
})

export type EntityDispute = Schema.Schema.Type<typeof EntityDisputeSchema>

export const FileTokenSchema = Schema.String.annotate({ jsonSchemaExamples: ['file_1A2B3C4D5E'] })

export type FileToken = Schema.Schema.Type<typeof FileTokenSchema>

export const FilePurposeSchema = Schema.Literal('dispute-evidence').annotate({
  description: 'The purpose of the file.',
  jsonSchemaExamples: ['dispute-evidence'],
})

export type FilePurpose = Schema.Schema.Type<typeof FilePurposeSchema>

export const FileStatusSchema = Schema.Literals([
  'pending',
  'accepted',
  'rejected',
  'failed',
]).annotate({ description: 'The current status of the file.', jsonSchemaExamples: ['accepted'] })

export type FileStatus = Schema.Schema.Type<typeof FileStatusSchema>

export const FilePurposeResponseSchema = Schema.Literal('dispute-evidence').annotate({
  description: 'The purpose of the file.',
  jsonSchemaExamples: ['dispute-evidence'],
})

export type FilePurposeResponse = Schema.Schema.Type<typeof FilePurposeResponseSchema>

export const EntityFileSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
    jsonSchemaExamples: ['file'],
    readOnly: true,
  }),
  id: FileTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: Schema.String.annotate({
    description:
      "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    jsonSchemaExamples: ['2024-02-12T12:13:35.0Z'],
    readOnly: true,
  }),
  filename: Schema.String.annotate({
    description: 'The original filename.',
    jsonSchemaExamples: ['shipping-receipt.pdf'],
    readOnly: true,
  }),
  sizeInBytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'File size in bytes.',
    jsonSchemaExamples: [8429],
    readOnly: true,
  }),
  purpose: FilePurposeResponseSchema.annotate({ readOnly: true }),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      jsonSchemaExamples: ['pfl_5B8cwPMGnU'],
      readOnly: true,
    }),
  ),
  status: FileStatusSchema.annotate({ readOnly: true }),
  statusReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      jsonSchemaExamples: ['The file has been accepted as valid evidence.'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  }),
})

export type EntityFile = Schema.Schema.Type<typeof EntityFileSchema>

export const EntityPayoutResponseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    jsonSchemaExamples: ['payout'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description:
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
    readOnly: true,
  }),
  balanceId: Schema.String.annotate({
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
  }),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'The description that will appear on the bank statement for this payout.',
      jsonSchemaExamples: ['My payout description'],
    }),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      jsonSchemaExamples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    }),
  ),
  completedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      jsonSchemaExamples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      jsonSchemaExamples: [null],
      readOnly: true,
    }),
  ),
  mode: ModeSchema,
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema.annotate({ description: 'The URL to the current resource.' }),
      documentation: UrlSchema.annotate({
        description: 'The URL to the documentation of the current resource.',
      }),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityPayoutResponse = Schema.Schema.Type<typeof EntityPayoutResponseSchema>

export const EntityWebhookEventSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
    jsonSchemaExamples: ['event'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The identifier uniquely referring to this event.',
    jsonSchemaExamples: ['event_GvJ8WHrp5isUdRub9CJyH'],
    readOnly: true,
  }),
  type: WebhookEventTypesResponseSchema.annotate({ readOnly: true }),
  entityId: Schema.String.annotate({
    description: 'The entity token that triggered the event',
    jsonSchemaExamples: ['pl_qng5gbbv8NAZ5gpM5ZYgx'],
    readOnly: true,
  }),
  createdAt: Schema.String.annotate({
    description: "The event's date time of creation.",
    jsonSchemaExamples: ['2024-06-10T14:23:45+00:00'],
    readOnly: true,
  }),
  _embedded: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        entity: Schema.optionalKey(
          Schema.Union([
            PaymentResponseSchema,
            RefundResponseSchema,
            EntityChargebackSchema,
            CaptureResponseSchema,
            PaymentLinkResponseSchema,
            EntityPayoutResponseSchema,
            SalesInvoiceResponseSchema,
            TransferResponseSchema,
            DraftTransferResponseSchema,
            BusinessAccountResponseSchema,
            EntityDisputeSchema,
            EntityFileSchema,
          ]),
        ),
      }),
    ).annotate({ description: 'Full payload of the event.', readOnly: true }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    documentation: UrlSchema,
    entity: Schema.optionalKey(
      UrlSchema.annotate({
        description: 'The API resource URL of the entity that this event belongs to.',
      }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityWebhookEvent = Schema.Schema.Type<typeof EntityWebhookEventSchema>

export const ConnectBalanceTransferTokenSchema = Schema.String.check(
  Schema.isPattern(/^cbtr_.+$/),
).annotate({ jsonSchemaExamples: ['cbtr_j8NvRAM2WNZtsykpLEX8J'] })

export type ConnectBalanceTransferToken = Schema.Schema.Type<
  typeof ConnectBalanceTransferTokenSchema
>

export const BalanceTransferPartyTypeSchema = Schema.Literal('organization').annotate({
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type BalanceTransferPartyType = Schema.Schema.Type<typeof BalanceTransferPartyTypeSchema>

export const EntityBalanceTransferPartySchema = Schema.Struct({
  type: BalanceTransferPartyTypeSchema,
  id: OrganizationTokenSchema.annotate({
    description:
      'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    jsonSchemaExamples: ['Invoice fee'],
  }),
}).annotate({
  description: 'A party involved in the balance transfer, either the sender or the receiver.',
})

export type EntityBalanceTransferParty = Schema.Schema.Type<typeof EntityBalanceTransferPartySchema>

export const BalanceTransferStatusSchema = Schema.Literals([
  'created',
  'failed',
  'succeeded',
]).annotate({
  description: 'The status of the transfer.',
  jsonSchemaExamples: ['created'],
  readOnly: true,
})

export type BalanceTransferStatus = Schema.Schema.Type<typeof BalanceTransferStatusSchema>

export const BalanceTransferStatusReasonSchema = Schema.Literals([
  'request_created',
  'success',
  'source_not_allowed',
  'destination_not_allowed',
  'insufficient_funds',
  'invalid_source_balance',
  'invalid_destination_balance',
  'transfer_request_expired',
  'transfer_limit_reached',
]).annotate({
  description: "A machine-readable code that indicates the reason for the transfer's status.",
  jsonSchemaExamples: ['insufficient_funds'],
})

export type BalanceTransferStatusReason = Schema.Schema.Type<
  typeof BalanceTransferStatusReasonSchema
>

export const BalanceTransferCategorySchema = Schema.Literals([
  'invoice_collection',
  'purchase',
  'chargeback',
  'refund',
  'service_penalty',
  'discount_compensation',
  'manual_correction',
  'other_fee',
]).annotate({
  description:
    'The type of the transfer. Different fees may apply to different types of transfers.',
  jsonSchemaExamples: ['invoice_collection'],
})

export type BalanceTransferCategory = Schema.Schema.Type<typeof BalanceTransferCategorySchema>

export const EntityBalanceTransferSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
    jsonSchemaExamples: ['connect-balance-transfer'],
    readOnly: true,
  }),
  id: ConnectBalanceTransferTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    readOnly: true,
  }),
  amount: AmountSchema.annotate({
    description:
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  }),
  source: EntityBalanceTransferPartySchema,
  destination: EntityBalanceTransferPartySchema,
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The transfer description for initiating party.',
    jsonSchemaExamples: ['Invoice fee'],
  }),
  status: BalanceTransferStatusSchema,
  statusReason: Schema.Struct({
    code: BalanceTransferStatusReasonSchema,
    message: Schema.String.annotate({
      description: 'A description of the status reason, localized according to the transfer.',
      jsonSchemaExamples: ['Insufficient funds in the source balance.'],
    }),
  }).annotate({
    description: 'The reason for the current status of the transfer, if applicable.',
    readOnly: true,
  }),
  category: Schema.optionalKey(BalanceTransferCategorySchema),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      jsonSchemaExamples: [{ order_id: 12345, customer_id: 9876 }],
    }),
  ),
  createdAt: CreatedAtSchema,
  executedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})

export type EntityBalanceTransfer = Schema.Schema.Type<typeof EntityBalanceTransferSchema>

export const ExtraParameterParametersSchema = Schema.Struct({
  applePayPaymentToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
      jsonSchemaExamples: ['{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}'],
      writeOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
      jsonSchemaExamples: ['2025-12-08'],
      writeOnly: true,
    }),
  ),
  company: Schema.optionalKey(
    Schema.Struct({
      registrationNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "The organization's registration number.",
          jsonSchemaExamples: ['12345678'],
        }),
      ),
      vatNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "The organization's VAT number.",
          jsonSchemaExamples: ['NL123456789B01'],
        }),
      ),
      entityType: Schema.optionalKey(
        Schema.String.annotate({
          description: "The organization's entity type.",
          jsonSchemaExamples: ['LLC'],
        }),
      ),
    }).annotate({
      description:
        "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
      writeOnly: true,
    }),
  ),
  cardToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
      jsonSchemaExamples: ['tkn_12345'],
      writeOnly: true,
    }),
  ),
  googlePayPaymentToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
      jsonSchemaExamples: [
        '{"signature": "MEYCIQCv...", "protocolVersion": "ECv2", "signedMessage": "{\\"encryptedMessage\\":\\"...\\",\\"ephemeralPublicKey\\":\\"...\\",\\"tag\\":\\"...\\"}"}',
      ],
      writeOnly: true,
    }),
  ),
  voucherNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of the voucher.',
      jsonSchemaExamples: ['1234567890'],
      writeOnly: true,
    }),
  ),
  voucherPin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
      jsonSchemaExamples: ['1234'],
      writeOnly: true,
    }),
  ),
  consumerDateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
      jsonSchemaExamples: ['2000-01-01'],
      writeOnly: true,
    }),
  ),
  extraMerchantData: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
      writeOnly: true,
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
      jsonSchemaExamples: ['...'],
      writeOnly: true,
    }),
  ),
  digitalGoods: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
      jsonSchemaExamples: [true],
      writeOnly: true,
    }),
  ),
  customerReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
      jsonSchemaExamples: ['1234567890'],
      writeOnly: true,
    }),
  ),
  terminalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
      jsonSchemaExamples: ['term_1234567890'],
      writeOnly: true,
    }),
  ),
})

export type ExtraParameterParameters = Schema.Schema.Type<typeof ExtraParameterParametersSchema>

export const PaymentRequestSchema = (() => {
  const M0 = EntityPaymentSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['amount', 'description'].every((key) => key in input)))
  const M2 = Schema.Struct({
    method: Schema.optionalKey(
      Schema.Union([MethodSchema, Schema.Array(MethodSchema)]).annotate({
        description:
          "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
      }),
    ),
  })
  const M3 = ExtraParameterParametersSchema
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const DescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({
  description:
    'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
  jsonSchemaExamples: ['Chess Board'],
})

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const RedirectUrlSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  jsonSchemaExamples: ['https://example.org/redirect'],
})

export type RedirectUrl = Schema.Schema.Type<typeof RedirectUrlSchema>

export const CancelUrlSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  jsonSchemaExamples: ['https://example.org/cancel'],
})

export type CancelUrl = Schema.Schema.Type<typeof CancelUrlSchema>

export const WebhookUrlSchema = Schema.NullOr(Schema.String).annotate({
  description:
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  jsonSchemaExamples: ['https://example.org/webhooks'],
})

export type WebhookUrl = Schema.Schema.Type<typeof WebhookUrlSchema>

export const MethodRequestSchema = Schema.Union([
  MethodSchema,
  Schema.Array(MethodSchema),
]).annotate({
  description:
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
})

export type MethodRequest = Schema.Schema.Type<typeof MethodRequestSchema>

export const Locale2Schema = Schema.NullOr(LocaleSchema).annotate({
  description:
    'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
})

export type Locale2 = Schema.Schema.Type<typeof Locale2Schema>

export const DueDateSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
  jsonSchemaExamples: ['2025-01-01'],
  writeOnly: true,
})

export type DueDate = Schema.Schema.Type<typeof DueDateSchema>

export const RestrictPaymentMethodsToCountrySchema = Schema.NullOr(Schema.String).annotate({
  description:
    "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  jsonSchemaExamples: ['NL'],
})

export type RestrictPaymentMethodsToCountry = Schema.Schema.Type<
  typeof RestrictPaymentMethodsToCountrySchema
>

export const IssuerSchema = Schema.NullOr(Schema.String).annotate({
  description:
    '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
  jsonSchemaExamples: ['ideal_INGBNL2A'],
  writeOnly: true,
})

export type Issuer = Schema.Schema.Type<typeof IssuerSchema>

export const BillingAddressSchema = (() => {
  const M0 = PaymentAddressSchema
  const M1 = Schema.Struct({
    organizationName: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
})

export type BillingAddress = Schema.Schema.Type<typeof BillingAddressSchema>

export const ShippingAddressSchema = PaymentAddressSchema.annotate({
  description:
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
})

export type ShippingAddress = Schema.Schema.Type<typeof ShippingAddressSchema>

export const ProfileIdSchema = ProfileTokenSchema.annotate({
  description:
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
})

export type ProfileId = Schema.Schema.Type<typeof ProfileIdSchema>

export const UnmatchedCreditTransferTokenSchema = Schema.String.check(
  Schema.isPattern(/^uct_.+$/),
).annotate({ jsonSchemaExamples: ['uct_abcDEFghij123456789'] })

export type UnmatchedCreditTransferToken = Schema.Schema.Type<
  typeof UnmatchedCreditTransferTokenSchema
>

export const UnmatchedCreditTransferStatusSchema = Schema.Literals([
  'received',
  'matched',
  'returned',
  'expired',
]).annotate({ jsonSchemaExamples: ['received'] })

export type UnmatchedCreditTransferStatus = Schema.Schema.Type<
  typeof UnmatchedCreditTransferStatusSchema
>

export const EntityUnmatchedCreditTransferSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
    jsonSchemaExamples: ['unmatched-credit-transfer'],
    readOnly: true,
  }),
  id: UnmatchedCreditTransferTokenSchema.annotate({
    description: 'The identifier uniquely referring to this unmatched credit transfer.',
    readOnly: true,
  }),
  profileId: ProfileTokenSchema.annotate({ readOnly: true }),
  amount: AmountSchema,
  source: Schema.Struct({
    format: Schema.String.annotate({
      description: 'The format of the source account. Currently always `iban`.',
      jsonSchemaExamples: ['iban'],
    }),
    accountHolderName: Schema.String.annotate({
      description: 'The name of the account holder who sent the unmatched credit transfer.',
      jsonSchemaExamples: ['Jan Jansen'],
    }),
    iban: Schema.String.annotate({
      description: "The IBAN of the sender's bank account.",
      jsonSchemaExamples: ['NL91ABNA0417164300'],
    }),
    bic: Schema.String.annotate({
      description: "The BIC of the sender's bank.",
      jsonSchemaExamples: ['ABNANL2A'],
    }),
  }).annotate({ description: 'Details about the sender of the credit transfer.', readOnly: true }),
  remittanceInformation: Schema.Struct({
    unstructured: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unstructured remittance information, such as a free-text payment description.',
        jsonSchemaExamples: [''],
      }),
    ),
    references: Schema.optionalKey(
      Schema.Struct({
        creditorReference: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The creditor reference.',
            jsonSchemaExamples: ['RF33678094651239'],
          }),
        ),
        endToEndId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The end-to-end identifier.',
            jsonSchemaExamples: ['NOTPROVIDED'],
          }),
        ),
      }).annotate({
        description: 'Structured references provided with the unmatched credit transfer.',
      }),
    ),
  }).annotate({
    description: 'Remittance information provided with the unmatched credit transfer.',
    readOnly: true,
  }),
  status: UnmatchedCreditTransferStatusSchema.annotate({
    description: 'The status of the unmatched credit transfer.',
  }),
  createdAt: CreatedAtSchema,
  expiresAt: Schema.String.annotate({
    description:
      'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2024-03-22T09:13:37+00:00'],
    readOnly: true,
  }),
  paymentIds: Schema.optionalKey(
    Schema.Array(PaymentTokenSchema).annotate({
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: Schema.optionalKey(
      Schema.Struct({
        href: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
            ],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['application/hal+json'] }),
        ),
      }).annotate({ description: 'The URL to this unmatched credit transfer.' }),
    ),
    documentation: Schema.optionalKey(
      Schema.Struct({
        href: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: ['https://docs.mollie.com/reference/get-unmatched-credit-transfer'],
          }),
        ),
        type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['text/html'] })),
      }).annotate({ description: 'The URL to the documentation of this endpoint.' }),
    ),
  }).annotate({ description: 'Links to related resources.', readOnly: true }),
})

export type EntityUnmatchedCreditTransfer = Schema.Schema.Type<
  typeof EntityUnmatchedCreditTransferSchema
>

export const UnmatchedCreditTransferMatchRequestSchema = Schema.Struct({
  paymentIds: Schema.Array(PaymentTokenSchema).annotate({
    description: 'The IDs of the payments to match against the unmatched credit transfer.',
  }),
})

export type UnmatchedCreditTransferMatchRequest = Schema.Schema.Type<
  typeof UnmatchedCreditTransferMatchRequestSchema
>

export const UnmatchedCreditTransferActionTokenSchema = Schema.String.check(
  Schema.isPattern(/^uct-act_.+$/),
).annotate({ jsonSchemaExamples: ['uct-act_xyz789'] })

export type UnmatchedCreditTransferActionToken = Schema.Schema.Type<
  typeof UnmatchedCreditTransferActionTokenSchema
>

export const UnmatchedCreditTransferActionTypeSchema = Schema.Literals(['match', 'return'])

export type UnmatchedCreditTransferActionType = Schema.Schema.Type<
  typeof UnmatchedCreditTransferActionTypeSchema
>

export const UnmatchedCreditTransferActionStatusSchema = Schema.Literal('pending')

export type UnmatchedCreditTransferActionStatus = Schema.Schema.Type<
  typeof UnmatchedCreditTransferActionStatusSchema
>

export const EntityUnmatchedCreditTransferActionSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource type of the object.',
      jsonSchemaExamples: ['unmatched-credit-transfer-action'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    UnmatchedCreditTransferActionTokenSchema.annotate({
      description: 'The identifier uniquely referring to this unmatched credit transfer action.',
      readOnly: true,
    }),
  ),
  unmatchedCreditTransferId: Schema.optionalKey(
    UnmatchedCreditTransferTokenSchema.annotate({
      description: 'The identifier of the unmatched credit transfer this action belongs to.',
      readOnly: true,
    }),
  ),
  action: Schema.optionalKey(
    UnmatchedCreditTransferActionTypeSchema.annotate({
      description: 'The action performed on the unmatched credit transfer.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    UnmatchedCreditTransferActionStatusSchema.annotate({
      description: 'The current status of the action.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  details: Schema.optionalKey(
    Schema.Struct({
      paymentIds: Schema.optionalKey(
        Schema.Array(PaymentTokenSchema).annotate({
          description: 'The IDs of the payments matched to the unmatched credit transfer.',
        }),
      ),
    }).annotate({ description: 'Additional details about the action.', readOnly: true }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
              ],
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['application/hal+json'] }),
          ),
        }).annotate({ description: 'The URL to this action.' }),
      ),
      documentation: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://docs.mollie.com/reference/match-unmatched-credit-transfer',
              ],
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['text/html'] })),
        }).annotate({ description: 'The URL to the documentation of this endpoint.' }),
      ),
    }).annotate({ description: 'Links to related resources.', readOnly: true }),
  ),
})

export type EntityUnmatchedCreditTransferAction = Schema.Schema.Type<
  typeof EntityUnmatchedCreditTransferActionSchema
>

export const UnmatchedCreditTransferActionResponseSchema = (() => {
  const M0 = EntityUnmatchedCreditTransferActionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'unmatchedCreditTransferId',
        'action',
        'status',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UnmatchedCreditTransferActionResponse = Schema.Schema.Type<
  typeof UnmatchedCreditTransferActionResponseSchema
>

export const SessionTokenSchema = Schema.String.check(Schema.isPattern(/^sess_.+$/)).annotate({
  jsonSchemaExamples: ['sess_82jFYDTrLcCQV68NLDvMJ'],
})

export type SessionToken = Schema.Schema.Type<typeof SessionTokenSchema>

export const SessionStatusSchema = Schema.Literals(['open', 'completed', 'expired']).annotate({
  description: "The Checkout Session's status.",
  jsonSchemaExamples: ['open'],
  readOnly: true,
})

export type SessionStatus = Schema.Schema.Type<typeof SessionStatusSchema>

export const SessionLineItemSchema = Schema.Struct({
  type: Schema.optionalKey(PaymentLineTypeResponseSchema),
  description: Schema.String.annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  quantityUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      jsonSchemaExamples: ['pcs'],
    }),
  ),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
    }),
  ),
  totalAmount: AmountSchema.annotate({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      jsonSchemaExamples: ['21.00'],
    }),
  ),
  vatAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      jsonSchemaExamples: ['9780241661628'],
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to an image of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
  productUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
})

export type SessionLineItem = Schema.Schema.Type<typeof SessionLineItemSchema>

export const SessionRequiredCustomerDetailsSchema = Schema.Literals([
  'email',
  'billing-address',
  'shipping-address',
]).annotate({
  description: 'Customer details that should be collected during checkout.',
  jsonSchemaExamples: ['billing-address'],
})

export type SessionRequiredCustomerDetails = Schema.Schema.Type<
  typeof SessionRequiredCustomerDetailsSchema
>

export const SessionSequenceTypeSchema = Schema.Literals(['oneoff', 'first']).annotate({
  jsonSchemaExamples: ['oneoff'],
})

export type SessionSequenceType = Schema.Schema.Type<typeof SessionSequenceTypeSchema>

export const EntitySessionSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource type of the object.',
      jsonSchemaExamples: ['session'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    SessionTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  clientAccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      jsonSchemaExamples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(SessionStatusSchema.annotate({ readOnly: true })),
  amount: Schema.optionalKey(AmountSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      jsonSchemaExamples: ['Order #12345'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(SessionLineItemSchema).annotate({
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      jsonSchemaExamples: ['https://example.org/redirect'],
    }),
  ),
  requiredCustomerDetails: Schema.optionalKey(
    Schema.Array(SessionRequiredCustomerDetailsSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      }),
  ),
  billingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
    }),
  ),
  shipping: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(CustomerTokenSchema).annotate({
      description:
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    }),
  ),
  sequenceType: Schema.optionalKey(
    SessionSequenceTypeSchema.annotate({
      description:
        '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
    }),
  ),
  payment: Schema.optionalKey(
    Schema.Struct({
      webhookUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          jsonSchemaExamples: ['https://example.org/webhook'],
        }),
      ),
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  expiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      jsonSchemaExamples: ['2024-03-20T10:13:37+00:00'],
      readOnly: true,
    }),
  ),
  completedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      jsonSchemaExamples: ['2024-03-20T11:13:37+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({ self: UrlSchema }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntitySession = Schema.Schema.Type<typeof EntitySessionSchema>

export const SessionRequestSchema = (() => {
  const M0 = EntitySessionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['amount', 'description', 'lines', 'redirectUrl'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SessionRequest = Schema.Schema.Type<typeof SessionRequestSchema>

export const SessionLineItemResponseSchema = Schema.Struct({
  type: Schema.optionalKey(PaymentLineTypeResponseSchema),
  description: Schema.String.annotate({
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
    jsonSchemaExamples: ['LEGO 4440 Forest Police Station'],
  }),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'The number of items.',
    jsonSchemaExamples: [1],
  }),
  quantityUnit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
      jsonSchemaExamples: ['pcs'],
    }),
  ),
  unitPrice: AmountSchema.annotate({
    description:
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  }),
  discountAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
    }),
  ),
  totalAmount: AmountSchema.annotate({
    description:
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  }),
  vatRate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      jsonSchemaExamples: ['21.00'],
    }),
  ),
  vatAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
      jsonSchemaExamples: ['9780241661628'],
    }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to an image of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
  productUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link pointing to the product page in your web shop of the product sold.',
      jsonSchemaExamples: ['https://...'],
    }),
  ),
})

export type SessionLineItemResponse = Schema.Schema.Type<typeof SessionLineItemResponseSchema>

export const SessionRequiredCustomerDetailsResponseSchema = Schema.Literals([
  'email',
  'billing-address',
  'shipping-address',
]).annotate({
  description: 'Customer details that should be collected during checkout.',
  jsonSchemaExamples: ['billing-address'],
})

export type SessionRequiredCustomerDetailsResponse = Schema.Schema.Type<
  typeof SessionRequiredCustomerDetailsResponseSchema
>

export const SessionSequenceTypeResponseSchema = Schema.Literals(['oneoff', 'first']).annotate({
  jsonSchemaExamples: ['oneoff'],
})

export type SessionSequenceTypeResponse = Schema.Schema.Type<
  typeof SessionSequenceTypeResponseSchema
>

export const EntitySessionResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource type of the object.',
      jsonSchemaExamples: ['session'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    SessionTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  clientAccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      jsonSchemaExamples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(SessionStatusSchema.annotate({ readOnly: true })),
  amount: Schema.optionalKey(AmountSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      jsonSchemaExamples: ['Order #12345'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.Array(SessionLineItemResponseSchema).annotate({
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      jsonSchemaExamples: ['https://example.org/redirect'],
    }),
  ),
  requiredCustomerDetails: Schema.optionalKey(
    Schema.Array(SessionRequiredCustomerDetailsResponseSchema)
      .check(Schema.isUnique())
      .annotate({
        description:
          "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      }),
  ),
  billingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
    }),
  ),
  shipping: Schema.optionalKey(
    Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(CustomerTokenSchema).annotate({
      description:
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    }),
  ),
  sequenceType: Schema.optionalKey(
    SessionSequenceTypeResponseSchema.annotate({
      description:
        '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
    }),
  ),
  payment: Schema.optionalKey(
    Schema.Struct({
      webhookUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          jsonSchemaExamples: ['https://example.org/webhook'],
        }),
      ),
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  expiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      jsonSchemaExamples: ['2024-03-20T10:13:37+00:00'],
      readOnly: true,
    }),
  ),
  completedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      jsonSchemaExamples: ['2024-03-20T11:13:37+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({ self: UrlSchema }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntitySessionResponse = Schema.Schema.Type<typeof EntitySessionResponseSchema>

export const SessionResponseSchema = (() => {
  const M0 = EntitySessionResponseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'clientAccessToken',
        'mode',
        'createdAt',
        'amount',
        'description',
        'redirectUrl',
        'status',
        'profileId',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SessionResponse = Schema.Schema.Type<typeof SessionResponseSchema>

export const MethodResourceParameterSchema = Schema.Literals(['payments', 'orders']).annotate({
  jsonSchemaExamples: ['payments'],
})

export type MethodResourceParameter = Schema.Schema.Type<typeof MethodResourceParameterSchema>

export const MethodIncludeWalletsParameterSchema = Schema.Literals([
  'applepay',
  'googlepay',
]).annotate({ jsonSchemaExamples: ['applepay'] })

export type MethodIncludeWalletsParameter = Schema.Schema.Type<
  typeof MethodIncludeWalletsParameterSchema
>

export const MethodIdSchema = Schema.NullOr(
  Schema.Literals([
    'alma',
    'applepay',
    'bacs',
    'bancomatpay',
    'bancontact',
    'banktransfer',
    'belfius',
    'billie',
    'billink',
    'bizum',
    'blik',
    'creditcard',
    'directdebit',
    'eps',
    'giftcard',
    'googlepay',
    'ideal',
    'in3',
    'kbc',
    'klarna',
    'mbway',
    'mobilepay',
    'multibanco',
    'mybank',
    'paybybank',
    'paypal',
    'paysafecard',
    'pointofsale',
    'przelewy24',
    'riverty',
    'satispay',
    'swish',
    'trustly',
    'twint',
    'vipps',
    'voucher',
    'wero',
  ]),
).annotate({
  description:
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  jsonSchemaExamples: ['ideal'],
})

export type MethodId = Schema.Schema.Type<typeof MethodIdSchema>

export const MethodStatusSchema = Schema.NullOr(
  Schema.Literals([
    'activated',
    'pending-boarding',
    'pending-review',
    'pending-external',
    'rejected',
  ]),
).annotate({
  description: "The payment method's activation status for this profile.",
  jsonSchemaExamples: ['activated'],
})

export type MethodStatus = Schema.Schema.Type<typeof MethodStatusSchema>

export const EntityMethodSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
    jsonSchemaExamples: ['method'],
    readOnly: true,
  }),
  id: MethodIdSchema.annotate({
    description:
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    jsonSchemaExamples: ['ideal'],
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description:
      'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
    jsonSchemaExamples: ['iDeal'],
    readOnly: true,
  }),
  minimumAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The minimum payment amount required to use this payment method.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  maximumAmount: AmountNullableSchema.annotate({
    description:
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    readOnly: true,
  }),
  image: Schema.Struct({
    size1x: Schema.String.annotate({
      description: 'The URL pointing to an icon of 32 by 24 pixels.',
      jsonSchemaExamples: ['https://...'],
    }),
    size2x: Schema.String.annotate({
      description: 'The URL pointing to an icon of 64 by 48 pixels.',
      jsonSchemaExamples: ['https://...'],
    }),
    svg: Schema.String.annotate({
      description:
        'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
      jsonSchemaExamples: ['https://...'],
    }),
  }).annotate({ description: 'URLs of images representing the payment method.', readOnly: true }),
  status: MethodStatusSchema,
  issuers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        resource: Schema.String.annotate({ jsonSchemaExamples: ['issuer'] }),
        id: Schema.String.annotate({ jsonSchemaExamples: ['ideal_ABNANL2A'] }),
        name: Schema.String.annotate({
          description: 'The full name of the issuer.',
          jsonSchemaExamples: ['ING Bank'],
        }),
        image: Schema.Struct({
          size1x: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL pointing to an icon of 32 by 24 pixels.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
          size2x: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL pointing to an icon of 64 by 48 pixels.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
          svg: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
        }).annotate({
          description:
            'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
        }),
      }).annotate({ readOnly: true }),
    ).annotate({
      description:
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    }),
  ),
  _links: Schema.Struct({ self: UrlSchema, documentation: Schema.optionalKey(UrlSchema) }).annotate(
    {
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    },
  ),
})

export type EntityMethod = Schema.Schema.Type<typeof EntityMethodSchema>

export const EntityMethodAllSchema = (() => {
  const M0 = EntityMethodSchema
  const M1 = Schema.Struct({
    pricing: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          description: Schema.String.annotate({
            description:
              'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
            jsonSchemaExamples: ['The Netherlands'],
          }),
          fixed: AmountSchema.annotate({ description: 'The fixed price charged per payment.' }),
          variable: Schema.String.annotate({
            description: 'The variable price charged per payment, as a percentage string.',
            jsonSchemaExamples: [0],
          }),
          feeRegion: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              jsonSchemaExamples: ['other'],
            }),
          ),
        }),
      ).annotate({
        description:
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EntityMethodAll = Schema.Schema.Type<typeof EntityMethodAllSchema>

export const EntityMethodGetSchema = (() => {
  const M0 = EntityMethodSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      MethodIdSchema.annotate({
        description:
          'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
        jsonSchemaExamples: ['ideal'],
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EntityMethodGet = Schema.Schema.Type<typeof EntityMethodGetSchema>

export const MethodIdWithIssuerSchema = Schema.Literals(['voucher', 'giftcard']).annotate({
  jsonSchemaExamples: ['voucher'],
})

export type MethodIdWithIssuer = Schema.Schema.Type<typeof MethodIdWithIssuerSchema>

export const MethodIssuerStatusSchema = Schema.Literals(['activated', 'pending-issuer']).annotate({
  description:
    'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
  jsonSchemaExamples: ['activated'],
})

export type MethodIssuerStatus = Schema.Schema.Type<typeof MethodIssuerStatusSchema>

export const GiftcardSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
    jsonSchemaExamples: ['issuer'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier of the payment method issuer.',
    jsonSchemaExamples: ['festivalcadeau'],
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description: 'The full name of the payment method issuer.',
    jsonSchemaExamples: ['FestivalCadeau Giftcard'],
    readOnly: true,
  }),
  status: MethodIssuerStatusSchema.annotate({ readOnly: true }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type Giftcard = Schema.Schema.Type<typeof GiftcardSchema>

export const VoucherSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
    jsonSchemaExamples: ['issuer'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier of the payment method issuer.',
    jsonSchemaExamples: ['edenred-belgium-eco'],
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description: 'The full name of the payment method issuer.',
    jsonSchemaExamples: ['Edenred Eco'],
    readOnly: true,
  }),
  image: Schema.Struct({
    size1x: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL pointing to an icon of 32 by 24 pixels.',
        jsonSchemaExamples: ['https://...'],
      }),
    ),
    size2x: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL pointing to an icon of 64 by 48 pixels.',
        jsonSchemaExamples: ['https://...'],
      }),
    ),
    svg: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        jsonSchemaExamples: ['https://...'],
      }),
    ),
  }).annotate({
    description: 'URLs of images representing the payment method issuer.',
    readOnly: true,
  }),
  status: MethodIssuerStatusSchema.annotate({ readOnly: true }),
  contractor: Schema.Struct({
    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Apetiz'] })),
    name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Apetiz'] })),
    contractId: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['someContractId'] }),
    ),
  }).annotate({
    description: 'Information regarding the *contractor*. Only relevant for `voucher` issuers.',
    readOnly: true,
  }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type Voucher = Schema.Schema.Type<typeof VoucherSchema>

export const RefundRequestSchema = (() => {
  const M0 = EntityRefundSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['amount'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RefundRequest = Schema.Schema.Type<typeof RefundRequestSchema>

export const EntitySession2Schema = Schema.Struct({})

export type EntitySession2 = Schema.Schema.Type<typeof EntitySession2Schema>

export const TestmodeSchema = Schema.NullOr(Schema.Boolean).annotate({
  description:
    'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  jsonSchemaExamples: [false],
  writeOnly: true,
})

export type Testmode = Schema.Schema.Type<typeof TestmodeSchema>

export const TerminalTokenSchema = Schema.String.check(Schema.isPattern(/^term_.+$/)).annotate({
  jsonSchemaExamples: ['term_vytxeTZskVKR7C7WgdSP3d'],
})

export type TerminalToken = Schema.Schema.Type<typeof TerminalTokenSchema>

export const TerminalStatusSchema = Schema.Literals(['pending', 'active', 'inactive']).annotate({
  description: 'The status of the terminal.',
  jsonSchemaExamples: ['active'],
})

export type TerminalStatus = Schema.Schema.Type<typeof TerminalStatusSchema>

export const TerminalBrandSchema = Schema.NullOr(Schema.Literals(['PAX', 'Tap'])).annotate({
  description: 'The brand of the terminal.',
  jsonSchemaExamples: ['PAX'],
})

export type TerminalBrand = Schema.Schema.Type<typeof TerminalBrandSchema>

export const TerminalModelSchema = Schema.NullOr(
  Schema.Literals(['A35', 'A77', 'A920', 'A920Pro', 'IM30', 'Tap']),
).annotate({
  description:
    "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
  jsonSchemaExamples: ['A920'],
})

export type TerminalModel = Schema.Schema.Type<typeof TerminalModelSchema>

export const EntityTerminalSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
    jsonSchemaExamples: ['terminal'],
    readOnly: true,
  }),
  id: TerminalTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    jsonSchemaExamples: ['Main Terminal'],
  }),
  status: TerminalStatusSchema.annotate({ readOnly: true }),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: Schema.NullOr(Schema.String).annotate({
    description:
      'The serial number of the terminal. The serial number is provided at terminal creation time.',
    jsonSchemaExamples: ['1234567890'],
  }),
  currency: Schema.String.annotate({
    description:
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
    jsonSchemaExamples: ['EUR'],
  }),
  profileId: ProfileTokenSchema.annotate({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  }),
  createdAt: CreatedAtSchema,
  updatedAt: Schema.String.annotate({
    description:
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    jsonSchemaExamples: ['2025-03-20T09:13:37+00:00'],
  }),
  _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityTerminal = Schema.Schema.Type<typeof EntityTerminalSchema>

export const TerminalPairingCodeTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['termpc_R7gX5Ea9bC4DkFj3G'],
})

export type TerminalPairingCodeToken = Schema.Schema.Type<typeof TerminalPairingCodeTokenSchema>

export const PairingCodeStatusSchema = Schema.Literals(['active', 'expired', 'revoked']).annotate({
  description: 'The status of the pairing code.',
  jsonSchemaExamples: ['active'],
})

export type PairingCodeStatus = Schema.Schema.Type<typeof PairingCodeStatusSchema>

export const EntityPairingCodeSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
    jsonSchemaExamples: ['terminal-pairing-code'],
    readOnly: true,
  }),
  id: TerminalPairingCodeTokenSchema.annotate({
    description: 'The unique identifier of the pairing code. Example: `termpc_R7gX5Ea9bC4DkFj3G`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  code: Schema.String.annotate({
    description:
      'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
    jsonSchemaExamples: ['20eb5ca1f78b48ae9e2b'],
    readOnly: true,
  }),
  profileId: Schema.String.annotate({
    description: 'The ID of the profile the terminal is being paired with.',
    jsonSchemaExamples: ['pfl_jA9bC4DkFj3G'],
  }),
  status: PairingCodeStatusSchema.annotate({ readOnly: true }),
  details: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        qrCode: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              height: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [256] })),
              width: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [256] })),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w...'],
                }),
              ),
            }),
          ).annotate({
            description: 'The QR code representation of the pairing code.',
            readOnly: true,
          }),
        ),
      }),
    ).annotate({
      description:
        'Additional pairing code data, present only when requested via the `include` parameter.',
      readOnly: true,
    }),
  ),
  expiresAt: Schema.String.annotate({
    description:
      'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
    jsonSchemaExamples: ['2025-12-10T10:15:00+00:00'],
    readOnly: true,
  }),
  revokedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
      jsonSchemaExamples: ['2025-12-10T10:03:23+00:00'],
      readOnly: true,
    }),
  ),
  createdAt: CreatedAtSchema,
  _links: Schema.Struct({
    self: UrlSchema,
    profile: UrlSchema.annotate({
      description: 'A link to the profile resource that the terminal will be paired with.',
    }),
    documentation: UrlSchema,
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntityPairingCode = Schema.Schema.Type<typeof EntityPairingCodeSchema>

export const ResourceSchema = Schema.String.annotate({
  description:
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  jsonSchemaExamples: ['dispute'],
  readOnly: true,
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const IdSchema = DisputeTokenSchema.annotate({ readOnly: true })

export type Id = Schema.Schema.Type<typeof IdSchema>

export const UpdatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The timestamp of the latest accepted update to the dispute.',
  jsonSchemaExamples: ['2026-01-15T10:30:00Z'],
  readOnly: true,
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const ResponseDueBeforeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  jsonSchemaExamples: ['2024-02-12T12:13:35.0Z'],
  readOnly: true,
})

export type ResponseDueBefore = Schema.Schema.Type<typeof ResponseDueBeforeSchema>

export const ReasonSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason code received from the payment method provider.',
      jsonSchemaExamples: ['4855'],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the dispute reason.',
      jsonSchemaExamples: ['Goods or services not provided or not as described'],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details about the dispute reason.', readOnly: true })

export type Reason = Schema.Schema.Type<typeof ReasonSchema>

export const StatusSchema = DisputeStatusSchema.annotate({ readOnly: true })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const PaymentIdSchema = PaymentTokenSchema.annotate({ readOnly: true })

export type PaymentId = Schema.Schema.Type<typeof PaymentIdSchema>

export const DisputeResolutionTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['dspr_5B8cwPMGnU6qLbRvo7qEZo'],
})

export type DisputeResolutionToken = Schema.Schema.Type<typeof DisputeResolutionTokenSchema>

export const ResolutionTypeSchema = Schema.Literal('loss-accepted').annotate({
  description: 'The type of resolution applied to the dispute.',
  jsonSchemaExamples: ['loss-accepted'],
})

export type ResolutionType = Schema.Schema.Type<typeof ResolutionTypeSchema>

export const ResolutionOutcomeSchema = Schema.Literals(['WON', 'LOST']).annotate({
  description: 'The canonical outcome of the resolution.',
  jsonSchemaExamples: ['LOST'],
})

export type ResolutionOutcome = Schema.Schema.Type<typeof ResolutionOutcomeSchema>

export const ResolutionTypeResponseSchema = Schema.Literal('loss-accepted').annotate({
  description: 'The type of resolution applied to the dispute.',
  jsonSchemaExamples: ['loss-accepted'],
})

export type ResolutionTypeResponse = Schema.Schema.Type<typeof ResolutionTypeResponseSchema>

export const EntityDisputeResolutionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
    jsonSchemaExamples: ['dispute-resolution'],
    readOnly: true,
  }),
  id: DisputeResolutionTokenSchema.annotate({ readOnly: true }),
  type: ResolutionTypeResponseSchema.annotate({ readOnly: true }),
  outcome: Schema.optionalKey(ResolutionOutcomeSchema.annotate({ readOnly: true })),
  outcomeDetails: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional outcome details from the payment provider or card scheme.',
      jsonSchemaExamples: ['The dispute was resolved in favor of the merchant.'],
      readOnly: true,
    }),
  ),
  createdAt: CreatedAtSchema,
})

export type EntityDisputeResolution = Schema.Schema.Type<typeof EntityDisputeResolutionSchema>

export const LinksSchema = Schema.Struct({
  self: Schema.optionalKey(UrlSchema),
  payment: Schema.optionalKey(UrlSchema),
  defenses: Schema.optionalKey(UrlSchema),
  documentation: Schema.optionalKey(UrlSchema),
}).annotate({
  description:
    'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
  readOnly: true,
})

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const EntityDisputeEmbeddedSchema = Schema.Struct({
  resource: ResourceSchema,
  id: IdSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: UpdatedAtSchema,
  responseDueBefore: ResponseDueBeforeSchema,
  reason: ReasonSchema,
  status: StatusSchema,
  amount: AmountSchema,
  paymentId: PaymentIdSchema,
  _embedded: Schema.optionalKey(
    Schema.Struct({
      evidence: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            resource: Schema.String.annotate({
              description:
                'Indicates the item is an evidence object. Will always contain the string `evidence`.',
              jsonSchemaExamples: ['evidence'],
              readOnly: true,
            }),
            type: Schema.String.annotate({
              description: 'Evidence item type.',
              jsonSchemaExamples: ['file'],
            }),
            id: Schema.String.annotate({
              description: 'The identifier uniquely referring to this evidence item.',
              jsonSchemaExamples: ['dspe_abc123'],
              readOnly: true,
            }),
            fileId: FileTokenSchema.annotate({ readOnly: true }),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'A description supplied by the customer or payment provider.',
                jsonSchemaExamples: ['Screenshot of the delivery confirmation'],
                readOnly: true,
              }),
            ),
            _links: Schema.Struct({
              download: Schema.Struct({
                href: Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
                  ],
                  readOnly: true,
                }),
                type: Schema.String.annotate({
                  jsonSchemaExamples: ['application/pdf'],
                  readOnly: true,
                }),
                expiresAt: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ jsonSchemaExamples: ['2026-01-15T10:40:00Z'], readOnly: true }),
              }),
            }),
          }),
        ).annotate({
          description:
            'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
        }),
      ),
      resolution: Schema.optionalKey(
        (() => {
          const M0 = EntityDisputeResolutionSchema
          const M1 = Schema.Unknown.annotate({
            description:
              'The latest resolution. Present only when `embed=resolution` is requested and a resolution exists.',
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    }).annotate({
      description:
        'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
      readOnly: true,
    }),
  ),
  _links: LinksSchema,
})

export type EntityDisputeEmbedded = Schema.Schema.Type<typeof EntityDisputeEmbeddedSchema>

export const DisputeSortResponseDueBeforeSchema = Schema.NullOr(Schema.Literal('desc')).annotate({
  description: 'Sort direction for disputes ordered by response deadline.',
  jsonSchemaExamples: ['desc'],
})

export type DisputeSortResponseDueBefore = Schema.Schema.Type<
  typeof DisputeSortResponseDueBeforeSchema
>

export const DisputeSortUpdatedAtSchema = Schema.NullOr(Schema.Literal('asc')).annotate({
  description: 'Sort direction for disputes ordered by their latest update.',
  jsonSchemaExamples: ['asc'],
})

export type DisputeSortUpdatedAt = Schema.Schema.Type<typeof DisputeSortUpdatedAtSchema>

export const DisputeEmbedSchema = Schema.NullOr(
  Schema.Literals(['evidence', 'resolution']),
).annotate({
  description: 'Related resources to include in the dispute response.',
  jsonSchemaExamples: ['evidence'],
})

export type DisputeEmbed = Schema.Schema.Type<typeof DisputeEmbedSchema>

export const DisputeDefenseTokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'],
})

export type DisputeDefenseToken = Schema.Schema.Type<typeof DisputeDefenseTokenSchema>

export const DefenseSubmitterSchema = Schema.Literals([
  'customer',
  'payment-method',
  'me',
]).annotate({
  description: 'Indicates who submitted the dispute defense.',
  jsonSchemaExamples: ['me'],
})

export type DefenseSubmitter = Schema.Schema.Type<typeof DefenseSubmitterSchema>

export const DefenseStatusSchema = Schema.Literals(['pending', 'submitted', 'completed']).annotate({
  description: 'The processing state of the defense submission.',
  jsonSchemaExamples: ['pending'],
})

export type DefenseStatus = Schema.Schema.Type<typeof DefenseStatusSchema>

export const EvidenceTypeSchema = Schema.Literals([
  'shipping-proof',
  'customer-communication',
  'refund-proof',
  'cancellation-policy',
  'terms-of-service',
  'receipt',
  'other',
]).annotate({
  description: 'The type of evidence attached to a dispute defense.',
  jsonSchemaExamples: ['shipping-proof'],
})

export type EvidenceType = Schema.Schema.Type<typeof EvidenceTypeSchema>

export const EvidenceTypeResponseSchema = Schema.Literals([
  'shipping-proof',
  'customer-communication',
  'refund-proof',
  'cancellation-policy',
  'terms-of-service',
  'receipt',
  'other',
]).annotate({
  description: 'The type of evidence attached to a dispute defense.',
  jsonSchemaExamples: ['shipping-proof'],
})

export type EvidenceTypeResponse = Schema.Schema.Type<typeof EvidenceTypeResponseSchema>

export const EntityDisputeDefenseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
    jsonSchemaExamples: ['dispute-defense'],
    readOnly: true,
  }),
  id: DisputeDefenseTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema.annotate({ readOnly: true }),
  status: DefenseStatusSchema.annotate({ readOnly: true }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description: 'Additional information provided with the defense.',
      jsonSchemaExamples: ['Customer received the product and used it for several weeks'],
    }),
  ),
  evidence: Schema.Array(
    Schema.Struct({
      fileId: (() => {
        const M0 = FileTokenSchema
        const M1 = Schema.Unknown.annotate({ description: 'The ID of the uploaded file.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({
          description: 'Description of the evidence.',
          jsonSchemaExamples: ['Shipping confirmation'],
        }),
      ),
      type: EvidenceTypeResponseSchema,
    }),
  )
    .check(Schema.isMaxLength(50))
    .annotate({
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
      jsonSchemaExamples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    documentation: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
    readOnly: true,
  }),
})

export type EntityDisputeDefense = Schema.Schema.Type<typeof EntityDisputeDefenseSchema>

export const CreateDefenseRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description: 'Additional information about the defense.',
      jsonSchemaExamples: ['Customer received the product and used it before disputing.'],
    }),
  ),
  evidence: Schema.Array(
    Schema.Struct({
      fileId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'The ID of an uploaded evidence file.',
        jsonSchemaExamples: ['file_1A2B3C4D5E'],
      }),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({
          description: 'A short description of the evidence.',
          jsonSchemaExamples: ['Shipping confirmation'],
        }),
      ),
      type: EvidenceTypeSchema,
    }),
  )
    .check(Schema.isMaxLength(50))
    .annotate({
      jsonSchemaExamples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
})

export type CreateDefenseRequest = Schema.Schema.Type<typeof CreateDefenseRequestSchema>

export const ConnectRouteTokenSchema = Schema.String.check(Schema.isPattern(/^crt_.+$/)).annotate({
  jsonSchemaExamples: ['crt_dyARQ3JzCgtPDhU2Pbq3J'],
})

export type ConnectRouteToken = Schema.Schema.Type<typeof ConnectRouteTokenSchema>

export const EntityRouteSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      jsonSchemaExamples: ['route'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ConnectRouteTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
      readOnly: true,
    }),
  ),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the route.\nThat amount that will be routed to the specified destination.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The description of the route. This description is shown in the reports.',
      jsonSchemaExamples: ['Payment for Order #12345'],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.Struct({
      type: RouteDestinationTypeResponseSchema,
      organizationId: OrganizationTokenSchema.annotate({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    }).annotate({ description: 'The destination of the route.' }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  _links: Schema.optionalKey(
    Schema.Struct({ self: UrlSchema, documentation: UrlSchema, payment: UrlSchema }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityRoute = Schema.Schema.Type<typeof EntityRouteSchema>

export const RouteGetResponseSchema = (() => {
  const M0 = EntityRouteSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'paymentId',
        'amount',
        'description',
        'destination',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RouteGetResponse = Schema.Schema.Type<typeof RouteGetResponseSchema>

export const RouteCreateRequestSchema = Schema.Struct({
  amount: AmountSchema.annotate({ description: 'The amount to be routed.' }),
  destination: Schema.Struct({
    type: RouteDestinationTypeSchema,
    organizationId: OrganizationTokenSchema.annotate({
      description:
        'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    }),
  }).annotate({ description: 'The destination of the route.' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Description shown in reports.',
      jsonSchemaExamples: ['Payment for Order #12345'],
    }),
  ),
}).annotate({ description: 'Payload to create a new delayed route for a payment.' })

export type RouteCreateRequest = Schema.Schema.Type<typeof RouteCreateRequestSchema>

export const RouteCreateResponseSchema = (() => {
  const M0 = EntityRouteSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['resource', 'id', 'paymentId', 'amount', 'destination', 'createdAt', '_links'].every(
        (key) => key in input,
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RouteCreateResponse = Schema.Schema.Type<typeof RouteCreateResponseSchema>

export const EntityCustomerSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      jsonSchemaExamples: ['customer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The full name of the customer.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['example@email.com'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleResponseSchema).annotate({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
        }),
      ),
      mandates: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
        }),
      ),
      subscriptions: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityCustomer = Schema.Schema.Type<typeof EntityCustomerSchema>

export const EntityCustomerResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      jsonSchemaExamples: ['customer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The full name of the customer.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['example@email.com'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleResponseSchema).annotate({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
        }),
      ),
      mandates: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
        }),
      ),
      subscriptions: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityCustomerResponse = Schema.Schema.Type<typeof EntityCustomerResponseSchema>

export const CustomerResponseSchema = (() => {
  const M0 = EntityCustomerResponseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'name',
        'email',
        'locale',
        'metadata',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomerResponse = Schema.Schema.Type<typeof CustomerResponseSchema>

export const MandateScopesSchema = Schema.Literals([
  'customer-present',
  'customer-not-present',
]).annotate({
  description:
    'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
  jsonSchemaExamples: ['customer-present'],
})

export type MandateScopes = Schema.Schema.Type<typeof MandateScopesSchema>

export const MandateMethodSchema = Schema.Literals([
  'creditcard',
  'directdebit',
  'paypal',
]).annotate({
  description:
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  jsonSchemaExamples: ['directdebit'],
})

export type MandateMethod = Schema.Schema.Type<typeof MandateMethodSchema>

export const MandateDetailsCardLabelSchema = Schema.NullOr(
  Schema.Literals([
    'American Express',
    'Carta Si',
    'Carte Bleue',
    'Cartes Bancaires',
    'Dankort',
    'Diners Club',
    'Discover',
    'JCB',
    'Laser',
    'Maestro',
    'Mastercard',
    'Unionpay',
    'Visa',
  ]),
).annotate({
  description:
    "The card's label. Available for card mandates, if the card label could be detected.",
  jsonSchemaExamples: ['Visa'],
})

export type MandateDetailsCardLabel = Schema.Schema.Type<typeof MandateDetailsCardLabelSchema>

export const MandateStatusSchema = Schema.Literals(['valid', 'pending', 'invalid']).annotate({
  description:
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  jsonSchemaExamples: ['valid'],
})

export type MandateStatus = Schema.Schema.Type<typeof MandateStatusSchema>

export const EntityMandateSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      jsonSchemaExamples: ['mandate'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    MandateTokenSchema.annotate({
      description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  method: Schema.optionalKey(MandateMethodSchema),
  consumerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's name.",
      jsonSchemaExamples: ['John Doe'],
      writeOnly: true,
    }),
  ),
  consumerAccount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      jsonSchemaExamples: ['NL55INGB0000000000'],
      writeOnly: true,
    }),
  ),
  consumerBic: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The BIC of the customer's bank.",
      jsonSchemaExamples: ['BANKBIC'],
      writeOnly: true,
    }),
  ),
  consumerEmail: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's email address. Required for PayPal mandates.",
      jsonSchemaExamples: ['example@email.com'],
      writeOnly: true,
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      consumerName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      consumerAccount: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['NL55INGB0000000000'],
        }),
      ),
      consumerBic: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          jsonSchemaExamples: ['BANKBIC'],
        }),
      ),
      cardHolder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The card holder's name. Available for card mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      cardNumber: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The last four digits of the card number. Available for card mandates.',
          jsonSchemaExamples: [3240],
        }),
      ),
      cardExpiryDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          jsonSchemaExamples: ['2025-01-01'],
        }),
      ),
      cardLabel: Schema.optionalKey(MandateDetailsCardLabelSchema),
      cardFingerprint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          jsonSchemaExamples: ['d3290e932k02f'],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  signatureDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2025-01-01'],
    }),
  ),
  mandateReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      jsonSchemaExamples: ['ID-1023892'],
    }),
  ),
  paypalBillingAgreementId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      jsonSchemaExamples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    }),
  ),
  payPalVaultId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      jsonSchemaExamples: ['8kk8451t'],
      writeOnly: true,
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(MandateScopesSchema)).annotate({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(MandateStatusSchema.annotate({ readOnly: true })),
  customerId: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description:
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      customer: UrlSchema.annotate({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityMandate = Schema.Schema.Type<typeof EntityMandateSchema>

export const MandateMethodResponseSchema = Schema.Literals([
  'creditcard',
  'directdebit',
  'paypal',
]).annotate({
  description:
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  jsonSchemaExamples: ['directdebit'],
})

export type MandateMethodResponse = Schema.Schema.Type<typeof MandateMethodResponseSchema>

export const MandateDetailsCardLabelResponseSchema = Schema.NullOr(
  Schema.Literals([
    'American Express',
    'Carta Si',
    'Carte Bleue',
    'Cartes Bancaires',
    'Dankort',
    'Diners Club',
    'Discover',
    'JCB',
    'Laser',
    'Maestro',
    'Mastercard',
    'Unionpay',
    'Visa',
  ]),
).annotate({
  description:
    "The card's label. Available for card mandates, if the card label could be detected.",
  jsonSchemaExamples: ['Visa'],
})

export type MandateDetailsCardLabelResponse = Schema.Schema.Type<
  typeof MandateDetailsCardLabelResponseSchema
>

export const MandateScopesResponseSchema = Schema.Literals([
  'customer-present',
  'customer-not-present',
]).annotate({
  description:
    'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
  jsonSchemaExamples: ['customer-present'],
})

export type MandateScopesResponse = Schema.Schema.Type<typeof MandateScopesResponseSchema>

export const MandateStatusResponseSchema = Schema.Literals([
  'valid',
  'pending',
  'invalid',
]).annotate({
  description:
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  jsonSchemaExamples: ['valid'],
})

export type MandateStatusResponse = Schema.Schema.Type<typeof MandateStatusResponseSchema>

export const EntityMandateResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      jsonSchemaExamples: ['mandate'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    MandateTokenSchema.annotate({
      description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  method: Schema.optionalKey(MandateMethodResponseSchema),
  consumerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's name.",
      jsonSchemaExamples: ['John Doe'],
      writeOnly: true,
    }),
  ),
  consumerAccount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      jsonSchemaExamples: ['NL55INGB0000000000'],
      writeOnly: true,
    }),
  ),
  consumerBic: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The BIC of the customer's bank.",
      jsonSchemaExamples: ['BANKBIC'],
      writeOnly: true,
    }),
  ),
  consumerEmail: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's email address. Required for PayPal mandates.",
      jsonSchemaExamples: ['example@email.com'],
      writeOnly: true,
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      consumerName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      consumerAccount: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['NL55INGB0000000000'],
        }),
      ),
      consumerBic: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          jsonSchemaExamples: ['BANKBIC'],
        }),
      ),
      cardHolder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The card holder's name. Available for card mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      cardNumber: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The last four digits of the card number. Available for card mandates.',
          jsonSchemaExamples: [3240],
        }),
      ),
      cardExpiryDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          jsonSchemaExamples: ['2025-01-01'],
        }),
      ),
      cardLabel: Schema.optionalKey(MandateDetailsCardLabelResponseSchema),
      cardFingerprint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          jsonSchemaExamples: ['d3290e932k02f'],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  signatureDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2025-01-01'],
    }),
  ),
  mandateReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      jsonSchemaExamples: ['ID-1023892'],
    }),
  ),
  paypalBillingAgreementId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      jsonSchemaExamples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    }),
  ),
  payPalVaultId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      jsonSchemaExamples: ['8kk8451t'],
      writeOnly: true,
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(MandateScopesResponseSchema)).annotate({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(MandateStatusResponseSchema.annotate({ readOnly: true })),
  customerId: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description:
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      customer: UrlSchema.annotate({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type EntityMandateResponse = Schema.Schema.Type<typeof EntityMandateResponseSchema>

export const MandateResponseSchema = (() => {
  const M0 = EntityMandateResponseSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'status',
        'method',
        'details',
        'customerId',
        'mandateReference',
        'signatureDate',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MandateResponse = Schema.Schema.Type<typeof MandateResponseSchema>

export const MandateRequestSchema = (() => {
  const M0 = EntityMandateSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['method', 'consumerName'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MandateRequest = Schema.Schema.Type<typeof MandateRequestSchema>

export const SubscriptionStatusSchema = Schema.Literals([
  'pending',
  'active',
  'canceled',
  'suspended',
  'completed',
]).annotate({
  description:
    "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
  jsonSchemaExamples: ['active'],
})

export type SubscriptionStatus = Schema.Schema.Type<typeof SubscriptionStatusSchema>

export const SubscriptionMethodSchema = Schema.NullOr(
  Schema.Literals(['creditcard', 'directdebit', 'paypal']),
).annotate({
  description:
    "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  jsonSchemaExamples: ['paypal'],
})

export type SubscriptionMethod = Schema.Schema.Type<typeof SubscriptionMethodSchema>

export const SubscriptionStatusResponseSchema = Schema.Literals([
  'pending',
  'active',
  'canceled',
  'suspended',
  'completed',
]).annotate({
  description:
    "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
  jsonSchemaExamples: ['active'],
})

export type SubscriptionStatusResponse = Schema.Schema.Type<typeof SubscriptionStatusResponseSchema>

export const SubscriptionMethodResponseSchema = Schema.NullOr(
  Schema.Literals(['creditcard', 'directdebit', 'paypal']),
).annotate({
  description:
    "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  jsonSchemaExamples: ['paypal'],
})

export type SubscriptionMethodResponse = Schema.Schema.Type<typeof SubscriptionMethodResponseSchema>

export const EntitySubscriptionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
    jsonSchemaExamples: ['subscription'],
    readOnly: true,
  }),
  id: SubscriptionTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema.annotate({ readOnly: true }),
  amount: AmountSchema.annotate({
    description:
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  }),
  times: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      jsonSchemaExamples: [6],
    }),
  ),
  timesRemaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of payments left for the subscription.',
      jsonSchemaExamples: [5],
      readOnly: true,
    }),
  ),
  interval: Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
    description:
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    jsonSchemaExamples: ['2 days'],
  }),
  startDate: Schema.String.annotate({
    description: 'The start date of the subscription in `YYYY-MM-DD` format.',
    jsonSchemaExamples: ['2025-01-01'],
  }),
  nextPaymentDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      jsonSchemaExamples: ['2025-01-01'],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      jsonSchemaExamples: ['Subscription of streaming channel'],
    }),
  ),
  method: Schema.optionalKey(SubscriptionMethodResponseSchema),
  applicationFee: Schema.optionalKey(
    Schema.Struct({
      amount: AmountSchema,
      description: Schema.String.annotate({ jsonSchemaExamples: ['Platform fee'] }),
    }).annotate({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description:
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  customerId: CustomerTokenSchema.annotate({
    description: 'The customer this subscription belongs to.',
    readOnly: true,
  }),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description: 'The mandate used for this subscription, if any.',
    }),
  ),
  createdAt: CreatedAtSchema,
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      jsonSchemaExamples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }).annotate({ writeOnly: true }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.Struct({
    self: UrlSchema,
    customer: UrlSchema.annotate({
      description:
        'The API resource URL of the [customer](get-customer) this subscription was created for.',
    }),
    mandate: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
      }),
    ),
    profile: UrlSchema.annotate({
      description:
        'The API resource URL of the [profile](get-profile) this subscription was created for.',
    }),
    payments: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
      }),
    ),
    documentation: UrlSchema,
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type EntitySubscription = Schema.Schema.Type<typeof EntitySubscriptionSchema>

export const SubscriptionResponseSchema = (() => {
  const M0 = EntitySubscriptionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'customerId',
        'createdAt',
        'status',
        'amount',
        'description',
        'method',
        'times',
        'timesRemaining',
        'interval',
        'startDate',
        'webhookUrl',
        'metadata',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SubscriptionResponse = Schema.Schema.Type<typeof SubscriptionResponseSchema>

export const SubscriptionRequestSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      jsonSchemaExamples: ['subscription'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    SubscriptionTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  status: Schema.optionalKey(SubscriptionStatusSchema.annotate({ readOnly: true })),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
    }),
  ),
  times: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      jsonSchemaExamples: [6],
    }),
  ),
  timesRemaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of payments left for the subscription.',
      jsonSchemaExamples: [5],
      readOnly: true,
    }),
  ),
  interval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      jsonSchemaExamples: ['2 days'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2025-01-01'],
    }),
  ),
  nextPaymentDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      jsonSchemaExamples: ['2025-01-01'],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      jsonSchemaExamples: ['Subscription of streaming channel'],
    }),
  ),
  method: Schema.optionalKey(SubscriptionMethodSchema),
  applicationFee: Schema.optionalKey(
    Schema.Struct({
      amount: AmountSchema,
      description: Schema.String.annotate({ jsonSchemaExamples: ['Platform fee'] }),
    }).annotate({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description:
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  customerId: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description: 'The customer this subscription belongs to.',
      readOnly: true,
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description: 'The mandate used for this subscription, if any.',
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      jsonSchemaExamples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }).annotate({ writeOnly: true }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      customer: UrlSchema.annotate({
        description:
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
      }),
      mandate: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
        }),
      ),
      profile: UrlSchema.annotate({
        description:
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
      }),
      payments: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
        }),
      ),
      documentation: UrlSchema,
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const SalesInvoiceStatusSchema = Schema.Literals(['draft', 'issued', 'paid']).annotate({
  description:
    'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
  jsonSchemaExamples: ['draft'],
})

export type SalesInvoiceStatus = Schema.Schema.Type<typeof SalesInvoiceStatusSchema>

export const SalesInvoiceRequestSchema = (() => {
  const M0 = EntitySalesInvoiceSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['status', 'recipientIdentifier', 'recipient', 'lines'].every((key) => key in input),
    ),
  )
  const M2 = Schema.Struct({
    status: Schema.optionalKey(SalesInvoiceStatusSchema),
    paymentDetails: Schema.optionalKey(
      SalesInvoicePaymentDetailsSchema.annotate({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SalesInvoiceRequest = Schema.Schema.Type<typeof SalesInvoiceRequestSchema>

export const DeleteValuesSalesInvoiceSchema = Schema.Struct({
  testmode: Schema.optionalKey(TestmodeSchema),
})

export type DeleteValuesSalesInvoice = Schema.Schema.Type<typeof DeleteValuesSalesInvoiceSchema>

export const SalesInvoiceStatusUpdateSchema = Schema.Literals([
  'draft',
  'issued',
  'paid',
  'cancelled',
  'payment-reversed',
]).annotate({
  description:
    'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
  jsonSchemaExamples: ['draft'],
})

export type SalesInvoiceStatusUpdate = Schema.Schema.Type<typeof SalesInvoiceStatusUpdateSchema>

export const UpdateValuesSalesInvoiceSchema = Schema.Struct({
  testmode: Schema.optionalKey(TestmodeSchema),
  status: Schema.optionalKey(
    SalesInvoiceStatusUpdateSchema.annotate({
      description:
        'The status for the invoice to end up in.\n\nDependent parameters: `paymentDetails` for `paid`, `emailDetails` for `issued` and `paid`.\n\nTo cancel a `paid` invoice, first set the status to `payment-reversed`, then set it to `cancelled`.',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      jsonSchemaExamples: ['An updated memo!'],
    }),
  ),
  paymentTerm: Schema.optionalKey(SalesInvoicePaymentTermSchema),
  paymentDetails: Schema.optionalKey(
    SalesInvoicePaymentDetailsSchema.annotate({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    }),
  ),
  emailDetails: Schema.optionalKey(
    SalesInvoiceEmailDetailsSchema.annotate({
      description:
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
    }),
  ),
  recipientIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      jsonSchemaExamples: ['customer-xyz-0123'],
    }),
  ),
  recipient: Schema.optionalKey(
    SalesInvoiceRecipientSchema.annotate({
      description:
        'The recipient object should contain all the information relevant to create an invoice for an intended\nrecipient. This data will be stored, updated, and re-used as appropriate, based on the `recipientIdentifier`.',
    }),
  ),
  lines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SalesInvoiceLineItemSchema)).annotate({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    }),
  ),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountSchema.annotate({
      description:
        'The discount to be applied to the entire invoice, possibly on top of the line item discounts.',
    }),
  ),
  isEInvoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
      jsonSchemaExamples: [false],
    }),
  ),
})

export type UpdateValuesSalesInvoice = Schema.Schema.Type<typeof UpdateValuesSalesInvoiceSchema>

export const AccountCurrencySchema = Schema.Literal('EUR').annotate({
  description:
    "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
  jsonSchemaExamples: ['EUR'],
})

export type AccountCurrency = Schema.Schema.Type<typeof AccountCurrencySchema>

export const TransactionTypeSchema = Schema.Literals([
  'card-payment',
  'bank-transfer',
  'psp-transfer',
  'internal-transfer',
  'ideal-payment',
  'fee',
  'correction',
  'direct-debit',
  'direct-debit-refund',
  'rewards-payout',
]).annotate({
  description:
    'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
  jsonSchemaExamples: ['bank-transfer'],
  readOnly: true,
})

export type TransactionType = Schema.Schema.Type<typeof TransactionTypeSchema>

export const CounterpartySchema = Schema.Struct({
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account identifier (e.g. IBAN) of the counterparty.',
      jsonSchemaExamples: ['NL02ABNA0123456789'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the counterparty.',
      jsonSchemaExamples: ['Beneficiary Name'],
    }),
  ),
}).annotate({
  description:
    'The counterparty involved in the transaction, including their name and account identifier.',
})

export type Counterparty = Schema.Schema.Type<typeof CounterpartySchema>

export const AfterBalanceSchema = Schema.Struct({
  total: AmountSchema.annotate({
    description: 'The total balance of the business account after this transaction.',
  }),
}).annotate({
  description: 'The balance of the business account after this transaction was processed.',
})

export type AfterBalance = Schema.Schema.Type<typeof AfterBalanceSchema>

export const EntityTransactionSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
      jsonSchemaExamples: ['business-account-transaction'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    BusinessAccountTransactionTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this transaction. Mollie assigns this identifier at transaction creation\ntime.',
      readOnly: true,
    }),
  ),
  businessAccountId: Schema.optionalKey(
    BusinessAccountTokenSchema.annotate({
      description: 'The identifier of the business account this transaction belongs to.',
      readOnly: true,
    }),
  ),
  creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
  type: Schema.optionalKey(TransactionTypeSchema),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction, e.g. `{"currency":"EUR", "value":"100.00"}`.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A short description of the transaction.',
      jsonSchemaExamples: ['Payment for services'],
    }),
  ),
  counterparty: Schema.optionalKey(
    CounterpartySchema.annotate({ description: 'The counterparty involved in this transaction.' }),
  ),
  afterBalance: Schema.optionalKey(
    AfterBalanceSchema.annotate({
      description: 'The balance of the business account after this transaction was processed.',
    }),
  ),
  processedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date and time when the transaction was processed, in ISO 8601 format.',
      jsonSchemaExamples: ['2025-02-26T08:00:00+00:00'],
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
})

export type EntityTransaction = Schema.Schema.Type<typeof EntityTransactionSchema>

export const TransactionResponseSchema = (() => {
  const M0 = EntityTransactionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'businessAccountId',
        'mode',
        'creditDebitIndicator',
        'type',
        'amount',
        'createdAt',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TransactionResponse = Schema.Schema.Type<typeof TransactionResponseSchema>

export const TransferRequestSchema = (() => {
  const M0 = EntityTransferSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['debtorIban', 'creditor', 'amount', 'transferScheme'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TransferRequest = Schema.Schema.Type<typeof TransferRequestSchema>

export const AccountNumberFormatSchema = Schema.Literal('iban').annotate({
  description: 'The format of the account number.',
  jsonSchemaExamples: ['iban'],
})

export type AccountNumberFormat = Schema.Schema.Type<typeof AccountNumberFormatSchema>

export const CreditorBankAccountSchema = Schema.Struct({
  accountHolderName: Schema.String.annotate({
    description: 'The full name of the creditor account holder to verify against bank records.',
    jsonSchemaExamples: ['Jan Jansen'],
  }),
  format: AccountNumberFormatSchema.annotate({
    description: 'The format of the bank account details provided.',
  }),
  accountNumber: Schema.String.annotate({
    description: 'The bank account details of the creditor.',
    jsonSchemaExamples: ['NL02ABNA0123456789'],
  }),
}).annotate({
  description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
})

export type CreditorBankAccount = Schema.Schema.Type<typeof CreditorBankAccountSchema>

export const VerificationOfPayeeRequestSchema = Schema.Struct({
  creditorBankAccount: CreditorBankAccountSchema.annotate({
    description: 'The bank account details of the creditor (recipient) to verify.',
  }),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
}).annotate({
  description:
    'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
})

export type VerificationOfPayeeRequest = Schema.Schema.Type<typeof VerificationOfPayeeRequestSchema>

export const VerificationResultSchema = Schema.Literals([
  'match',
  'no-match',
  'close-match',
  'not-available',
]).annotate({
  description: 'The result of the Verification of Payee check.',
  jsonSchemaExamples: ['matched'],
  readOnly: true,
})

export type VerificationResult = Schema.Schema.Type<typeof VerificationResultSchema>

export const AccountNumberFormatResponseSchema = Schema.Literal('iban').annotate({
  description: 'The format of the account number.',
  jsonSchemaExamples: ['iban'],
})

export type AccountNumberFormatResponse = Schema.Schema.Type<
  typeof AccountNumberFormatResponseSchema
>

export const CreditorBankAccountResponseSchema = Schema.Struct({
  accountHolderName: Schema.String.annotate({
    description: 'The full name of the creditor account holder to verify against bank records.',
    jsonSchemaExamples: ['Jan Jansen'],
  }),
  format: AccountNumberFormatResponseSchema.annotate({
    description: 'The format of the bank account details provided.',
  }),
  accountNumber: Schema.String.annotate({
    description: 'The bank account details of the creditor.',
    jsonSchemaExamples: ['NL02ABNA0123456789'],
  }),
}).annotate({
  description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
})

export type CreditorBankAccountResponse = Schema.Schema.Type<
  typeof CreditorBankAccountResponseSchema
>

export const VerificationOfPayeeResponseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
    jsonSchemaExamples: ['business-account-payee-verification'],
    readOnly: true,
  }),
  mode: ModeSchema,
  creditorBankAccount: CreditorBankAccountResponseSchema.annotate({
    description: 'The bank account details of the creditor that were verified.',
  }),
  verificationResult: Schema.Struct({
    outcome: VerificationResultSchema,
    accountHolderName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The corrected name if the verification result is `close_match`.',
        jsonSchemaExamples: ['Jan Jansen'],
        readOnly: true,
      }),
    ),
  }),
  createdAt: CreatedAtSchema,
}).annotate({
  description:
    "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
})

export type VerificationOfPayeeResponse = Schema.Schema.Type<
  typeof VerificationOfPayeeResponseSchema
>

export const CreateDraftTransferRequestSchema = (() => {
  const M0 = EntityDraftTransferSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      ['debtorIban', 'creditor', 'amount', 'description'].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CreateDraftTransferRequest = Schema.Schema.Type<typeof CreateDraftTransferRequestSchema>

export const PayoutRequestSchema = (() => {
  const M0 = EntityPayoutSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(Schema.makeFilter((input) => ['balanceId'].every((key) => key in input)))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PayoutRequest = Schema.Schema.Type<typeof PayoutRequestSchema>

export const ListEntityBalanceSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
    jsonSchemaExamples: ['balance'],
    readOnly: true,
  }),
  id: BalanceTokenSchema.annotate({
    description: 'The identifier uniquely referring to this balance.',
    readOnly: true,
  }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.annotate({
    description: "The balance's ISO 4217 currency code.",
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description:
      'The description or name of the balance. Can be used to denote the purpose of the balance.',
    jsonSchemaExamples: ['Balance description'],
    readOnly: true,
  }),
  status: BalanceStatusSchema.annotate({ readOnly: true }),
  transferFrequency: Schema.optionalKey(
    BalanceTransferFrequencySchema.annotate({ readOnly: true }),
  ),
  transferThreshold: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  transferReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The transfer reference set to be included in all the transfers for this balance.',
      jsonSchemaExamples: ['RF12-3456-7890-1234'],
      readOnly: true,
    }),
  ),
  transferDestination: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        type: Schema.optionalKey(BalanceTransferDestinationTypeSchema),
        bankAccount: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
            jsonSchemaExamples: [123456],
          }),
        ),
        beneficiaryName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The full name of the beneficiary the balance amount is to be transferred to.',
            jsonSchemaExamples: ['John Doe'],
          }),
        ),
      }),
    ).annotate({
      description:
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      readOnly: true,
    }),
  ),
  availableAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  pendingAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  _links: Schema.Struct({ self: Schema.optionalKey(UrlSchema) }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityBalance = Schema.Schema.Type<typeof ListEntityBalanceSchema>

export const ListEntityPaymentSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      jsonSchemaExamples: ['payment'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      jsonSchemaExamples: ['Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
    }),
  ),
  amountRefunded: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountRemaining: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountCaptured: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that is already captured for this payment. Only available when this payment supports captures.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  amountChargedBack: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  redirectUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      jsonSchemaExamples: ['https://example.org/redirect'],
    }),
  ),
  cancelUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      jsonSchemaExamples: ['https://example.org/cancel'],
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      jsonSchemaExamples: ['https://example.org/webhooks'],
    }),
  ),
  lines: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        (() => {
          const M0 = PaymentLineItemResponseSchema
          const M1 = Schema.Struct({
            recurring: Schema.optionalKey(
              RecurringLineItemSchema.annotate({
                description:
                  'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ).annotate({
      description:
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    }),
  ),
  billingAddress: Schema.optionalKey(
    (() => {
      const M0 = PaymentAddressSchema
      const M1 = Schema.Struct({
        organizationName: Schema.optionalKey(
          Schema.Unknown.annotate({
            description:
              'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: Schema.optionalKey(
    PaymentAddressSchema.annotate({
      description:
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleResponseSchema).annotate({
      description:
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 2, {
          expected: 'a string of 2 characters',
        }),
      ),
    ).annotate({
      description:
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      jsonSchemaExamples: ['BE'],
      readOnly: true,
    }),
  ),
  method: Schema.optionalKey(Schema.Unknown),
  issuer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      jsonSchemaExamples: ['ideal_INGBNL2A'],
      writeOnly: true,
    }),
  ),
  restrictPaymentMethodsToCountry: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      jsonSchemaExamples: ['NL'],
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  captureMode: Schema.optionalKey(CaptureModeResponseSchema),
  captureDelay: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+ (hours?|days?)$/))).annotate({
      description:
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      jsonSchemaExamples: ['8 hours'],
    }),
  ),
  captureBefore: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  applicationFee: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        amount: AmountSchema.annotate({
          description:
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
        }),
        description: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          jsonSchemaExamples: ['Platform fee'],
        }),
      }),
    ).annotate({
      description:
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    }),
  ),
  routing: Schema.optionalKey(
    Schema.NullOr(Schema.Array(EntityPaymentRouteResponseSchema)).annotate({
      description:
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    }),
  ),
  sequenceType: Schema.optionalKey(
    SequenceTypeResponseSchema.annotate({
      description:
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
    }),
  ),
  subscriptionId: Schema.optionalKey(
    Schema.NullOr(SubscriptionTokenSchema).annotate({
      description:
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      readOnly: true,
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description:
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.NullOr(CustomerTokenSchema).annotate({
      description:
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      readOnly: true,
    }),
  ),
  orderId: Schema.optionalKey(
    Schema.NullOr(OrderTokenSchema).annotate({
      description:
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(PaymentStatusSchema.annotate({ readOnly: true })),
  statusReason: Schema.optionalKey(StatusReasonSchema),
  isCancelable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      jsonSchemaExamples: [true],
      readOnly: true,
    }),
  ),
  details: Schema.optionalKey(PaymentDetailsSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  authorizedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  expiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  failedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  dueDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      jsonSchemaExamples: ['2025-01-01'],
      writeOnly: true,
    }),
  ),
  storeCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      jsonSchemaExamples: [true],
      writeOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      checkout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
        }),
      ),
      mobileAppCheckout: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
        }),
      ),
      changePaymentState: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
        }),
      ),
      dashboard: UrlSchema.annotate({
        description: 'Direct link to the payment in the Mollie Dashboard.',
      }),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
        }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
        }),
      ),
      captures: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
        }),
      ),
      settlement: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
        }),
      ),
      customer: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [customer](get-customer).',
        }),
      ),
      mandate: Schema.optionalKey(
        UrlSchema.annotate({ description: 'The API resource URL of the [mandate](get-mandate).' }),
      ),
      subscription: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the [subscription](get-subscription).',
        }),
      ),
      order: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
        }),
      ),
      terminal: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
        }),
      ),
      status: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
        }),
      ),
      payOnline: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityPayment = Schema.Schema.Type<typeof ListEntityPaymentSchema>

export const ListPaymentResponseSchema = (() => {
  const M0 = ListEntityPaymentSchema
  const M1 = Schema.Struct({
    method: Schema.optionalKey(
      MethodResponseSchema.annotate({
        description:
          'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListPaymentResponse = Schema.Schema.Type<typeof ListPaymentResponseSchema>

export const ListSettlementPaymentResponseSchema = (() => {
  const M0 = ListPaymentResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementPaymentStatusSchema),
    settlementAmount: Schema.optionalKey(
      (() => {
        const M0 = AmountSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ readOnly: true }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSettlementPaymentResponse = Schema.Schema.Type<
  typeof ListSettlementPaymentResponseSchema
>

export const ListEntityCaptureSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      jsonSchemaExamples: ['capture'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CaptureTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The description of the capture.',
      jsonSchemaExamples: ['Capture for cart #12345'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
    }),
  ),
  status: Schema.optionalKey(CaptureStatusResponseSchema.annotate({ readOnly: true })),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  shipmentId: Schema.optionalKey(
    Schema.NullOr(ShipmentTokenSchema).annotate({
      description:
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this capture belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
        }),
      ),
      shipment: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityCapture = Schema.Schema.Type<typeof ListEntityCaptureSchema>

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export type ListCaptureResponse = Schema.Schema.Type<typeof ListCaptureResponseSchema>

export const ListSettlementCaptureResponseSchema = (() => {
  const M0 = ListCaptureResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementCaptureStatusSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount settled to your account for this capture, converted to the currency your account is settled in.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSettlementCaptureResponse = Schema.Schema.Type<
  typeof ListSettlementCaptureResponseSchema
>

export const ListEntityRefundSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      jsonSchemaExamples: ['refund'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    RefundTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      jsonSchemaExamples: ['Refunding a Chess Board'],
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(RefundStatusResponseSchema.annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  externalReference: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(RefundExternalReferenceTypeResponseSchema),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique reference from the payment provider',
          jsonSchemaExamples: [123456789012345],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  reverseRouting: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      jsonSchemaExamples: [false],
      writeOnly: true,
    }),
  ),
  routingReversals: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(
            AmountSchema.annotate({ description: 'The amount that will be pulled back.' }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                RefundRoutingReversalsSourceTypeResponseSchema.annotate({ writeOnly: true }),
              ),
              organizationId: Schema.optionalKey(
                OrganizationTokenSchema.annotate({
                  description:
                    'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                }),
              ),
            }).annotate({ description: 'Where the funds will be pulled back from.' }),
          ),
        }),
      ),
    ).annotate({
      description:
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      payment: UrlSchema.annotate({
        description:
          'The API resource URL of the [payment](get-payment) that this refund belongs to.',
      }),
      settlement: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityRefund = Schema.Schema.Type<typeof ListEntityRefundSchema>

export const ListRefundResponseSchema = ListEntityRefundSchema

export type ListRefundResponse = Schema.Schema.Type<typeof ListRefundResponseSchema>

export const ListSettlementRefundResponseSchema = (() => {
  const M0 = ListRefundResponseSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    status: Schema.optionalKey(SettlementRefundStatusSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSettlementRefundResponse = Schema.Schema.Type<
  typeof ListSettlementRefundResponseSchema
>

export const ListEntityChargebackSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
    jsonSchemaExamples: ['chargeback'],
    readOnly: true,
  }),
  id: ChargebackTokenSchema.annotate({
    description: 'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
    readOnly: true,
  }),
  amount: AmountSchema.annotate({ description: 'The amount charged back by the customer.' }),
  reason: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        code: Schema.String.annotate({
          description: 'Technical code provided by the bank.',
          jsonSchemaExamples: ['AC01'],
        }),
        description: Schema.String.annotate({
          description: 'A more detailed human-friendly description.',
          jsonSchemaExamples: ['Account identifier incorrect (i.e. invalid IBAN)'],
        }),
      }),
    ).annotate({
      description:
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      readOnly: true,
    }),
  ),
  paymentId: PaymentTokenSchema.annotate({
    description:
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    readOnly: true,
  }),
  settlementId: Schema.optionalKey(
    Schema.NullOr(SettlementTokenSchema).annotate({
      description:
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      readOnly: true,
    }),
  ),
  createdAt: CreatedAtSchema,
  reversedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      jsonSchemaExamples: ['2024-03-21T09:13:37+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    payment: UrlSchema.annotate({
      description:
        'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
    }),
    settlement: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
      }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityChargeback = Schema.Schema.Type<typeof ListEntityChargebackSchema>

export const ListSettlementChargebackResponseSchema = (() => {
  const M0 = ListEntityChargebackSchema
  const M1 = Schema.Struct({
    mode: Schema.optionalKey(SettlementModeSchema),
    settlementAmount: Schema.optionalKey(
      AmountNullableSchema.annotate({
        description:
          'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSettlementChargebackResponse = Schema.Schema.Type<
  typeof ListSettlementChargebackResponseSchema
>

export const ListEntityInvoiceSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
    jsonSchemaExamples: ['invoice'],
    readOnly: true,
  }),
  id: InvoiceTokenSchema.annotate({ readOnly: true }),
  reference: Schema.String.annotate({
    description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
    jsonSchemaExamples: ['2024.10000'],
    readOnly: true,
  }),
  vatNumber: Schema.NullOr(Schema.String).annotate({
    description: 'The VAT number to which the invoice was issued to, if applicable.',
    jsonSchemaExamples: ['NL123456789B01'],
    readOnly: true,
  }),
  status: InvoiceStatusSchema.annotate({ readOnly: true }),
  netAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Total amount of the invoice, excluding VAT.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  vatAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  grossAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Total amount of the invoice, including VAT.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  lines: Schema.Array(
    Schema.Struct({
      period: Schema.String.annotate({
        description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
        jsonSchemaExamples: ['2024-01'],
      }),
      description: Schema.String.annotate({
        description: 'Description of the product.',
        jsonSchemaExamples: ['Product #1'],
      }),
      count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of products invoiced. For example, the number of payments.',
        jsonSchemaExamples: [3],
      }),
      vatPercentage: Schema.Number.check(Schema.isInt()).annotate({
        description: 'VAT percentage rate that applies to this product.',
        jsonSchemaExamples: [21],
      }),
      amount: AmountSchema.annotate({ description: 'Line item amount excluding VAT.' }),
    }),
  ).annotate({
    description: 'The collection of products which make up the invoice.',
    readOnly: true,
  }),
  issuedAt: Schema.String.annotate({
    description: 'The invoice date in `YYYY-MM-DD` format.',
    jsonSchemaExamples: ['2024-01-15'],
    readOnly: true,
  }),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2024-01-20'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2024-01-30'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: Schema.optionalKey(
      UrlSchema.annotate({ description: 'URL to the current invoice resource.' }),
    ),
    pdf: Schema.optionalKey(
      UrlSchema.annotate({ description: 'URL to a downloadable PDF of the invoice.' }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityInvoice = Schema.Schema.Type<typeof ListEntityInvoiceSchema>

export const ListEntityPermissionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
    jsonSchemaExamples: ['permission'],
    readOnly: true,
  }),
  id: PermissionTokenSchema.annotate({
    description: 'The identifier uniquely referring to this permission. Example: `payments.read`.',
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description: 'A short description of what kind of access the permission enables.',
    jsonSchemaExamples: ['View your payments'],
    readOnly: true,
  }),
  granted: Schema.Boolean.annotate({
    description: 'Whether this permission is granted to the app by the organization.',
    jsonSchemaExamples: [true],
    readOnly: true,
  }),
  _links: Schema.Struct({ self: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityPermission = Schema.Schema.Type<typeof ListEntityPermissionSchema>

export const ListEntityProfileSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      jsonSchemaExamples: ['profile'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema.annotate({ jsonSchemaExamples: ['live'] })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      jsonSchemaExamples: ['My website name'],
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      jsonSchemaExamples: ['test@mollie.com'],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The phone number associated with the profile's trade name or brand.",
      jsonSchemaExamples: ['+31208202070'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: "The products or services offered by the profile's website or application.",
      jsonSchemaExamples: ['My website description'],
    }),
  ),
  countriesOfActivity: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      jsonSchemaExamples: [['NL', 'GB']],
    }),
  ),
  businessCategory: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      jsonSchemaExamples: ['OTHER_MERCHANDISE'],
    }),
  ),
  status: Schema.optionalKey(ProfileStatusResponseSchema.annotate({ readOnly: true })),
  review: Schema.optionalKey(
    Schema.Struct({ status: Schema.optionalKey(ProfileReviewStatusResponseSchema) }).annotate({
      description:
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      jsonSchemaExamples: [{ status: 'pending' }],
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(
    CreatedAtSchema.annotate({ jsonSchemaExamples: ['2022-01-19T12:30:22+00:00'] }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      dashboard: Schema.optionalKey(
        UrlSchema.annotate({ description: 'Link to the profile in the Mollie dashboard.' }),
      ),
      chargebacks: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the chargebacks that belong to this profile.',
        }),
      ),
      methods: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the methods that are enabled for this profile.',
        }),
      ),
      payments: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the payments that belong to this profile.',
        }),
      ),
      refunds: Schema.optionalKey(
        UrlSchema.annotate({
          description: 'The API resource URL of the refunds that belong to this profile.',
        }),
      ),
      checkoutPreviewUrl: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The hosted checkout preview URL. You need to be logged in to access this page.',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      jsonSchemaExamples: [
        {
          self: { href: '...', type: 'application/hal+json' },
          dashboard: {
            href: 'https://www.mollie.com/dashboard/org_7049691/settings/profiles/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          chargebacks: {
            href: 'https://api.mollie.com/v2/chargebacks?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          methods: {
            href: 'https://api.mollie.com/v2/methods?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          payments: {
            href: 'https://api.mollie.com/v2/payments?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          refunds: {
            href: 'https://api.mollie.com/v2/refunds?profileId=pfl_2q3RyuMGry',
            type: 'application/hal+json',
          },
          checkoutPreviewUrl: {
            href: 'https://www.mollie.com/checkout/preview/pfl_2q3RyuMGry',
            type: 'text/html',
          },
          documentation: { href: '...', type: 'text/html' },
        },
      ],
      readOnly: true,
    }),
  ),
})

export type ListEntityProfile = Schema.Schema.Type<typeof ListEntityProfileSchema>

export const ListProfileResponseSchema = (() => {
  const M0 = ListEntityProfileSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ businessCategory: Schema.NullOr(BusinessCategorySchema) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'name',
        'website',
        'email',
        'phone',
        'status',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListProfileResponse = Schema.Schema.Type<typeof ListProfileResponseSchema>

export const ListEntityClientSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
    jsonSchemaExamples: ['client'],
    readOnly: true,
  }),
  id: OrganizationTokenSchema.annotate({
    description: 'The identifier uniquely referring to this client. Example: `org_12345678`.',
    readOnly: true,
  }),
  commission: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The commission count.',
            jsonSchemaExamples: [10],
          }),
        ),
      }),
    ).annotate({ description: 'The commission object.' }),
  ),
  organizationCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: UrlSchema,
    organization: Schema.optionalKey(
      UrlSchema.annotate({ description: "The API resource URL of the client's organization." }),
    ),
    onboarding: Schema.optionalKey(
      UrlSchema.annotate({
        description: "The API resource URL of the client's onboarding status.",
      }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityClient = Schema.Schema.Type<typeof ListEntityClientSchema>

export const ListEntityWebhookSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
    jsonSchemaExamples: ['webhook'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description: 'The identifier uniquely referring to this subscription.',
    jsonSchemaExamples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
    readOnly: true,
  }),
  url: Schema.String.annotate({
    description: "The subscription's events destination.",
    jsonSchemaExamples: ['https://example.com/webhook-endpoint'],
  }),
  profileId: Schema.NullOr(Schema.String).annotate({
    description: 'The identifier uniquely referring to the profile that created the subscription.',
    jsonSchemaExamples: ['pfl_YyoaNFjtHc'],
    readOnly: true,
  }),
  createdAt: Schema.String.annotate({
    description: "The subscription's date time of creation.",
    jsonSchemaExamples: ['2023-03-15T10:00:00+00:00'],
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description: "The subscription's name.",
    jsonSchemaExamples: ['Profile Updates Webhook'],
  }),
  eventTypes: Schema.Array(WebhookEventTypesResponseSchema).annotate({
    description: 'The events types that are subscribed.',
    jsonSchemaExamples: [['profile.create', 'profile.blocked']],
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: Schema.Struct({ self: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityWebhook = Schema.Schema.Type<typeof ListEntityWebhookSchema>

export const ListEntityUnmatchedCreditTransferSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
    jsonSchemaExamples: ['unmatched-credit-transfer'],
    readOnly: true,
  }),
  id: UnmatchedCreditTransferTokenSchema.annotate({
    description: 'The identifier uniquely referring to this unmatched credit transfer.',
    readOnly: true,
  }),
  profileId: ProfileTokenSchema.annotate({ readOnly: true }),
  amount: AmountSchema,
  source: Schema.Struct({
    format: Schema.String.annotate({
      description: 'The format of the source account. Currently always `iban`.',
      jsonSchemaExamples: ['iban'],
    }),
    accountHolderName: Schema.String.annotate({
      description: 'The name of the account holder who sent the unmatched credit transfer.',
      jsonSchemaExamples: ['Jan Jansen'],
    }),
    iban: Schema.String.annotate({
      description: "The IBAN of the sender's bank account.",
      jsonSchemaExamples: ['NL91ABNA0417164300'],
    }),
    bic: Schema.String.annotate({
      description: "The BIC of the sender's bank.",
      jsonSchemaExamples: ['ABNANL2A'],
    }),
  }).annotate({ description: 'Details about the sender of the credit transfer.', readOnly: true }),
  remittanceInformation: Schema.Struct({
    unstructured: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unstructured remittance information, such as a free-text payment description.',
        jsonSchemaExamples: [''],
      }),
    ),
    references: Schema.optionalKey(
      Schema.Struct({
        creditorReference: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The creditor reference.',
            jsonSchemaExamples: ['RF33678094651239'],
          }),
        ),
        endToEndId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The end-to-end identifier.',
            jsonSchemaExamples: ['NOTPROVIDED'],
          }),
        ),
      }).annotate({
        description: 'Structured references provided with the unmatched credit transfer.',
      }),
    ),
  }).annotate({
    description: 'Remittance information provided with the unmatched credit transfer.',
    readOnly: true,
  }),
  status: UnmatchedCreditTransferStatusSchema.annotate({
    description: 'The status of the unmatched credit transfer.',
  }),
  createdAt: CreatedAtSchema,
  expiresAt: Schema.String.annotate({
    description:
      'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2024-03-22T09:13:37+00:00'],
    readOnly: true,
  }),
  paymentIds: Schema.optionalKey(
    Schema.Array(PaymentTokenSchema).annotate({
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({
    self: Schema.optionalKey(
      Schema.Struct({
        href: Schema.optionalKey(
          Schema.String.annotate({
            jsonSchemaExamples: [
              'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
            ],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['application/hal+json'] }),
        ),
      }).annotate({ description: 'The URL to this unmatched credit transfer.' }),
    ),
  }).annotate({ description: 'Links to related resources.', readOnly: true }),
})

export type ListEntityUnmatchedCreditTransfer = Schema.Schema.Type<
  typeof ListEntityUnmatchedCreditTransferSchema
>

export const ListEntityMethodSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
    jsonSchemaExamples: ['method'],
    readOnly: true,
  }),
  id: MethodIdSchema.annotate({
    description:
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    jsonSchemaExamples: ['ideal'],
    readOnly: true,
  }),
  description: Schema.String.annotate({
    description:
      'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
    jsonSchemaExamples: ['iDeal'],
    readOnly: true,
  }),
  minimumAmount: (() => {
    const M0 = AmountSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The minimum payment amount required to use this payment method.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({ readOnly: true }),
  maximumAmount: AmountNullableSchema.annotate({
    description:
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    readOnly: true,
  }),
  image: Schema.Struct({
    size1x: Schema.String.annotate({
      description: 'The URL pointing to an icon of 32 by 24 pixels.',
      jsonSchemaExamples: ['https://...'],
    }),
    size2x: Schema.String.annotate({
      description: 'The URL pointing to an icon of 64 by 48 pixels.',
      jsonSchemaExamples: ['https://...'],
    }),
    svg: Schema.String.annotate({
      description:
        'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
      jsonSchemaExamples: ['https://...'],
    }),
  }).annotate({ description: 'URLs of images representing the payment method.', readOnly: true }),
  status: MethodStatusSchema,
  issuers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        resource: Schema.String.annotate({ jsonSchemaExamples: ['issuer'] }),
        id: Schema.String.annotate({ jsonSchemaExamples: ['ideal_ABNANL2A'] }),
        name: Schema.String.annotate({
          description: 'The full name of the issuer.',
          jsonSchemaExamples: ['ING Bank'],
        }),
        image: Schema.Struct({
          size1x: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL pointing to an icon of 32 by 24 pixels.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
          size2x: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL pointing to an icon of 64 by 48 pixels.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
          svg: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
              jsonSchemaExamples: ['https://...'],
            }),
          ),
        }).annotate({
          description:
            'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
        }),
      }).annotate({ readOnly: true }),
    ).annotate({
      description:
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    }),
  ),
  _links: Schema.Struct({ self: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityMethod = Schema.Schema.Type<typeof ListEntityMethodSchema>

export const ListEntityMethodAllSchema = (() => {
  const M0 = ListEntityMethodSchema
  const M1 = Schema.Struct({
    pricing: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          description: Schema.String.annotate({
            description:
              'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
            jsonSchemaExamples: ['The Netherlands'],
          }),
          fixed: AmountSchema.annotate({ description: 'The fixed price charged per payment.' }),
          variable: Schema.String.annotate({
            description: 'The variable price charged per payment, as a percentage string.',
            jsonSchemaExamples: [0],
          }),
          feeRegion: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              jsonSchemaExamples: ['other'],
            }),
          ),
        }),
      ).annotate({
        description:
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListEntityMethodAll = Schema.Schema.Type<typeof ListEntityMethodAllSchema>

export const ListEntityTerminalSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
    jsonSchemaExamples: ['terminal'],
    readOnly: true,
  }),
  id: TerminalTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    jsonSchemaExamples: ['Main Terminal'],
  }),
  status: TerminalStatusSchema.annotate({ readOnly: true }),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: Schema.NullOr(Schema.String).annotate({
    description:
      'The serial number of the terminal. The serial number is provided at terminal creation time.',
    jsonSchemaExamples: ['1234567890'],
  }),
  currency: Schema.String.annotate({
    description:
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
    jsonSchemaExamples: ['EUR'],
  }),
  profileId: ProfileTokenSchema.annotate({
    description:
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  }),
  createdAt: CreatedAtSchema,
  updatedAt: Schema.String.annotate({
    description:
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    jsonSchemaExamples: ['2025-03-20T09:13:37+00:00'],
  }),
  _links: Schema.Struct({ self: UrlSchema }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityTerminal = Schema.Schema.Type<typeof ListEntityTerminalSchema>

export const ListEntityDisputeSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
    jsonSchemaExamples: ['dispute'],
    readOnly: true,
  }),
  id: DisputeTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp of the latest accepted update to the dispute.',
    jsonSchemaExamples: ['2026-01-15T10:30:00Z'],
    readOnly: true,
  }),
  responseDueBefore: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    jsonSchemaExamples: ['2024-02-12T12:13:35.0Z'],
    readOnly: true,
  }),
  reason: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reason code received from the payment method provider.',
        jsonSchemaExamples: ['4855'],
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A human-readable description of the dispute reason.',
        jsonSchemaExamples: ['Goods or services not provided or not as described'],
        readOnly: true,
      }),
    ),
  }).annotate({ description: 'Details about the dispute reason.', readOnly: true }),
  status: DisputeStatusSchema.annotate({ readOnly: true }),
  amount: AmountSchema,
  paymentId: PaymentTokenSchema.annotate({ readOnly: true }),
  _links: Schema.Struct({
    self: Schema.optionalKey(UrlSchema),
    payment: Schema.optionalKey(UrlSchema),
    defenses: Schema.optionalKey(UrlSchema),
  }).annotate({
    description:
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  }),
})

export type ListEntityDispute = Schema.Schema.Type<typeof ListEntityDisputeSchema>

export const ListEntityDisputeDefenseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
    jsonSchemaExamples: ['dispute-defense'],
    readOnly: true,
  }),
  id: DisputeDefenseTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema.annotate({ readOnly: true }),
  status: DefenseStatusSchema.annotate({ readOnly: true }),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description: 'Additional information provided with the defense.',
      jsonSchemaExamples: ['Customer received the product and used it for several weeks'],
    }),
  ),
  evidence: Schema.Array(
    Schema.Struct({
      fileId: (() => {
        const M0 = FileTokenSchema
        const M1 = Schema.Unknown.annotate({ description: 'The ID of the uploaded file.' })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        ).annotate({
          description: 'Description of the evidence.',
          jsonSchemaExamples: ['Shipping confirmation'],
        }),
      ),
      type: EvidenceTypeResponseSchema,
    }),
  )
    .check(Schema.isMaxLength(50))
    .annotate({
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
      jsonSchemaExamples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
  _links: Schema.Struct({ self: Schema.optionalKey(UrlSchema) }).annotate({
    description:
      'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
    readOnly: true,
  }),
})

export type ListEntityDisputeDefense = Schema.Schema.Type<typeof ListEntityDisputeDefenseSchema>

export const ListEntityFileSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
    jsonSchemaExamples: ['file'],
    readOnly: true,
  }),
  id: FileTokenSchema.annotate({ readOnly: true }),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: Schema.String.annotate({
    description:
      "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    jsonSchemaExamples: ['2024-02-12T12:13:35.0Z'],
    readOnly: true,
  }),
  filename: Schema.String.annotate({
    description: 'The original filename.',
    jsonSchemaExamples: ['shipping-receipt.pdf'],
    readOnly: true,
  }),
  sizeInBytes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'File size in bytes.',
    jsonSchemaExamples: [8429],
    readOnly: true,
  }),
  purpose: FilePurposeResponseSchema.annotate({ readOnly: true }),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      jsonSchemaExamples: ['pfl_5B8cwPMGnU'],
      readOnly: true,
    }),
  ),
  status: FileStatusSchema.annotate({ readOnly: true }),
  statusReason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      jsonSchemaExamples: ['The file has been accepted as valid evidence.'],
      readOnly: true,
    }),
  ),
  _links: Schema.Struct({ self: Schema.optionalKey(UrlSchema) }).annotate({
    description:
      'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  }),
})

export type ListEntityFile = Schema.Schema.Type<typeof ListEntityFileSchema>

export const ListEntityRouteSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      jsonSchemaExamples: ['route'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    ConnectRouteTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
      readOnly: true,
    }),
  ),
  paymentId: Schema.optionalKey(
    PaymentTokenSchema.annotate({
      description:
        'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      readOnly: true,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of the route.\nThat amount that will be routed to the specified destination.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'The description of the route. This description is shown in the reports.',
      jsonSchemaExamples: ['Payment for Order #12345'],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.Struct({
      type: RouteDestinationTypeResponseSchema,
      organizationId: OrganizationTokenSchema.annotate({
        description:
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
      }),
    }).annotate({ description: 'The destination of the route.' }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  _links: Schema.optionalKey(
    Schema.Struct({ self: UrlSchema, payment: UrlSchema }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityRoute = Schema.Schema.Type<typeof ListEntityRouteSchema>

export const ListRouteGetResponseSchema = (() => {
  const M0 = ListEntityRouteSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'paymentId',
        'amount',
        'description',
        'destination',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListRouteGetResponse = Schema.Schema.Type<typeof ListRouteGetResponseSchema>

export const ListEntityCustomerSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      jsonSchemaExamples: ['customer'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description: 'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The full name of the customer.',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      jsonSchemaExamples: ['example@email.com'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(LocaleResponseSchema).annotate({
      description:
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      dashboard: UrlSchema,
      payments: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
        }),
      ),
      mandates: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
        }),
      ),
      subscriptions: Schema.optionalKey(
        UrlNullableSchema.annotate({
          description:
            'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
        }),
      ),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityCustomer = Schema.Schema.Type<typeof ListEntityCustomerSchema>

export const ListCustomerResponseSchema = (() => {
  const M0 = ListEntityCustomerSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'name',
        'email',
        'locale',
        'metadata',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListCustomerResponse = Schema.Schema.Type<typeof ListCustomerResponseSchema>

export const ListEntityMandateSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      jsonSchemaExamples: ['mandate'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    MandateTokenSchema.annotate({
      description: 'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  method: Schema.optionalKey(MandateMethodResponseSchema),
  consumerName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer's name.",
      jsonSchemaExamples: ['John Doe'],
      writeOnly: true,
    }),
  ),
  consumerAccount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
      jsonSchemaExamples: ['NL55INGB0000000000'],
      writeOnly: true,
    }),
  ),
  consumerBic: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The BIC of the customer's bank.",
      jsonSchemaExamples: ['BANKBIC'],
      writeOnly: true,
    }),
  ),
  consumerEmail: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The customer's email address. Required for PayPal mandates.",
      jsonSchemaExamples: ['example@email.com'],
      writeOnly: true,
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({
      consumerName: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      consumerAccount: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
          jsonSchemaExamples: ['NL55INGB0000000000'],
        }),
      ),
      consumerBic: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
          jsonSchemaExamples: ['BANKBIC'],
        }),
      ),
      cardHolder: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The card holder's name. Available for card mandates.",
          jsonSchemaExamples: ['John Doe'],
        }),
      ),
      cardNumber: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The last four digits of the card number. Available for card mandates.',
          jsonSchemaExamples: [3240],
        }),
      ),
      cardExpiryDate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
          jsonSchemaExamples: ['2025-01-01'],
        }),
      ),
      cardLabel: Schema.optionalKey(MandateDetailsCardLabelResponseSchema),
      cardFingerprint: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
          jsonSchemaExamples: ['d3290e932k02f'],
        }),
      ),
    }).annotate({ readOnly: true }),
  ),
  signatureDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      jsonSchemaExamples: ['2025-01-01'],
    }),
  ),
  mandateReference: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      jsonSchemaExamples: ['ID-1023892'],
    }),
  ),
  paypalBillingAgreementId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      jsonSchemaExamples: ['B-12A34567B8901234CD'],
      writeOnly: true,
    }),
  ),
  payPalVaultId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      jsonSchemaExamples: ['8kk8451t'],
      writeOnly: true,
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.NullOr(Schema.Array(MandateScopesResponseSchema)).annotate({
      description:
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(MandateStatusResponseSchema.annotate({ readOnly: true })),
  customerId: Schema.optionalKey(
    CustomerTokenSchema.annotate({
      description:
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      readOnly: true,
    }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema,
      customer: UrlSchema.annotate({
        description:
          'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
      }),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityMandate = Schema.Schema.Type<typeof ListEntityMandateSchema>

export const ListMandateResponseSchema = (() => {
  const M0 = ListEntityMandateSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'status',
        'method',
        'details',
        'customerId',
        'mandateReference',
        'signatureDate',
        'createdAt',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListMandateResponse = Schema.Schema.Type<typeof ListMandateResponseSchema>

export const ListEntitySubscriptionSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
    jsonSchemaExamples: ['subscription'],
    readOnly: true,
  }),
  id: SubscriptionTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    readOnly: true,
  }),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema.annotate({ readOnly: true }),
  amount: AmountSchema.annotate({
    description:
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  }),
  times: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      jsonSchemaExamples: [6],
    }),
  ),
  timesRemaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of payments left for the subscription.',
      jsonSchemaExamples: [5],
      readOnly: true,
    }),
  ),
  interval: Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
    description:
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    jsonSchemaExamples: ['2 days'],
  }),
  startDate: Schema.String.annotate({
    description: 'The start date of the subscription in `YYYY-MM-DD` format.',
    jsonSchemaExamples: ['2025-01-01'],
  }),
  nextPaymentDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      jsonSchemaExamples: ['2025-01-01'],
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      jsonSchemaExamples: ['Subscription of streaming channel'],
    }),
  ),
  method: Schema.optionalKey(SubscriptionMethodResponseSchema),
  applicationFee: Schema.optionalKey(
    Schema.Struct({
      amount: AmountSchema,
      description: Schema.String.annotate({ jsonSchemaExamples: ['Platform fee'] }),
    }).annotate({
      description:
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
    }),
  ),
  metadata: Schema.optionalKey(
    MetadataSchema.annotate({
      description:
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
    }),
  ),
  webhookUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  customerId: CustomerTokenSchema.annotate({
    description: 'The customer this subscription belongs to.',
    readOnly: true,
  }),
  mandateId: Schema.optionalKey(
    Schema.NullOr(MandateTokenSchema).annotate({
      description: 'The mandate used for this subscription, if any.',
    }),
  ),
  createdAt: CreatedAtSchema,
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      jsonSchemaExamples: ['2025-01-01T13:10:19+00:00'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    ProfileTokenSchema.annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
    }).annotate({ writeOnly: true }),
  ),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.Struct({
    self: UrlSchema,
    customer: UrlSchema.annotate({
      description:
        'The API resource URL of the [customer](get-customer) this subscription was created for.',
    }),
    mandate: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
      }),
    ),
    profile: UrlSchema.annotate({
      description:
        'The API resource URL of the [profile](get-profile) this subscription was created for.',
    }),
    payments: Schema.optionalKey(
      UrlNullableSchema.annotate({
        description:
          'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
      }),
    ),
  }).annotate({
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  }),
})

export type ListEntitySubscription = Schema.Schema.Type<typeof ListEntitySubscriptionSchema>

export const ListSubscriptionResponseSchema = (() => {
  const M0 = ListEntitySubscriptionSchema
  const M1 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) =>
      [
        'resource',
        'id',
        'mode',
        'customerId',
        'createdAt',
        'status',
        'amount',
        'description',
        'method',
        'times',
        'timesRemaining',
        'interval',
        'startDate',
        'webhookUrl',
        'metadata',
        '_links',
      ].every((key) => key in input),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSubscriptionResponse = Schema.Schema.Type<typeof ListSubscriptionResponseSchema>

export const ListEntitySalesInvoiceSchema = Schema.Struct({
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      jsonSchemaExamples: ['sales-invoice'],
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    SalesInvoiceTokenSchema.annotate({
      description:
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      readOnly: true,
    }),
  ),
  mode: Schema.optionalKey(ModeSchema),
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  invoiceNumber: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'When issued, an invoice number will be set for the sales invoice.',
      jsonSchemaExamples: ['INV-0000001'],
      readOnly: true,
    }),
  ),
  profileId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      jsonSchemaExamples: ['pfl_QkEhN94Ba'],
    }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['draft'] })),
  eInvoiceStatus: Schema.optionalKey(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: Schema.optionalKey(SalesInvoiceVatSchemeResponseSchema),
  vatMode: Schema.optionalKey(SalesInvoiceVatModeResponseSchema),
  memo: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      jsonSchemaExamples: ['This is a memo!'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    }),
  ),
  paymentTerm: Schema.optionalKey(SalesInvoicePaymentTermResponseSchema),
  paymentDetails: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    }),
  ),
  emailDetails: Schema.optionalKey(
    SalesInvoiceEmailDetailsSchema.annotate({
      description:
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['cst_8wmqcHMN4U'],
    }),
  ),
  mandateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      jsonSchemaExamples: ['mdt_pWUnw6pkBN'],
    }),
  ),
  recipientIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      jsonSchemaExamples: ['customer-xyz-0123'],
    }),
  ),
  recipient: Schema.optionalKey(SalesInvoiceRecipientResponseSchema),
  lines: Schema.optionalKey(
    Schema.NullOr(Schema.Array(SalesInvoiceLineItemResponseSchema)).annotate({
      description:
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    }),
  ),
  discount: Schema.optionalKey(
    SalesInvoiceDiscountResponseSchema.annotate({
      description:
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
    }),
  ),
  isEInvoice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      jsonSchemaExamples: [false],
    }),
  ),
  amountDue: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The amount that is left to be paid.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  subtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT before discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total amount with VAT.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  totalVatAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({ description: 'The total VAT amount.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  discountedSubtotalAmount: Schema.optionalKey(
    (() => {
      const M0 = AmountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total amount without VAT after discounts.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ readOnly: true }),
  ),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  issuedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-03T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  paidAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-10-04T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  dueAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      jsonSchemaExamples: ['2024-11-01T10:47:38+00:00'],
      readOnly: true,
    }),
  ),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(UrlSchema),
      invoicePayment: Schema.optionalKey(
        UrlSchema.annotate({
          description:
            'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
        }),
      ),
      pdfLink: Schema.optionalKey(
        Schema.NullOr(UrlSchema).annotate({
          description: 'The URL the invoice is available at, if generated.',
        }),
      ),
      next: Schema.optionalKey(Schema.NullOr(UrlSchema)),
      previous: Schema.optionalKey(Schema.NullOr(UrlSchema)),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export type ListEntitySalesInvoice = Schema.Schema.Type<typeof ListEntitySalesInvoiceSchema>

export const ListSalesInvoiceResponseSchema = (() => {
  const M0 = ListEntitySalesInvoiceSchema
  const M1 = Schema.Struct({
    status: Schema.optionalKey(SalesInvoiceStatusResponseSchema),
    paymentDetails: Schema.optionalKey(
      Schema.Array(SalesInvoicePaymentDetailsResponseSchema).annotate({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListSalesInvoiceResponse = Schema.Schema.Type<typeof ListSalesInvoiceResponseSchema>

export const ListBusinessAccountResponseSchema = (() => {
  const M0 = EntityBusinessAccountSchema
  const M1 = Schema.Struct({
    _links: Schema.optionalKey(
      Schema.Struct({
        self: UrlSchema.annotate({ description: 'The URL to this business account.' }),
        documentation: UrlSchema.annotate({
          description: 'The URL to the business account endpoint documentation.',
        }),
      }).annotate({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ListBusinessAccountResponse = Schema.Schema.Type<
  typeof ListBusinessAccountResponseSchema
>

export const ListEntityPayoutSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    jsonSchemaExamples: ['payout'],
    readOnly: true,
  }),
  id: Schema.String.annotate({
    description:
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
    readOnly: true,
  }),
  balanceId: Schema.String.annotate({
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
  }),
  amount: Schema.optionalKey(
    AmountNullableSchema.annotate({
      description:
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'The description that will appear on the bank statement for this payout.',
      jsonSchemaExamples: ['My payout description'],
    }),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      jsonSchemaExamples: ['2024-03-20T09:13:40+00:00'],
      readOnly: true,
    }),
  ),
  completedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      jsonSchemaExamples: ['2024-03-20T14:00:00+00:00'],
      readOnly: true,
    }),
  ),
  canceledAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      jsonSchemaExamples: [null],
      readOnly: true,
    }),
  ),
  mode: ModeSchema,
  testmode: Schema.optionalKey(TestmodeCreateSchema),
  _links: Schema.optionalKey(
    Schema.Struct({
      self: UrlSchema.annotate({ description: 'The URL to the current resource.' }),
    }).annotate({
      description:
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      readOnly: true,
    }),
  ),
})

export type ListEntityPayout = Schema.Schema.Type<typeof ListEntityPayoutSchema>

export const BalanceTransferPartyTypeResponseSchema = Schema.Literal('organization').annotate({
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
  jsonSchemaExamples: ['organization'],
})

export type BalanceTransferPartyTypeResponse = Schema.Schema.Type<
  typeof BalanceTransferPartyTypeResponseSchema
>

export const EntityBalanceTransferPartyResponseSchema = Schema.Struct({
  type: BalanceTransferPartyTypeResponseSchema,
  id: OrganizationTokenSchema.annotate({
    description:
      'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    jsonSchemaExamples: ['Invoice fee'],
  }),
}).annotate({
  description: 'A party involved in the balance transfer, either the sender or the receiver.',
})

export type EntityBalanceTransferPartyResponse = Schema.Schema.Type<
  typeof EntityBalanceTransferPartyResponseSchema
>

export const BalanceTransferStatusReasonResponseSchema = Schema.Literals([
  'request_created',
  'success',
  'source_not_allowed',
  'destination_not_allowed',
  'insufficient_funds',
  'invalid_source_balance',
  'invalid_destination_balance',
  'transfer_request_expired',
  'transfer_limit_reached',
]).annotate({
  description: "A machine-readable code that indicates the reason for the transfer's status.",
  jsonSchemaExamples: ['insufficient_funds'],
})

export type BalanceTransferStatusReasonResponse = Schema.Schema.Type<
  typeof BalanceTransferStatusReasonResponseSchema
>

export const BalanceTransferCategoryResponseSchema = Schema.Literals([
  'invoice_collection',
  'purchase',
  'chargeback',
  'refund',
  'service_penalty',
  'discount_compensation',
  'manual_correction',
  'other_fee',
]).annotate({
  description:
    'The type of the transfer. Different fees may apply to different types of transfers.',
  jsonSchemaExamples: ['invoice_collection'],
})

export type BalanceTransferCategoryResponse = Schema.Schema.Type<
  typeof BalanceTransferCategoryResponseSchema
>

export const EntityBalanceTransferResponseSchema = Schema.Struct({
  resource: Schema.String.annotate({
    description:
      'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
    jsonSchemaExamples: ['connect-balance-transfer'],
    readOnly: true,
  }),
  id: ConnectBalanceTransferTokenSchema.annotate({
    description:
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    readOnly: true,
  }),
  amount: AmountSchema.annotate({
    description:
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  }),
  source: EntityBalanceTransferPartyResponseSchema,
  destination: EntityBalanceTransferPartyResponseSchema,
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'The transfer description for initiating party.',
    jsonSchemaExamples: ['Invoice fee'],
  }),
  status: BalanceTransferStatusSchema,
  statusReason: Schema.Struct({
    code: BalanceTransferStatusReasonResponseSchema,
    message: Schema.String.annotate({
      description: 'A description of the status reason, localized according to the transfer.',
      jsonSchemaExamples: ['Insufficient funds in the source balance.'],
    }),
  }).annotate({
    description: 'The reason for the current status of the transfer, if applicable.',
    readOnly: true,
  }),
  category: Schema.optionalKey(BalanceTransferCategoryResponseSchema),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      jsonSchemaExamples: [{ order_id: 12345, customer_id: 9876 }],
    }),
  ),
  createdAt: CreatedAtSchema,
  executedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      jsonSchemaExamples: ['2024-03-20T09:28:37+00:00'],
      readOnly: true,
    }),
  ),
  testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})

export type EntityBalanceTransferResponse = Schema.Schema.Type<
  typeof EntityBalanceTransferResponseSchema
>

export const ListFromParamsSchema = Schema.NullOr(Schema.String)
export const ListLimitParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === 'null' ? null : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.NullOr(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250)),
    ),
  ),
).annotate({ jsonSchemaExamples: [50] })
export const OauthTestmodeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [false] })
export const ParentBalanceIdParamsSchema = BalanceTokenSchema
export const ParentReportIdParamsSchema = ReportTokenSchema
export const ParentSettlementIdParamsSchema = SettlementTokenSchema
export const ListSortParamsSchema = SortingSchema
export const ProfileIdParamsSchema = ProfileTokenSchema
export const EmbedParamsSchema = Schema.NullOr(Schema.String)
export const TestmodeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [false] })
export const ParentInvoiceIdParamsSchema = InvoiceTokenSchema
export const ParentPermissionIdParamsSchema = PermissionTokenSchema
export const ParentOrganizationIdParamsSchema = OrganizationTokenSchema
export const ParentProfileIdParamsSchema = ProfileTokenSchema
export const ParentWebhookIdParamsSchema = WebhookTokenSchema
export const ParentWebhookEventIdParamsSchema = WebhookEventTokenSchema
export const ParentConnectBalanceTransferIdParamsSchema = ConnectBalanceTransferTokenSchema
export const IncludeParamsSchema = Schema.NullOr(Schema.String)
export const ParentPaymentIdParamsSchema = PaymentTokenSchema
export const ParentUnmatchedCreditTransferIdParamsSchema = UnmatchedCreditTransferTokenSchema
export const ParentSessionIdParamsSchema = SessionTokenSchema
export const LocaleParamsSchema = LocaleSchema
export const ParentMethodIdParamsSchema = MethodIdSchema
export const ParentProfileAndMeIdParamsSchema = ProfileTokenSchema
export const ParentMethodWithIssuerIdParamsSchema = MethodIdWithIssuerSchema
export const ParentIssuerIdParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ jsonSchemaExamples: ['edenred-france-sports'] })
export const ParentRefundIdParamsSchema = RefundTokenSchema
export const ParentChargebackIdParamsSchema = ChargebackTokenSchema
export const ParentCaptureIdParamsSchema = CaptureTokenSchema
export const ParentPaymentLinkIdParamsSchema = PaymentLinkTokenSchema
export const ParentTerminalIdParamsSchema = TerminalTokenSchema
export const ParentTerminalPairingCodeIdParamsSchema = TerminalPairingCodeTokenSchema
export const ParentDisputeIdParamsSchema = DisputeTokenSchema
export const RouteIdParamsSchema = ConnectRouteTokenSchema
export const ParentCustomerIdParamsSchema = CustomerTokenSchema
export const ParentMandateIdParamsSchema = MandateTokenSchema
export const ParentSubscriptionIdParamsSchema = SubscriptionTokenSchema
export const ParentSalesInvoiceIdParamsSchema = SalesInvoiceTokenSchema
export const ParentBusinessAccountIdParamsSchema = BusinessAccountTokenSchema
export const ParentBusinessAccountTransactionIdParamsSchema = BusinessAccountTransactionTokenSchema
export const ParentBusinessAccountsTransferIdParamsSchema = BusinessAccountTransferTokenSchema
export const ParentDraftTransferIdParamsSchema = DraftTransferTokenSchema
export const BalanceIdParamsSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^bal_.+/)),
).annotate({ jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })
export const ParentPayoutIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
})
export const IdempotencyKeyParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'],
})
export const XClientSignatureParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'],
})
export const XClientSignedAtParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2025-01-01T12:00:00Z'],
})

export const ApiKeySecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Authenticates API requests for a single website profile. Each key targets\neither live mode (`live_...`) or test mode (`test_...`).\n\nKeys are shown only once, at creation. Store the key securely — it cannot\nbe retrieved afterwards. If lost, create a new key under Developers → API\naccess tokens in the Dashboard and revoke the old one.',
  'x-default': 'live_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM',
}
export const AdvancedAccessTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Authenticates API requests with configurable permissions. Can access\norganization-level resources and optionally scope to a specific payment\nprofile (`access_...`). Use for advanced integrations — such as bookkeeping\nor reporting tools — that need fine-grained control over API access.\n\nTokens are shown only once, at creation. Store it securely — it cannot be\nretrieved afterwards. If lost, create a new token under Developers → API\naccess tokens in the Dashboard and revoke the old one.',
  'x-default': 'access_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM',
}
export const OAuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://my.mollie.com/oauth2/authorize',
      tokenUrl: 'https://api.mollie.com/oauth2/tokens',
      scopes: {},
    },
  },
}
export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    'Authenticates requests using HTTP Basic Authentication. Encode the credentials as\n`"Basic " + toBase64(username + ":" + password)` and pass the result in the `Authorization` header.',
}

export const RequestBodyRequestBody = {
  content: { 'application/json': { schema: PaymentRequestSchema } },
}

export const _429RateLimitResponse = {
  description: 'Rate Limit has been reached.',
  content: {
    'application/hal+json': {
      schema: ErrorResponseSchema,
      example: {
        status: 429,
        title: 'Too Many Requests',
        detail: 'You have exceeded the rate limit. Please slow down your requests.',
        _links: {
          documentation: {
            href: 'https://docs.mollie.com/overview/handling-errors',
            type: 'text/html',
          },
        },
      },
    },
  },
}
export const _400InvalidListRequestResponse = {
  description:
    'The request contains issues. For example, if the specified `from` value is not a valid ID.',
  content: {
    'application/hal+json': {
      schema: ErrorResponseSchema,
      example: {
        status: 400,
        title: 'Bad Request',
        detail: 'Invalid cursor value',
        field: 'from',
        _links: { documentation: { href: '...', type: 'text/html' } },
      },
    },
  },
}
export const _404InvalidIdResponse = {
  description: 'No entity with this ID exists.',
  content: {
    'application/hal+json': {
      schema: ErrorResponseSchema,
      example: {
        status: 404,
        title: 'Not Found',
        detail: "No entity exists with token 'uct_abcDEFghij123456789'",
        _links: { documentation: { href: '...', type: 'text/html' } },
      },
    },
  },
}
export const _422MandatoryOwnerResponse = {
  description: 'The request contains issues. For example, if the `owner` field is missing.',
  content: {
    'application/hal+json': {
      schema: ErrorResponseSchema,
      example: {
        status: 422,
        title: 'Unprocessable Entity',
        detail: "The 'owner' field is missing",
        field: 'owner',
        _links: { documentation: { href: '...', type: 'text/html' } },
      },
    },
  },
}

export const GetReportPendingExample = {
  summary: 'A report that is still being generated',
  value: {
    resource: 'report',
    id: 'rpt_9fKq2pLxAqYTBz9WQvhc4',
    reportType: 'transaction-margin',
    fromDate: '2026-08-01',
    untilDate: '2026-08-31',
    status: 'pending',
    createdAt: '2026-09-01T09:00:00+00:00',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/reports/rpt_9fKq2pLxAqYTBz9WQvhc4',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-report', type: 'text/html' },
    },
  },
}
export const CreateReportCompletedExample = {
  summary: 'A report that already existed and had completed',
  value: {
    resource: 'report',
    id: 'rpt_9fKq2pLxAqYTBz9WQvhc4',
    reportType: 'transaction-margin',
    fromDate: '2026-08-01',
    untilDate: '2026-08-31',
    status: 'completed',
    createdAt: '2026-09-01T09:00:00+00:00',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/reports/rpt_9fKq2pLxAqYTBz9WQvhc4',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-report', type: 'text/html' },
    },
  },
}
export const GetReportCompletedExample = {
  summary: 'A completed report, with a fresh download link',
  value: {
    resource: 'report',
    id: 'rpt_9fKq2pLxAqYTBz9WQvhc4',
    reportType: 'transaction-margin',
    fromDate: '2026-08-01',
    untilDate: '2026-08-31',
    status: 'completed',
    createdAt: '2026-09-01T09:00:00+00:00',
    completedAt: '2026-09-01T09:01:12+00:00',
    downloadExpiresAt: '2026-09-01T09:16:12+00:00',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/reports/rpt_9fKq2pLxAqYTBz9WQvhc4',
        type: 'application/hal+json',
      },
      download: { href: 'https://storage.googleapis.com/...(signed)...', type: 'text/csv' },
      documentation: { href: 'https://docs.mollie.com/reference/get-report', type: 'text/html' },
    },
  },
}
export const GetReportFailedExample = {
  summary: 'A report that failed to generate',
  value: {
    resource: 'report',
    id: 'rpt_9fKq2pLxAqYTBz9WQvhc4',
    reportType: 'transaction-margin',
    fromDate: '2026-08-01',
    untilDate: '2026-08-31',
    status: 'failed',
    createdAt: '2026-09-01T09:00:00+00:00',
    failedAt: '2026-09-01T09:03:00+00:00',
    statusReason: {
      code: 'generation-failed',
      message:
        'An error occurred while generating the report. Please try again or contact support if the\nissue persists.',
    },
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/reports/rpt_9fKq2pLxAqYTBz9WQvhc4',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-report', type: 'text/html' },
    },
  },
}
export const ListChargebacksExample = {
  summary: 'List of chargeback objects',
  value: {
    count: 1,
    _embedded: {
      chargebacks: [
        {
          resource: 'chargeback',
          id: 'chb_xFzwUN4ci8HAmSGUACS4J',
          amount: { currency: 'USD', value: '43.38' },
          settlementAmount: { currency: 'EUR', value: '-35.07' },
          reason: { code: 'AC01', description: 'Account identifier incorrect (i.e. invalid IBAN)' },
          paymentId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
          createdAt: '2023-03-14T17:09:02+00:00',
          reversedAt: null,
          _links: {
            self: { href: '...', type: 'application/hal+json' },
            payment: {
              href: 'https://api.mollie.com/v2/payments/tr_5B8cwPMGnU6qLbRvo7qEZo',
              type: 'application/hal+json',
            },
            documentation: { href: '...', type: 'text/html' },
          },
        },
      ],
    },
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      previous: null,
      next: {
        href: 'https://api.mollie.com/v2/payments/tr_5B8cwPMGnU6qLbRvo7qEZo/chargebacks?from=chb_xFzwUN4ci8HAmSGUACS4J&limit=5',
        type: 'application/hal+json',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetProfileExample = {
  summary: 'The profile object',
  value: {
    resource: 'profile',
    id: 'pfl_QkEhN94Ba',
    mode: 'live',
    name: 'My website name',
    website: 'https://shop.example.org',
    email: 'info@example.org',
    phone: '+31208202070',
    businessCategory: 'OTHER_MERCHANDISE',
    status: 'verified',
    review: { status: 'pending' },
    createdAt: '2023-03-20T09:28:37+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      dashboard: {
        href: 'https://www.mollie.com/dashboard/org_123456789/settings/profiles/pfl_QkEhN94Ba',
        type: 'text/html',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetPaymentExample = {
  summary: 'The payment object',
  value: {
    resource: 'payment',
    id: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
    mode: 'live',
    amount: { value: '10.00', currency: 'EUR' },
    description: 'Order #12345',
    sequenceType: 'oneoff',
    redirectUrl: 'https://webshop.example.org/order/12345/',
    webhookUrl: 'https://webshop.example.org/payments/webhook/',
    metadata: '{"order_id":12345}',
    profileId: 'pfl_QkEhN94Ba',
    status: 'open',
    isCancelable: false,
    createdAt: '2024-03-20T09:13:37+00:00',
    expiresAt: '2024-03-20T09:28:37+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      checkout: {
        href: 'https://www.mollie.com/checkout/select-method/7UhSN1zuXS',
        type: 'text/html',
      },
      dashboard: {
        href: 'https://www.mollie.com/dashboard/org_12345678/payments/tr_5B8cwPMGnU6qLbRvo7qEZo',
        type: 'text/html',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const CancelPaymentExample = {
  summary: 'The canceled payment object',
  value: {
    resource: 'payment',
    id: 'tr_WDqYK6vllg',
    mode: 'live',
    amount: { value: '35.07', currency: 'EUR' },
    description: 'Order 33',
    method: 'banktransfer',
    details: {
      bankName: 'Stichting Mollie Payments',
      bankAccount: 'NL53ABNA0627535577',
      bankBic: 'ABNANL2A',
      transferReference: 'RF12-3456-7890-1234',
    },
    sequenceType: 'oneoff',
    redirectUrl: 'https://webshop.example.org/order/33/',
    metadata: null,
    profileId: 'pfl_QkEhN94Ba',
    status: 'canceled',
    createdAt: '2024-03-20T09:13:37+00:00',
    canceledAt: '2024-03-20T10:19:15+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      dashboard: {
        href: 'https://www.mollie.com/dashboard/org_12345678/payments/tr_WDqYK6vllg',
        type: 'text/html',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetUnmatchedCreditTransferExample = {
  summary: 'An unmatched credit transfer object',
  value: {
    resource: 'unmatched-credit-transfer',
    id: 'uct_abcDEFghij123456789',
    profileId: 'pfl_sampleProfileId',
    amount: { value: '10.00', currency: 'EUR' },
    source: {
      format: 'iban',
      accountHolderName: 'Jan Jansen',
      iban: 'NL91ABNA0417164300',
      bic: 'ABNANL2A',
    },
    remittanceInformation: {
      unstructured: '',
      references: { creditorReference: null, endToEndId: 'NOTPROVIDED' },
    },
    status: 'expired',
    createdAt: '2024-03-20T09:13:37+00:00',
    expiresAt: '2024-03-22T09:13:37+00:00',
    _links: {
      documentation: {
        href: 'https://docs.mollie.com/reference/get-unmatched-credit-transfer',
        type: 'text/html',
      },
      self: {
        href: 'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
        type: 'application/hal+json',
      },
    },
  },
}
export const MatchUnmatchedCreditTransferExample = {
  summary: 'The unmatched credit transfer action object',
  value: {
    resource: 'unmatched-credit-transfer-action',
    id: 'uct-act_xyz789',
    unmatchedCreditTransferId: 'uct_abcDEFghij123456789',
    action: 'match',
    status: 'pending',
    createdAt: '2024-03-20T09:13:37+00:00',
    details: { paymentIds: ['tr_newPaYMentTOKENHere'] },
    _links: {
      documentation: {
        href: 'https://docs.mollie.com/reference/match-unmatched-credit-transfer',
        type: 'text/html',
      },
      self: {
        href: 'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
        type: 'application/hal+json',
      },
    },
  },
}
export const ReturnUnmatchedCreditTransferExample = {
  summary: 'The unmatched credit transfer action object',
  value: {
    resource: 'unmatched-credit-transfer-action',
    id: 'uct-act_xyz789',
    unmatchedCreditTransferId: 'uct_abcDEFghij123456789',
    action: 'return',
    status: 'pending',
    createdAt: '2024-03-20T09:13:37+00:00',
    _links: {
      documentation: {
        href: 'https://docs.mollie.com/reference/return-unmatched-credit-transfer',
        type: 'text/html',
      },
      self: {
        href: 'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/return',
        type: 'application/hal+json',
      },
    },
  },
}
export const GetSessionExample = {
  summary: 'The Checkout Session object',
  value: {
    resource: 'session',
    id: 'sess_CQBQJqxubaq4w6oresxMJ',
    mode: 'live',
    clientAccessToken:
      'ewogICJzZXNzaW9uVG9rZW4iOiAic2Vzc19DUUJRSnF4dWJhcTR3Nm9yZXN4TUoiLAogICJzZWNyZXQiOiAiaGFja2Vycy1iZS1uaWNlIiwKICAidGVzdG1vZGUiOiBmYWxzZSwKICAicHJvZmlsZVRva2VuIjogInBmbF9Ra0VoTjk0QmEiLAogICJhdmFpbGFibGVQYXltZW50TWV0aG9kcyI6IFsKICAgICJpZGVhbCIsCiAgICAiY3JlZGl0Y2FyZCIsCiAgICAicGF5cGFsIiwKICAgICJwYXlieWJhbmsiLAogICAgImJhbmNvbnRhY3QiLAogICAgImFwcGxlcGF5IiwKICAgICJnb29nbGVwYXkiCiAgXSwKICAiYXZhaWxhYmxlQXV0aGVudGljYXRpb25NZXRob2RzIjogewogICAgImJhbmNvbnRhY3QiOiBbCiAgICAgICJtb2JpbGUiLAogICAgICAiY2FyZCIKICAgIF0KICB9LAogICJvcmdhbml6YXRpb25Db3VudHJ5Q29kZSI6ICJOTCIsCiAgIm1lcmNoYW50UHJvZmlsZU5hbWUiOiAiTW9sbGllIFN3YWcgU2hvcCIKfQ==',
    amount: { value: '10.00', currency: 'EUR' },
    description: 'Order #12345',
    lines: [
      {
        description: 'T-shirt',
        quantity: 1,
        unitPrice: { value: '10.00', currency: 'EUR' },
        totalAmount: { value: '10.00', currency: 'EUR' },
      },
    ],
    sequenceType: 'oneoff',
    redirectUrl: 'https://webshop.example.org/order/12345/',
    requiredCustomerDetails: ['email', 'billing-address', 'shipping-address'],
    billingAddress: {
      givenName: 'Piet',
      familyName: 'Mondriaan',
      email: 'piet@example.org',
      streetAndNumber: 'Keizersgracht 126',
      city: 'Amsterdam',
      region: 'Noord-Holland',
      postalCode: '1015 CW',
      country: 'NL',
    },
    shippingAddress: {
      givenName: 'Piet',
      familyName: 'Mondriaan',
      streetAndNumber: 'Keizersgracht 126',
      city: 'Amsterdam',
      region: 'Noord-Holland',
      postalCode: '1015 CW',
      country: 'NL',
    },
    payment: { webhookUrl: 'https://webshop.example.org/payments/webhook/' },
    metadata: { order_id: '12345' },
    profileId: 'pfl_QkEhN94Ba',
    status: 'open',
    createdAt: '2024-03-20T09:13:37+00:00',
    expiresAt: '2024-03-20T09:28:37+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetMethodExample = {
  summary: 'The payment method object',
  value: {
    resource: 'method',
    id: 'ideal',
    description: 'iDEAL',
    minimumAmount: { value: '0.01', currency: 'EUR' },
    maximumAmount: { value: '50000.00', currency: 'EUR' },
    image: {
      size1x: 'https://mollie.com/external/icons/payment-methods/ideal.png',
      size2x: 'https://mollie.com/external/icons/payment-methods/ideal%402x.png',
      svg: 'https://mollie.com/external/icons/payment-methods/ideal.svg',
    },
    status: 'activated',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetRefundExample = {
  summary: 'The refund object',
  value: {
    resource: 'refund',
    id: 're_4qqhO89gsT',
    mode: 'live',
    description: 'Order',
    amount: { currency: 'EUR', value: '5.95' },
    status: 'pending',
    metadata: '{"bookkeeping_id":12345}',
    paymentId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
    createdAt: '2023-03-14T17:09:02+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      payment: {
        href: 'https://api.mollie.com/v2/payments/tr_5B8cwPMGnU6qLbRvo7qEZo',
        type: 'application/hal+json',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetCaptureExample = {
  summary: 'The capture object',
  value: {
    resource: 'capture',
    id: 'cpt_vytxeTZskVKR7C7WgdSP3d',
    mode: 'live',
    description: 'Capture for cart #12345',
    amount: { currency: 'EUR', value: '35.95' },
    metadata: '{"bookkeeping_id":12345}',
    status: 'pending',
    paymentId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
    createdAt: '2023-08-02T09:29:56+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      payment: {
        href: 'https://api.mollie.com/v2/payments/tr_5B8cwPMGnU6qLbRvo7qEZo',
        type: 'application/hal+json',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetPaymentLinkExample = {
  summary: 'The payment link object',
  value: {
    resource: 'payment-link',
    id: 'pl_4Y0eZitmBnQ6IDoMqZQKh',
    mode: 'live',
    description: 'Bicycle tires',
    amount: { currency: 'EUR', value: '24.95' },
    archived: false,
    redirectUrl: 'https://webshop.example.org/thanks',
    webhookUrl: 'https://webshop.example.org/payment-links/webhook',
    profileId: 'pfl_QkEhN94Ba',
    createdAt: '2021-03-20T09:29:56+00:00',
    paidAt: '2022-03-20T09:29:56+00:00',
    expiresAt: '2023-06-06T11:00:00+00:00',
    reusable: false,
    allowedMethods: ['ideal'],
    sequenceType: 'oneoff',
    customerId: null,
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      paymentLink: {
        href: 'https://payment-links.mollie.com/payment/4Y0eZitmBnQ6IDoMqZQKh',
        type: 'text/html',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetDisputeExample = {
  summary: 'The dispute object',
  value: {
    resource: 'dispute',
    id: 'dsp_5B8cwPMGnU6qLbRvo7qEZo',
    mode: 'live',
    createdAt: '2024-02-12T11:58:35.0Z',
    updatedAt: '2026-01-15T10:30:00Z',
    responseDueBefore: '2024-02-12T12:13:35.0Z',
    reason: { code: '4855', description: 'Goods or services not provided or not as described' },
    status: 'response-required',
    amount: { value: '12.34', currency: 'EUR' },
    paymentId: 'tr_5B8cwPMGnU6qLbRvo7qEZo',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo',
        type: 'application/hal+json',
      },
      payment: {
        href: 'https://api.mollie.com/v2/payments/tr_5B8cwPMGnU6qLbRvo7qEZo',
        type: 'application/hal+json',
      },
      defenses: {
        href: 'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/defenses',
        type: 'application/hal+json',
      },
      documentation: {
        href: 'https://docs.mollie.com/reference/v2/disputes-api/get-dispute',
        type: 'text/html',
      },
    },
  },
}
export const GetCustomerExample = {
  summary: 'A customer object',
  value: {
    resource: 'customer',
    id: 'cst_tKt44u85MM',
    mode: 'test',
    name: 'Jane Doe',
    email: 'test@mollie.com',
    locale: 'en_US',
    metadata: { someProperty: 'someValue', anotherProperty: 'anotherValue' },
    createdAt: '2022-01-03T13:42:04+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      dashboard: {
        href: 'https://www.mollie.com/dashboard/org_13514547/customers/cst_tKt44u85MM',
        type: 'text/html',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetMandateExample = {
  summary: 'The mandate object',
  value: {
    resource: 'mandate',
    id: 'mdt_h3gAaD5zP',
    mode: 'live',
    status: 'valid',
    method: 'directdebit',
    details: {
      consumerName: 'John Doe',
      consumerAccount: 'NL55INGB0000000000',
      consumerBic: 'INGBNL2A',
    },
    mandateReference: 'EXAMPLE-CORP-MD13804',
    signatureDate: '2023-05-07',
    customerId: 'cst_4qqhO89gsT',
    scopes: ['customer-not-present'],
    createdAt: '2023-05-07T10:49:08+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      customer: {
        href: 'https://api.mollie.com/v2/customers/cst_4qqhO89gsT',
        type: 'application/hal+json',
      },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetSubscriptionExample = {
  summary: 'The subscription object',
  value: {
    resource: 'subscription',
    id: 'sub_rVKGtNd6s3',
    mode: 'live',
    amount: { currency: 'EUR', value: '25.00' },
    times: 4,
    timesRemaining: 4,
    interval: '3 months',
    startDate: '2023-06-01',
    nextPaymentDate: '2023-09-01',
    description: 'Quarterly payment',
    metadata: null,
    method: null,
    status: 'active',
    webhookUrl: 'https://webshop.example.org/payments/webhook',
    customerId: 'cst_stTC2WHAuS',
    mandateId: 'mdt_38HS4fsS',
    createdAt: '2023-04-06T13:10:19+00:00',
    _links: {
      self: { href: '...', type: 'application/hal+json' },
      customer: {
        href: 'https://api.mollie.com/v2/customers/cst_stTC2WHAuS',
        type: 'application/hal+json',
      },
      profile: { href: '...', type: 'text/html' },
      documentation: { href: '...', type: 'text/html' },
    },
  },
}
export const GetBusinessAccountExample = {
  summary: 'The business account object',
  value: {
    resource: 'business-account',
    id: 'ba_nopqrstuvwxyz23456789A',
    mode: 'live',
    accountDetails: {
      accountHolderName: 'Mollie B.V.',
      name: 'Main Checking Account',
      currency: 'EUR',
      iban: 'NL95MLLE1234567890',
      bic: 'MLLENL2AXXX',
    },
    status: 'active',
    balance: { total: { currency: 'EUR', value: '5000.00' } },
    createdAt: '2024-03-20T09:13:37+00:00',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/business-accounts/accounts/ba_nopqrstuvwxyz23456789A',
        type: 'application/hal+json',
      },
      documentation: {
        href: 'https://docs.mollie.com/reference/get-business-account',
        type: 'text/html',
      },
    },
  },
}
export const GetTransactionExample = {
  summary: 'The transaction object',
  value: {
    resource: 'business-account-transaction',
    id: 'batr_jzQPWFaiDhzpkBcAeKEZH',
    businessAccountId: 'ba_nopqrstuvwxyz23456789A',
    mode: 'live',
    creditDebitIndicator: 'debit',
    type: 'bank-transfer',
    amount: { currency: 'EUR', value: '100.00' },
    description: 'Payment for services',
    counterparty: { identifier: 'NL02ABNA0123456789', name: 'Beneficiary Name' },
    afterBalance: { total: { currency: 'EUR', value: '4900.00' } },
    processedAt: '2025-02-26T08:00:00+00:00',
    createdAt: '2025-02-26T08:15:00+00:00',
  },
}
export const CreateTransferExample = {
  summary: 'Initiated transfer',
  value: {
    resource: 'business-account-transfer',
    id: 'batrf_87GByBuj4UCcUTEbs6aGJ',
    mode: 'live',
    businessAccountTransactionId: 'batr_87GByBuj4UCcUTEbs6aGJ',
    transferScheme: { type: 'sepa-credit-inst' },
    creditDebitIndicator: 'debit',
    amount: { currency: 'EUR', value: '100.00' },
    debtor: { fullName: 'Mollie B.V.', account: { iban: 'NL55MLLE0123456789' } },
    creditor: { fullName: 'Jan Jansen', account: { iban: 'NL02ABNA0123456789' } },
    description: 'Invoice 12345',
    metadata: { customer_reference: 'cust_001' },
    status: 'initiated',
    statusHistory: [
      { status: 'requested', createdAt: '2025-01-01T12:00:00+00:00' },
      { status: 'initiated', createdAt: '2025-01-01T12:00:01+00:00' },
    ],
    createdAt: '2025-01-01T12:00:00+00:00',
  },
}
export const DraftTransferPendingReviewExample = {
  summary: 'Pending review',
  value: {
    resource: 'business-account-draft-transfer',
    id: 'badrt_87GByBuj4UCcUTEbs6aGJ',
    mode: 'live',
    debtor: { fullName: 'Mollie B.V.', account: { iban: 'NL55MLLE0123456789' } },
    creditor: { fullName: 'Jan Jansen', account: { iban: 'NL02ABNA0123456789' } },
    amount: { currency: 'EUR', value: '100.00' },
    description: 'Invoice 12345',
    scheduledExecutionDate: '2025-03-01',
    status: 'pending-review',
    statusReason: null,
    createdAt: '2025-01-01T12:00:00+00:00',
    approvedAt: null,
    declinedAt: null,
    deletedAt: null,
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
        type: 'application/hal+json',
      },
    },
  },
}
export const DraftTransferApprovedExample = {
  summary: 'Approved',
  value: {
    resource: 'business-account-draft-transfer',
    id: 'badrt_87GByBuj4UCcUTEbs6aGJ',
    mode: 'live',
    debtor: { fullName: 'Mollie B.V.', account: { iban: 'NL55MLLE0123456789' } },
    creditor: { fullName: 'Jan Jansen', account: { iban: 'NL02ABNA0123456789' } },
    amount: { currency: 'EUR', value: '100.00' },
    description: 'Invoice 12345',
    scheduledExecutionDate: '2025-03-01',
    status: 'approved',
    statusReason: null,
    createdAt: '2025-01-01T12:00:00+00:00',
    approvedAt: '2025-01-01T12:05:00+00:00',
    declinedAt: null,
    deletedAt: null,
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
        type: 'application/hal+json',
      },
    },
  },
}
export const DraftTransferDeclinedByInitiatorExample = {
  summary: 'Declined by the initiator (free-text reason)',
  value: {
    resource: 'business-account-draft-transfer',
    id: 'badrt_87GByBuj4UCcUTEbs6aGJ',
    mode: 'test',
    debtor: { fullName: 'Mollie B.V.', account: { iban: 'NL55MLLE0123456789' } },
    creditor: { fullName: 'Jan Jansen', account: { iban: 'NL02ABNA0123456789' } },
    amount: { currency: 'EUR', value: '13.00' },
    description: 'Invoice 12345',
    scheduledExecutionDate: '2025-03-01',
    status: 'declined',
    statusReason: {
      code: 'declined-by-initiator',
      message:
        'The draft transfer has been declined by the initiator: Insufficient budget approval',
    },
    createdAt: '2025-01-01T12:00:00+00:00',
    approvedAt: null,
    declinedAt: '2025-01-01T12:05:00+00:00',
    deletedAt: null,
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
        type: 'application/hal+json',
      },
    },
  },
}
export const DraftTransferDeclinedExample = {
  summary: 'Declined',
  value: {
    resource: 'business-account-draft-transfer',
    id: 'badrt_87GByBuj4UCcUTEbs6aGJ',
    mode: 'live',
    debtor: { fullName: 'Mollie B.V.', account: { iban: 'NL55MLLE0123456789' } },
    creditor: { fullName: 'Jan Jansen', account: { iban: 'NL02ABNA0123456789' } },
    amount: { currency: 'EUR', value: '100.00' },
    description: 'Invoice 12345',
    scheduledExecutionDate: '2025-03-01',
    status: 'declined',
    statusReason: {
      code: 'deleted-by-creator',
      message: 'The draft transfer has been deleted by the user who created it',
    },
    createdAt: '2025-01-01T12:00:00+00:00',
    approvedAt: null,
    declinedAt: null,
    deletedAt: '2025-01-01T12:05:00+00:00',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
        type: 'application/hal+json',
      },
    },
  },
}
export const ListPayouts200Example = {
  summary: 'List of payouts',
  value: {
    count: 2,
    _embedded: {
      payouts: [
        {
          resource: 'payout',
          id: 'payout_j8NvRAM2WNZtsykpLEX8J',
          balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
          amount: { currency: 'EUR', value: '10.00' },
          description: 'My payout description',
          status: 'completed',
          statusReason: {
            code: 'completed',
            message: 'The payout has been completed successfully.',
          },
          createdAt: '2024-03-20T09:13:37+00:00',
          initiatedAt: '2024-03-21T06:00:01+00:00',
          completedAt: '2024-03-21T10:30:00+00:00',
          canceledAt: null,
          mode: 'live',
        },
        {
          resource: 'payout',
          id: 'payout_apsdreg13fsBa7GByBu',
          balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
          amount: { currency: 'EUR', value: '250.00' },
          status: 'requested',
          statusReason: { code: 'requested', message: 'The payout has been requested.' },
          createdAt: '2024-03-21T08:00:00+00:00',
          initiatedAt: null,
          completedAt: null,
          canceledAt: null,
          mode: 'live',
        },
      ],
    },
    _links: {
      self: { href: 'https://api.mollie.com/v2/payouts?limit=50', type: 'application/hal+json' },
      previous: null,
      next: null,
      documentation: { href: 'https://docs.mollie.com/reference/list-payouts', type: 'text/html' },
    },
  },
}
export const PayoutRequestedExample = {
  summary: 'Requested payout',
  value: {
    resource: 'payout',
    id: 'payout_j8NvRAM2WNZtsykpLEX8J',
    balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    amount: { currency: 'EUR', value: '10.00' },
    description: 'My payout description',
    status: 'requested',
    statusReason: { code: 'requested', message: 'The payout has been requested.' },
    createdAt: '2024-03-20T09:13:37+00:00',
    initiatedAt: null,
    completedAt: null,
    canceledAt: null,
    mode: 'live',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/payouts/payout_j8NvRAM2WNZtsykpLEX8J',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-payout', type: 'text/html' },
    },
  },
}
export const PayoutCompletedExample = {
  summary: 'Completed payout',
  value: {
    resource: 'payout',
    id: 'payout_j8NvRAM2WNZtsykpLEX8J',
    balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    amount: { currency: 'EUR', value: '10.00' },
    description: 'My payout description',
    status: 'completed',
    statusReason: { code: 'completed', message: 'The payout has been completed successfully.' },
    createdAt: '2024-03-20T09:13:37+00:00',
    initiatedAt: '2024-03-21T06:00:01+00:00',
    completedAt: '2024-03-21T10:30:00+00:00',
    canceledAt: null,
    mode: 'live',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/payouts/payout_j8NvRAM2WNZtsykpLEX8J',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-payout', type: 'text/html' },
    },
  },
}
export const PayoutFailedExample = {
  summary: 'Failed payout',
  value: {
    resource: 'payout',
    id: 'payout_j8NvRAM2WNZtsykpLEX8J',
    balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    amount: { currency: 'EUR', value: '10.00' },
    description: 'My payout description',
    status: 'failed',
    statusReason: {
      code: 'insufficient_funds',
      message: 'Insufficient funds on the balance to complete the payout.',
    },
    createdAt: '2024-03-20T09:13:37+00:00',
    initiatedAt: '2024-03-21T06:00:01+00:00',
    completedAt: null,
    canceledAt: null,
    mode: 'live',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/payouts/payout_j8NvRAM2WNZtsykpLEX8J',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-payout', type: 'text/html' },
    },
  },
}
export const PayoutCanceledExample = {
  summary: 'Canceled payout',
  value: {
    resource: 'payout',
    id: 'payout_j8NvRAM2WNZtsykpLEX8J',
    balanceId: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    amount: { currency: 'EUR', value: '10.00' },
    description: 'My payout description',
    status: 'canceled',
    statusReason: { code: 'canceled', message: 'The payout has been canceled.' },
    createdAt: '2024-03-20T09:13:37+00:00',
    initiatedAt: null,
    completedAt: null,
    canceledAt: '2024-03-20T15:00:00+00:00',
    mode: 'live',
    _links: {
      self: {
        href: 'https://api.mollie.com/v2/payouts/payout_j8NvRAM2WNZtsykpLEX8J',
        type: 'application/hal+json',
      },
      documentation: { href: 'https://docs.mollie.com/reference/get-payout', type: 'text/html' },
    },
  },
}

export const postOauth2TokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'content-type': Schema.optionalKey(Schema.String),
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      grant_type: OauthGrantTypeSchema.annotate({
        description:
          'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
      }),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
          jsonSchemaExamples: ['auth_...'],
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
          jsonSchemaExamples: ['refresh_...'],
        }),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
          jsonSchemaExamples: ['https://example.com/redirect'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
          jsonSchemaExamples: ['access_...'],
        }),
      ),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
          jsonSchemaExamples: ['refresh_...'],
        }),
      ),
      expires_in: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
          jsonSchemaExamples: [3600],
        }),
      ),
      token_type: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
          jsonSchemaExamples: ['bearer'],
        }),
      ),
      scope: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
          jsonSchemaExamples: ['payments.read'],
        }),
      ),
    }),
  ),
})

export const deleteOauth2TokensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String,
      'content-type': Schema.optionalKey(Schema.String),
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token_type_hint: OauthTokenTypeHintSchema.annotate({
        description: 'The type of token you want to revoke.',
      }),
      token: Schema.String.annotate({
        description: 'The token you want to revoke.',
        jsonSchemaExamples: ['access_...'],
      }),
    }),
  ),
})

export const getV2BalancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EUR'] }),
      ),
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        balances: Schema.Array(ListEntityBalanceSchema).annotate({
          description:
            'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2BalancesBalanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityBalanceSchema),
})

export const getV2BalancesPrimaryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityBalanceSchema),
})

export const getV2BalancesBalanceIdReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      until: Schema.String.annotate({ jsonSchemaExamples: ['2024-02-01'] }),
      grouping: Schema.optionalKey(BalanceReportGroupingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityBalanceReportSchema),
})

export const getV2BalancesBalanceIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        balance_transactions: Schema.Array(EntityBalanceTransactionSchema).annotate({
          description: 'An array of balance transaction objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2ReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateReportRequestSchema),
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportId: ReportTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityReportSchema),
})

export const getV2SettlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      balanceId: Schema.optionalKey(Schema.NullOr(BalanceTokenSchema)),
      year: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2025'] }),
      ),
      month: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
      ),
      currencies: Schema.optionalKey(
        Schema.NullOr(CurrenciesSchema).annotate({ jsonSchemaExamples: ['EUR', 'EUR,GBP'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        settlements: Schema.Array(EntitySettlementSchema).annotate({
          description:
            'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2SettlementsSettlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitySettlementSchema),
})

export const getV2SettlementsOpenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = EntitySettlementBaseSchema
      const M1 = Schema.Struct({
        id: Schema.optionalKey(OpenSettlementIdSchema),
        _links: Schema.optionalKey(SettlementConvenienceLinksSchema),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getV2SettlementsNextHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = EntitySettlementBaseSchema
      const M1 = Schema.Struct({
        id: Schema.optionalKey(NextSettlementIdSchema),
        _links: Schema.optionalKey(SettlementConvenienceLinksSchema),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getV2SettlementsSettlementIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payments: Schema.optionalKey(
          Schema.Array(ListSettlementPaymentResponseSchema).annotate({
            description: 'An array of payment objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2SettlementsSettlementIdCapturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(CaptureTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        captures: Schema.Array(ListSettlementCaptureResponseSchema).annotate({
          description: 'An array of capture objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2SettlementsSettlementIdRefundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(RefundTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        refunds: Schema.Array(ListSettlementRefundResponseSchema).annotate({
          description: 'An array of refund objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2SettlementsSettlementIdChargebacksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(ChargebackTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        chargebacks: Schema.Array(ListSettlementChargebackResponseSchema).annotate({
          description: 'A list of chargeback objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2InvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      reference: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2024.10000'] }),
      ),
      year: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [2024] }),
      ),
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        invoices: Schema.Array(ListEntityInvoiceSchema).annotate({
          description:
            'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2InvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: InvoiceTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityInvoiceSchema),
})

export const getV2PermissionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        permissions: Schema.Array(ListEntityPermissionSchema).annotate({
          description: 'An array of permission objects.',
        }),
      }),
      _links: Schema.Struct({
        self: UrlSchema.annotate({ description: 'The URL to the current set of items.' }),
        documentation: UrlSchema,
      }).annotate({
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      }),
    }),
  ),
})

export const getV2PermissionsPermissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ permissionId: PermissionTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPermissionSchema),
})

export const getV2OrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: OrganizationTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityOrganizationSchema),
})

export const getV2OrganizationsMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityOrganizationSchema),
})

export const getV2OrganizationsMePartnerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.String.annotate({
        description:
          'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
        jsonSchemaExamples: ['partner'],
        readOnly: true,
      }),
      partnerType: Schema.NullOr(Schema.Literals(['oauth', 'signuplink', 'useragent'])).annotate({
        description:
          'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
        jsonSchemaExamples: ['oauth'],
        readOnly: true,
      }),
      isCommissionPartner: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the current organization is receiving commissions.',
          jsonSchemaExamples: [true],
          readOnly: true,
        }),
      ),
      userAgentTokens: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            token: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The unique User-Agent token.',
                jsonSchemaExamples: ['...'],
              }),
            ),
            startsAt: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The date from which the token is active, in ISO 8601 format.',
                jsonSchemaExamples: ['2024-01-01T00:00:00+00:00'],
              }),
            ),
            endsAt: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
                jsonSchemaExamples: ['2024-12-31T23:59:59+00:00'],
              }),
            ),
          }),
        ).annotate({
          description:
            'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
          readOnly: true,
        }),
      ),
      partnerContractSignedAt: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
          jsonSchemaExamples: ['2024-01-15T10:00:00+00:00'],
          readOnly: true,
        }),
      ),
      partnerContractUpdateAvailable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether an update to the partner contract is available and requiring the organization's agreement.",
          jsonSchemaExamples: [false],
          readOnly: true,
        }),
      ),
      partnerContractExpiresAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
          jsonSchemaExamples: ['2025-01-15T10:00:00+00:00'],
          readOnly: true,
        }),
      ),
      _links: Schema.optionalKey(
        Schema.Struct({
          self: Schema.optionalKey(UrlSchema),
          signuplink: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
            }),
          ),
          documentation: Schema.optionalKey(UrlSchema),
        }).annotate({
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        }),
      ),
    }),
  ),
})

export const getV2ProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        profiles: Schema.Array(ListProfileResponseSchema).annotate({
          description: 'An array of profile objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2ProfilesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ProfileRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const getV2ProfilesProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const deleteV2ProfilesProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
})

export const patchV2ProfilesProfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
          jsonSchemaExamples: ['My new website name'],
        }),
      ),
      website: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
          jsonSchemaExamples: ['https://example.com'],
        }),
      ),
      email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
          jsonSchemaExamples: ['test@mollie.com'],
        }),
      ),
      phone: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The phone number associated with the profile's trade name or brand.",
          jsonSchemaExamples: ['+31208202071'],
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ),
        ).annotate({
          description: "The products or services offered by the profile's website or application.",
          jsonSchemaExamples: ['My website description'],
        }),
      ),
      countriesOfActivity: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.String)).annotate({
          description:
            "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
          jsonSchemaExamples: [['NL', 'GB']],
        }),
      ),
      businessCategory: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
          jsonSchemaExamples: ['OTHER_MERCHANDISE'],
        }),
      ),
      mode: Schema.optionalKey(
        ModeSchema.annotate({
          description:
            'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const getV2ProfilesMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const getV2OnboardingMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityOnboardingStatusSchema),
})

export const postV2OnboardingMeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      organization: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the organization.',
              jsonSchemaExamples: ['Mollie B.V.'],
            }),
          ),
          address: Schema.optionalKey(
            AddressSchema.annotate({ description: 'The address of the organization.' }),
          ),
          registrationNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The registration number of the organization at their local chamber of commerce.',
              jsonSchemaExamples: ['30204462'],
            }),
          ),
          vatNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
              jsonSchemaExamples: ['NL815839091B01'],
            }),
          ),
          vatRegulation: Schema.optionalKey(OnboardingVatRegulationSchema),
        }),
      ),
      profile: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
              jsonSchemaExamples: ['Mollie'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
              jsonSchemaExamples: ['https://www.mollie.com'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
              jsonSchemaExamples: ['info@mollie.com'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: "The phone number associated with the profile's trade name or brand.",
              jsonSchemaExamples: ['+31208202070'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The products or services offered by the profile's website or application.",
              jsonSchemaExamples: ['Payment service provider'],
            }),
          ),
          businessCategory: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
              jsonSchemaExamples: ['MONEY_SERVICES'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getV2CapabilitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of items in this result set.',
        jsonSchemaExamples: [2],
      }),
      _embedded: Schema.Struct({ capabilities: Schema.Array(EntityCapabilitySchema) }),
      _links: Schema.Struct({ documentation: Schema.optionalKey(UrlSchema) }),
    }),
  ),
})

export const getV2ClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      _embedded: Schema.optionalKey(
        Schema.Struct({
          clients: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = ListEntityClientSchema
                const M1 = Schema.Struct({
                  _embedded: Schema.optionalKey(
                    Schema.Struct({
                      organization: Schema.optionalKey(EntityOrganizationSchema),
                      onboarding: Schema.optionalKey(EntityOnboardingStatusSchema),
                      capabilities: Schema.optionalKey(Schema.Array(EntityCapabilitySchema)),
                    }),
                  ),
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ).annotate({
              description:
                'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(ListLinksSchema),
    }),
  ),
})

export const getV2ClientsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: OrganizationTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = EntityClientSchema
      const M1 = Schema.Struct({
        _embedded: Schema.optionalKey(
          Schema.Struct({
            organization: Schema.optionalKey(EntityOrganizationSchema),
            onboarding: Schema.optionalKey(EntityOnboardingStatusSchema),
            capabilities: Schema.optionalKey(Schema.Array(EntityCapabilitySchema)),
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postV2ClientLinksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClientLinkRequestSchema),
  response: Schema.toStandardSchemaV1(ClientLinkResponseSchema),
})

export const getV2WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      eventTypes: Schema.optionalKey(WebhookEventTypesSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        webhooks: Schema.Array(ListEntityWebhookSchema).annotate({
          description: 'A list of webhooks.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2WebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'A name that identifies the webhook.',
        jsonSchemaExamples: ['Webhook #1'],
      }),
      url: Schema.String.annotate({
        description:
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        jsonSchemaExamples: ['https://mollie.com/'],
      }),
      eventTypes: Schema.Union([
        Schema.Array(WebhookEventTypesSchema).annotate({
          description:
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
        }),
        WebhookEventTypesSchema,
      ]),
      testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateWebhookSchema),
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityWebhookSchema),
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ testmode: Schema.optionalKey(OauthTestmodeSchema) }),
  ),
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A name that identifies the webhook.',
          jsonSchemaExamples: ['Webhook #1'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          jsonSchemaExamples: ['https://mollie.com/'],
        }),
      ),
      eventTypes: Schema.optionalKey(
        Schema.Union([
          Schema.Array(WebhookEventTypesSchema).annotate({
            description:
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          }),
          WebhookEventTypesSchema,
        ]),
      ),
      testmode: Schema.optionalKey(TestmodePatchSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityWebhookSchema),
})

export const postV2WebhooksWebhookIdPingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ testmode: Schema.optionalKey(OauthTestmodeSchema) }),
  ),
})

export const getV2EventsWebhookEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webhookEventId: WebhookEventTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityWebhookEventSchema),
})

export const getV2ConnectBalanceTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        connect_balance_transfers: Schema.Array(EntityBalanceTransferResponseSchema).annotate({
          description: 'A list of Connect balance transfers.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2ConnectBalanceTransfersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityBalanceTransferSchema),
  response: Schema.toStandardSchemaV1(EntityBalanceTransferResponseSchema),
})

export const getV2ConnectBalanceTransfersBalanceTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ balanceTransferId: ConnectBalanceTransferTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityBalanceTransferResponseSchema),
})

export const getV2PaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payments: Schema.optionalKey(
          Schema.Array(ListPaymentResponseSchema).annotate({
            description: 'An array of payment objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2PaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const getV2PaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.NullOr(Schema.String)),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const deleteV2PaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ testmode: Schema.optionalKey(TestmodeCreateSchema) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const patchV2PaymentsPaymentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(DescriptionSchema),
      redirectUrl: Schema.optionalKey(RedirectUrlSchema),
      cancelUrl: Schema.optionalKey(CancelUrlSchema),
      webhookUrl: Schema.optionalKey(WebhookUrlSchema),
      metadata: Schema.optionalKey(MetadataSchema),
      method: Schema.optionalKey(MethodRequestSchema),
      locale: Schema.optionalKey(Locale2Schema),
      dueDate: Schema.optionalKey(DueDateSchema),
      restrictPaymentMethodsToCountry: Schema.optionalKey(RestrictPaymentMethodsToCountrySchema),
      testmode: Schema.optionalKey(TestmodePatchSchema),
      issuer: Schema.optionalKey(IssuerSchema),
      billingAddress: Schema.optionalKey(BillingAddressSchema),
      shippingAddress: Schema.optionalKey(ShippingAddressSchema),
      billingEmail: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const postV2PaymentsPaymentIdReleaseAuthorizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.optionalKey(ProfileIdSchema),
      testmode: Schema.optionalKey(TestmodeCreateSchema),
    }),
  ),
})

export const getV2UnmatchedCreditTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        'unmatched-credit-transfers': Schema.Array(
          ListEntityUnmatchedCreditTransferSchema,
        ).annotate({ description: 'An array of unmatched credit transfer objects.' }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityUnmatchedCreditTransferSchema),
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UnmatchedCreditTransferMatchRequestSchema),
  response: Schema.toStandardSchemaV1(UnmatchedCreditTransferActionResponseSchema),
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UnmatchedCreditTransferActionResponseSchema),
})

export const postV2SessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SessionRequestSchema),
  response: Schema.toStandardSchemaV1(SessionResponseSchema),
})

export const getV2SessionsSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: SessionTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionResponseSchema),
})

export const getV2MethodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sequenceType: Schema.optionalKey(SequenceTypeSchema),
      locale: Schema.optionalKey(LocaleSchema),
      amount: Schema.optionalKey(AmountSchema),
      resource: Schema.optionalKey(MethodResourceParameterSchema),
      billingCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DE'] })),
      includeWallets: Schema.optionalKey(MethodIncludeWalletsParameterSchema),
      orderLineCategories: Schema.optionalKey(LineCategoriesSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      include: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of payment method objects in this result set.\nResults are **not** paginated.',
        jsonSchemaExamples: [5],
      }),
      _embedded: Schema.Struct({
        methods: Schema.Array(ListEntityMethodSchema).annotate({
          description:
            'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
        }),
      }),
      _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }),
    }),
  ),
})

export const getV2MethodsAllHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(LocaleSchema),
      amount: Schema.optionalKey(AmountSchema),
      include: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sequenceType: Schema.optionalKey(SequenceTypeSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The number of payment method objects in this result set. Results are **not** paginated.',
        jsonSchemaExamples: [5],
      }),
      _embedded: Schema.Struct({
        methods: Schema.Array(ListEntityMethodAllSchema).annotate({
          description:
            'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
        }),
      }),
      _links: Schema.Struct({ self: UrlSchema, documentation: UrlSchema }),
    }),
  ),
})

export const getV2MethodsMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ methodId: MethodIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(LocaleSchema),
      currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      include: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sequenceType: Schema.optionalKey(SequenceTypeSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityMethodGetSchema),
})

export const postV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityMethodGetSchema),
})

export const deleteV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
})

export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      contractId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
          jsonSchemaExamples: ['ideal'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([GiftcardSchema, VoucherSchema])),
})

export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
})

export const getV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(RefundTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        refunds: Schema.Array(ListRefundResponseSchema).annotate({
          description: 'An array of refund objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RefundRequestSchema),
  response: Schema.toStandardSchemaV1(RefundResponseSchema),
})

export const getV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RefundResponseSchema),
})

export const deleteV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
})

export const getV2RefundsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(RefundTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        refunds: Schema.Array(ListRefundResponseSchema).annotate({
          description: 'An array of refund objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2PaymentsPaymentIdChargebacksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(ChargebackTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        chargebacks: Schema.Array(ListEntityChargebackSchema).annotate({
          description: 'A list of chargeback objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2PaymentsPaymentIdChargebacksChargebackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityChargebackSchema),
})

export const getV2ChargebacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(ChargebackTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(Schema.NullOr(ProfileTokenSchema)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        chargebacks: Schema.Array(ListEntityChargebackSchema).annotate({
          description: 'A list of chargeback objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(CaptureTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        captures: Schema.Array(ListCaptureResponseSchema).annotate({
          description: 'An array of capture objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityCaptureSchema),
  response: Schema.toStandardSchemaV1(CaptureResponseSchema),
})

export const getV2PaymentsPaymentIdCapturesCaptureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CaptureResponseSchema),
})

export const postV2WalletsApplepaySessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      validationUrl: Schema.String.annotate({
        description:
          'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
        jsonSchemaExamples: [
          'https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession',
        ],
      }),
      domain: Schema.String.annotate({
        description:
          "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
        jsonSchemaExamples: ['pay.myshop.com'],
      }),
      profileId: Schema.optionalKey(
        Schema.NullOr(ProfileTokenSchema).annotate({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitySession2Schema),
})

export const getV2PaymentLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentLinkTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payment_links: Schema.optionalKey(
          Schema.Array(PaymentLinkResponseSchema).annotate({
            description: 'An array of payment link objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2PaymentLinksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      resource: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
          jsonSchemaExamples: ['payment-link'],
          readOnly: true,
        }),
      ),
      id: Schema.optionalKey(
        PaymentLinkTokenSchema.annotate({
          description:
            'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
          readOnly: true,
        }),
      ),
      mode: Schema.optionalKey(ModeSchema),
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
        jsonSchemaExamples: ['Chess Board'],
      }),
      amount: Schema.optionalKey(
        AmountNullableSchema.annotate({
          description:
            'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
        }),
      ),
      minimumAmount: Schema.optionalKey(
        AmountNullableSchema.annotate({
          description:
            'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
        }),
      ),
      archived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
          jsonSchemaExamples: [false],
          readOnly: true,
        }),
      ),
      redirectUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
          jsonSchemaExamples: ['https://webshop.example.org/payment-links/redirect/'],
        }),
      ),
      webhookUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          jsonSchemaExamples: ['https://webshop.example.org/payment-links/webhook/'],
        }),
      ),
      lines: Schema.optionalKey(
        Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        }),
      ),
      billingAddress: Schema.optionalKey(
        PaymentAddressSchema.annotate({
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        }),
      ),
      shippingAddress: Schema.optionalKey(
        PaymentAddressSchema.annotate({
          description:
            "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        }),
      ),
      profileId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          jsonSchemaExamples: ['pfl_QkEhN94Ba'],
        }),
      ),
      reusable: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description:
            'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
          jsonSchemaExamples: [false],
        }),
      ),
      createdAt: Schema.optionalKey(CreatedAtSchema),
      paidAt: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The date and time the payment link became paid, in ISO 8601 format.',
          jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
          readOnly: true,
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
          jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
        }),
      ),
      allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
      applicationFee: Schema.optionalKey(
        Schema.Struct({
          amount: AmountSchema.annotate({
            description:
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
          }),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            jsonSchemaExamples: ['Platform fee'],
          }),
        }).annotate({
          description:
            "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        }),
      ),
      sequenceType: Schema.optionalKey(
        PaymentLinkSequenceTypeSchema.annotate({
          description:
            'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
        }),
      ),
      customerId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
          jsonSchemaExamples: ['cst_XimFHuaEzd'],
        }),
      ),
      testmode: Schema.optionalKey(TestmodeCreateSchema),
      _links: Schema.optionalKey(
        Schema.Struct({
          self: UrlSchema,
          paymentLink: UrlSchema.annotate({
            description:
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
          }),
        }).annotate({
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const getV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const deleteV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
})

export const patchV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
          jsonSchemaExamples: ['Chess Board'],
        }),
      ),
      minimumAmount: Schema.optionalKey(
        AmountSchema.annotate({
          description:
            'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        }),
      ),
      archived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
          jsonSchemaExamples: [false],
        }),
      ),
      allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
      lines: Schema.optionalKey(
        Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        }),
      ),
      billingAddress: Schema.optionalKey(
        PaymentAddressSchema.annotate({
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        }),
      ),
      shippingAddress: Schema.optionalKey(
        PaymentAddressSchema.annotate({
          description:
            "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        }),
      ),
      testmode: Schema.optionalKey(TestmodePatchSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const getV2PaymentLinksPaymentLinkIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payments: Schema.optionalKey(
          Schema.Array(ListPaymentResponseSchema).annotate({
            description: 'An array of payment objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2TerminalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(TerminalTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        terminals: Schema.optionalKey(
          Schema.Array(ListEntityTerminalSchema).annotate({
            description: 'An array of terminal objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2TerminalsTerminalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ terminalId: TerminalTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityTerminalSchema),
})

export const getV2TerminalsPairingCodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      _embedded: Schema.optionalKey(
        Schema.Struct({
          'terminal-pairing-codes': Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(ListLinksSchema),
    }),
  ),
})

export const postV2TerminalsPairingCodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      profileId: Schema.String.annotate({
        description: 'The ID of the profile to pair the terminal with.',
        jsonSchemaExamples: ['pfl_jA9bC4DkFj3G'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPairingCodeSchema),
})

export const getV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPairingCodeSchema),
})

export const deleteV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPairingCodeSchema),
})

export const getV2PaymentsPaymentIdDisputesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      from: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      _embedded: Schema.optionalKey(
        Schema.Struct({ disputes: Schema.optionalKey(Schema.Array(EntityDisputeEmbeddedSchema)) }),
      ),
      _links: Schema.optionalKey(ListLinksSchema),
    }),
  ),
})

export const getV2DisputesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [10] }),
      ),
      status: Schema.optionalKey(DisputeStatusSchema),
      paymentId: Schema.optionalKey(PaymentTokenSchema),
      'sort[responseDueBefore]': Schema.optionalKey(DisputeSortResponseDueBeforeSchema),
      'sort[updatedAt]': Schema.optionalKey(DisputeSortUpdatedAtSchema),
      updatedSince: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ jsonSchemaExamples: ['2026-01-15T10:30:00Z'] }),
      ),
      cursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['opaque-cursor-value'] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      updatedUntil: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
          jsonSchemaExamples: ['2026-01-15T11:00:00Z'],
          readOnly: true,
        }),
      ),
      _embedded: Schema.optionalKey(
        Schema.Struct({
          disputes: Schema.optionalKey(
            Schema.Array(ListEntityDisputeSchema).annotate({
              description: 'An array of dispute objects.',
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(ListLinksSchema),
    }),
  ),
})

export const getV2DisputesDisputeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(DisputeEmbedSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityDisputeEmbeddedSchema),
})

export const getV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
      from: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'],
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [10] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      _embedded: Schema.optionalKey(
        Schema.Struct({
          disputeDefenses: Schema.optionalKey(
            Schema.Array(ListEntityDisputeDefenseSchema).annotate({
              description: 'An array of dispute defense objects.',
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(ListLinksSchema),
    }),
  ),
})

export const postV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ).annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateDefenseRequestSchema),
})

export const postV2DisputesDisputeIdResolutionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        ).annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ type: ResolutionTypeSchema })),
})

export const getV2DisputesDisputeIdDefensesDefenseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityDisputeDefenseSchema),
})

export const getV2FilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      purpose: Schema.optionalKey(FilePurposeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({ files: Schema.optionalKey(Schema.Array(ListEntityFileSchema)) }),
      ),
      count: Schema.optionalKey(ListCountSchema),
      _links: Schema.optionalKey(
        Schema.Struct({
          self: Schema.optionalKey(UrlSchema),
          documentation: Schema.optionalKey(UrlSchema),
        }),
      ),
    }),
  ),
})

export const postV2FilesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description:
          'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
        jsonSchemaExamples: ['shipping-receipt.pdf'],
      }),
      purpose: FilePurposeSchema,
      profileId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The identifier referring to the [profile](get-profile) this entity will belong to.',
          jsonSchemaExamples: ['pfl_5B8cwPMGnU'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityFileSchema),
})

export const getV2FilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ fileId: FileTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityFileSchema),
})

export const getV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        routes: Schema.Array(ListRouteGetResponseSchema).annotate({
          description: 'An array of route objects.',
        }),
      }),
      _links: Schema.Struct({
        self: Schema.optionalKey(
          UrlSchema.annotate({ description: 'The URL to the current set of items.' }),
        ),
        documentation: Schema.optionalKey(UrlSchema),
      }).annotate({
        description:
          'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
      }),
    }),
  ),
})

export const postV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RouteCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RouteCreateResponseSchema),
})

export const getV2PaymentsPaymentIdRoutesRouteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RouteGetResponseSchema),
})

export const getV2CustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(CustomerTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        customers: Schema.Array(ListCustomerResponseSchema).annotate({
          description: 'An array of customer objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2CustomersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityCustomerSchema),
  response: Schema.toStandardSchemaV1(CustomerResponseSchema),
})

export const getV2CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerResponseSchema),
})

export const deleteV2CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
})

export const patchV2CustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = EntityCustomerSchema
      const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(CustomerResponseSchema),
})

export const getV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payments: Schema.optionalKey(
          Schema.Array(ListPaymentResponseSchema).annotate({
            description: 'An array of payment objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentResponseSchema),
})

export const getV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(MandateTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      scopes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(MandateScopesSchema)),
        ),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        mandates: Schema.Array(ListMandateResponseSchema).annotate({
          description: 'An array of mandate objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MandateRequestSchema),
  response: Schema.toStandardSchemaV1(MandateResponseSchema),
})

export const getV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MandateResponseSchema),
})

export const deleteV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
})

export const getV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(SubscriptionTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        subscriptions: Schema.optionalKey(
          Schema.Array(ListSubscriptionResponseSchema).annotate({
            description: 'An array of subscription objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscriptionRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.optionalKey(
        AmountSchema.annotate({
          description: 'Update the amount for future payments of this subscription.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
          jsonSchemaExamples: ['Subscription of streaming channel'],
        }),
      ),
      interval: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
          description:
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          jsonSchemaExamples: ['1 months'],
        }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The start date of the subscription in `YYYY-MM-DD` format.',
          jsonSchemaExamples: ['2025-01-01'],
        }),
      ),
      times: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          jsonSchemaExamples: [6],
        }),
      ),
      metadata: Schema.optionalKey(
        MetadataSchema.annotate({
          description:
            'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        }),
      ),
      webhookUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
          jsonSchemaExamples: ['https://example.com/webhook'],
        }),
      ),
      mandateId: Schema.optionalKey(
        MandateTokenSchema.annotate({
          description: 'The mandate used for this subscription, if any.',
        }),
      ),
      testmode: Schema.optionalKey(TestmodePatchSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubscriptionResponseSchema),
})

export const getV2SubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      profileId: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        subscriptions: Schema.optionalKey(
          Schema.Array(ListSubscriptionResponseSchema).annotate({
            description: 'A list of subscription objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(PaymentTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      profileId: Schema.optionalKey(ProfileTokenSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payments: Schema.optionalKey(
          Schema.Array(ListPaymentResponseSchema).annotate({
            description: 'An array of payment objects.',
          }),
        ),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2SalesInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(ListCountSchema),
      _embedded: Schema.optionalKey(
        Schema.Struct({
          invoices: Schema.optionalKey(
            Schema.Array(ListSalesInvoiceResponseSchema).annotate({
              description:
                'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(ListLinksSchema.annotate({ readOnly: true, writeOnly: false })),
    }),
  ),
})

export const postV2SalesInvoicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalesInvoiceRequestSchema),
  response: Schema.toStandardSchemaV1(SalesInvoiceResponseSchema),
})

export const getV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SalesInvoiceResponseSchema),
})

export const deleteV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteValuesSalesInvoiceSchema),
})

export const patchV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = UpdateValuesSalesInvoiceSchema
      const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(SalesInvoiceResponseSchema),
})

export const getV2BusinessAccountsAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      iban: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['NL95MLLE1234567890'] }),
      ),
      from: Schema.optionalKey(BusinessAccountTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        businessAccounts: Schema.optionalKey(
          Schema.Array(ListBusinessAccountResponseSchema).annotate({
            description: 'An array of business account objects.',
          }),
        ),
      }),
    }),
  ),
})

export const postV2BusinessAccountsAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(Schema.String),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 80, {
          expected: 'a string of at most 80 characters',
        }),
      ).annotate({
        description: 'The name of the business account, as shown to the account holder.',
        jsonSchemaExamples: ['Main Checking Account'],
      }),
      currency: AccountCurrencySchema,
      testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessAccountResponseSchema),
})

export const getV2BusinessAccountsAccountsBusinessAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ businessAccountId: BusinessAccountTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessAccountResponseSchema),
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ businessAccountId: BusinessAccountTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
      processedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-02-01T00:00:00+00:00'] }),
      ),
      processedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-02-26T23:59:59+00:00'] }),
      ),
      from: Schema.optionalKey(BusinessAccountTransactionTokenSchema),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        transactions: Schema.optionalKey(
          Schema.Array(TransactionResponseSchema).annotate({
            description: 'An array of transaction objects.',
          }),
        ),
      }),
    }),
  ),
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        testmode: Schema.optionalKey(
          Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [false] }),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'idempotency-key': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
        ),
        'x-client-signed-at': Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(TransactionResponseSchema),
  })

export const postV2BusinessAccountsTransfersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-client-signature': Schema.String,
      'x-client-signed-at': Schema.String,
      'idempotency-key': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferRequestSchema),
  response: Schema.toStandardSchemaV1(TransferResponseSchema),
})

export const getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransferResponseSchema),
})

export const postV2BusinessAccountsPayeeVerificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerificationOfPayeeRequestSchema),
  response: Schema.toStandardSchemaV1(VerificationOfPayeeResponseSchema),
})

export const getV2BusinessAccountsDraftTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      status: Schema.optionalKey(DraftTransferStatusSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        draft_transfers: Schema.Array(DraftTransferResponseSchema).annotate({
          description: 'An array of draft transfer objects.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2BusinessAccountsDraftTransfersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateDraftTransferRequestSchema),
  response: Schema.toStandardSchemaV1(DraftTransferResponseSchema),
})

export const getV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ draftTransferId: DraftTransferTokenSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DraftTransferResponseSchema),
})

export const deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ draftTransferId: DraftTransferTokenSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
  response: Schema.toStandardSchemaV1(DraftTransferResponseSchema),
})

export const getV2PayoutsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      balanceId: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isPattern(/^bal_.+/))).annotate({
          jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
        }),
      ),
      from: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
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
                  Schema.isLessThanOrEqualTo(250),
                ),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [50] }),
      ),
      sort: Schema.optionalKey(SortingSchema),
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: ListCountSchema,
      _embedded: Schema.Struct({
        payouts: Schema.Array(ListEntityPayoutSchema).annotate({
          description:
            'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
        }),
      }),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2PayoutsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayoutRequestSchema),
  response: Schema.toStandardSchemaV1(EntityPayoutResponseSchema),
})

export const getV2PayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payoutId: Schema.String.annotate({ jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPayoutResponseSchema),
})

export const deleteV2PayoutsPayoutIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payoutId: Schema.String.annotate({ jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      testmode: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [false] }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
      ),
      'x-client-signed-at': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityPayoutResponseSchema),
})
