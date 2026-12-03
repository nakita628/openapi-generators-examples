import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const OauthGrantTypeSchema = Type.Union(
  [Type.Literal('authorization_code'), Type.Literal('refresh_token')],
  { ref: 'oauth-grant-type', examples: ['authorization_code'] },
)

export type OauthGrantType = Static<typeof OauthGrantTypeSchema>

export const OauthTokenTypeHintSchema = Type.Union(
  [Type.Literal('access_token'), Type.Literal('refresh_token')],
  { ref: 'oauth-token-type-hint', examples: ['access_token'] },
)

export type OauthTokenTypeHint = Static<typeof OauthTokenTypeHintSchema>

export const ListCountSchema = Type.Integer({
  ref: 'list-count',
  minimum: 0,
  maximum: 250,
  description:
    'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
  examples: [5],
})

export type ListCount = Static<typeof ListCountSchema>

export const BalanceTokenSchema = Type.String({
  ref: 'balanceToken',
  pattern: '^bal_.+$',
  examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
})

export type BalanceToken = Static<typeof BalanceTokenSchema>

export const ModeSchema = Type.Union([Type.Literal('live'), Type.Literal('test')], {
  ref: 'mode',
  description: 'Whether this entity was created in live mode or in test mode.',
  examples: ['live'],
  readOnly: true,
})

export type Mode = Static<typeof ModeSchema>

export const CreatedAtSchema = Type.String({
  ref: 'created-at',
  description:
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  examples: ['2024-03-20T09:13:37+00:00'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CurrenciesSchema = Type.Union(
  [
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('CHF'),
    Type.Literal('DKK'),
    Type.Literal('NOK'),
    Type.Literal('PLN'),
    Type.Literal('SEK'),
    Type.Literal('USD'),
    Type.Literal('CZK'),
    Type.Literal('HUF'),
    Type.Literal('AUD'),
    Type.Literal('CAD'),
    Type.Literal('RON'),
  ],
  { ref: 'currencies', examples: ['EUR'] },
)

export type Currencies = Static<typeof CurrenciesSchema>

export const BalanceStatusSchema = Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
  ref: 'balance-status',
  description: 'The status of the balance.',
  examples: ['active'],
})

export type BalanceStatus = Static<typeof BalanceStatusSchema>

export const BalanceTransferFrequencySchema = Type.Union(
  [
    Type.Literal('every-day'),
    Type.Literal('daily'),
    Type.Literal('every-monday'),
    Type.Literal('every-tuesday'),
    Type.Literal('every-wednesday'),
    Type.Literal('every-thursday'),
    Type.Literal('every-friday'),
    Type.Literal('monthly'),
    Type.Literal('revenue-day'),
    Type.Literal('never'),
  ],
  {
    ref: 'balance-transfer-frequency',
    description:
      'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
    examples: ['daily'],
  },
)

export type BalanceTransferFrequency = Static<typeof BalanceTransferFrequencySchema>

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description: 'A three-character ISO 4217 currency code.',
      examples: ['EUR'],
    }),
    value: Type.String({
      description: 'A string containing an exact monetary amount in the given currency.',
      examples: ['10.00'],
    }),
  },
  {
    ref: 'amount',
    description:
      'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  },
)

export type Amount = Static<typeof AmountSchema>

export const BalanceTransferDestinationTypeSchema = Type.Literal('bank-account', {
  ref: 'balance-transfer-destination-type',
  description:
    'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
  examples: ['bank-account'],
})

export type BalanceTransferDestinationType = Static<typeof BalanceTransferDestinationTypeSchema>

export const UrlSchema = Type.Object(
  {
    href: Type.String({ description: 'The actual URL string.', examples: ['https://...'] }),
    type: Type.String({
      description: 'The content type of the page or endpoint the URL points to.',
      examples: ['application/hal+json'],
    }),
  },
  {
    ref: 'url',
    description:
      'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  },
)

export type Url = Static<typeof UrlSchema>

export const EntityBalanceSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      examples: ['balance'],
      readOnly: true,
    }),
    id: BalanceTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    currency: CurrenciesSchema,
    description: Type.String({
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      examples: ['Balance description'],
      readOnly: true,
    }),
    status: BalanceStatusSchema,
    transferFrequency: Type.Optional(BalanceTransferFrequencySchema),
    transferThreshold: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    transferReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The transfer reference set to be included in all the transfers for this balance.',
          examples: ['RF12-3456-7890-1234'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    transferDestination: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(BalanceTransferDestinationTypeSchema),
            bankAccount: Type.Optional(
              Type.String({
                description:
                  'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
                examples: [123456],
              }),
            ),
            beneficiaryName: Type.Optional(
              Type.String({
                description:
                  'The full name of the beneficiary the balance amount is to be transferred to.',
                examples: ['John Doe'],
              }),
            ),
          },
          {
            description:
              'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    availableAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        }),
      ],
      { readOnly: true },
    ),
    pendingAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        }),
      ],
      { readOnly: true },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-balance' },
)

export type EntityBalance = Static<typeof EntityBalanceSchema>

export const UrlNullableSchema = Type.Union([
  Type.Object(
    {
      href: Type.Optional(
        Type.String({ description: 'The actual URL string.', examples: ['https://...'] }),
      ),
      type: Type.Optional(
        Type.String({
          description: 'The content type of the page or endpoint the URL points to.',
          examples: ['application/hal+json'],
        }),
      ),
    },
    {
      ref: 'url-nullable',
      description:
        'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
    },
  ),
  Type.Null(),
])

export type UrlNullable = Static<typeof UrlNullableSchema>

export const ListLinksSchema = Type.Object(
  {
    self: UrlSchema,
    previous: UrlNullableSchema,
    next: UrlNullableSchema,
    documentation: UrlSchema,
  },
  {
    ref: 'list-links',
    description:
      'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
  },
)

export type ListLinks = Static<typeof ListLinksSchema>

export const ErrorResponseSchema = Type.Object(
  {
    status: Type.Integer({
      minimum: 400,
      maximum: 599,
      description:
        'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
      examples: [404],
    }),
    title: Type.String({
      description:
        'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
      examples: ['Not Found'],
    }),
    detail: Type.String({
      description: 'A detailed human-readable description of the error that occurred.',
      examples: ['The resource does not exist'],
    }),
    field: Type.Optional(
      Type.String({
        description:
          'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
        examples: ['description'],
      }),
    ),
    _links: Type.Object({
      documentation: Type.Object(
        {
          href: Type.String({ examples: ['https://docs.mollie.com/errors'] }),
          type: Type.String({ examples: ['text/html'] }),
        },
        { description: 'The URL to the generic Mollie API error handling guide.' },
      ),
    }),
  },
  { ref: 'error-response', description: 'An error response object.' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const BalanceReportGroupingSchema = Type.Union(
  [Type.Literal('status-balances'), Type.Literal('transaction-categories')],
  { ref: 'balance-report-grouping', examples: ['status-balances'] },
)

export type BalanceReportGrouping = Static<typeof BalanceReportGroupingSchema>

export const PaymentMethodSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('alma'),
      Type.Literal('bacs'),
      Type.Literal('applepay'),
      Type.Literal('bancomatpay'),
      Type.Literal('bancontact'),
      Type.Literal('banktransfer'),
      Type.Literal('belfius'),
      Type.Literal('billie'),
      Type.Literal('billink'),
      Type.Literal('bizum'),
      Type.Literal('bitcoin'),
      Type.Literal('blik'),
      Type.Literal('creditcard'),
      Type.Literal('directdebit'),
      Type.Literal('eps'),
      Type.Literal('giftcard'),
      Type.Literal('giropay'),
      Type.Literal('googlepay'),
      Type.Literal('ideal'),
      Type.Literal('in3'),
      Type.Literal('inghomepay'),
      Type.Literal('kbc'),
      Type.Literal('klarnapaylater'),
      Type.Literal('klarnapaynow'),
      Type.Literal('klarnasliceit'),
      Type.Literal('klarna'),
      Type.Literal('mbway'),
      Type.Literal('mobilepay'),
      Type.Literal('multibanco'),
      Type.Literal('mybank'),
      Type.Literal('paybybank'),
      Type.Literal('paypal'),
      Type.Literal('paysafecard'),
      Type.Literal('przelewy24'),
      Type.Literal('riverty'),
      Type.Literal('satispay'),
      Type.Literal('podiumcadeaukaart'),
      Type.Literal('pointofsale'),
      Type.Literal('sofort'),
      Type.Literal('swish'),
      Type.Literal('trustly'),
      Type.Literal('twint'),
      Type.Literal('vipps'),
      Type.Literal('voucher'),
      Type.Literal('wero'),
    ],
    {
      ref: 'payment-method',
      description: 'The payment method, if applicable',
      examples: ['creditcard'],
    },
  ),
  Type.Null(),
])

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const BalanceCardIssuerSchema = Type.Union(
  [
    Type.Literal('amex'),
    Type.Literal('maestro'),
    Type.Literal('carte-bancaire'),
    Type.Literal('other'),
  ],
  { ref: 'balance-card-issuer', examples: ['amex'] },
)

export type BalanceCardIssuer = Static<typeof BalanceCardIssuerSchema>

export const BalanceCardAudienceSchema = Type.Union(
  [Type.Literal('corporate'), Type.Literal('other')],
  { ref: 'balance-card-audience', examples: ['other'] },
)

export type BalanceCardAudience = Static<typeof BalanceCardAudienceSchema>

export const BalanceCardRegionSchema = Type.Union(
  [
    Type.Literal('intra-eea'),
    Type.Literal('intra-eu'),
    Type.Literal('domestic'),
    Type.Literal('other'),
  ],
  { ref: 'balance-card-region', examples: ['domestic'] },
)

export type BalanceCardRegion = Static<typeof BalanceCardRegionSchema>

export const BalanceFeeTypeSchema = Type.Union(
  [
    Type.Literal('payment-fee'),
    Type.Literal('direct-debit-failure-fee'),
    Type.Literal('unauthorized-direct-debit-fee'),
    Type.Literal('bank-charged-direct-debit-failure-fee'),
    Type.Literal('partner-commission'),
    Type.Literal('application-fee'),
    Type.Literal('capture-fee'),
    Type.Literal('refund-fee'),
    Type.Literal('chargeback-fee'),
    Type.Literal('payment-notification-fee'),
    Type.Literal('transfer-notification-fee'),
    Type.Literal('payout-fee'),
    Type.Literal('fee-discount'),
    Type.Literal('fee-reimbursement'),
    Type.Literal('platform-volume-fee'),
    Type.Literal('platform-connected-organizations-fee'),
    Type.Literal('balance-charge-fee'),
    Type.Literal('3ds-authentication-attempt-fee'),
    Type.Literal('terminal-monthly-fee'),
    Type.Literal('acceptance-risk-fee'),
    Type.Literal('top-up-fee'),
    Type.Literal('payment-gateway-fee'),
    Type.Literal('mastercard-specialty-merchant-program-processing-fee'),
    Type.Literal('mastercard-specialty-merchant-program-registration-fee'),
    Type.Literal('visa-integrity-risk-program-processing-fee'),
    Type.Literal('visa-integrity-risk-program-registration-fee'),
    Type.Literal('minimum-invoice-amount-fee'),
  ],
  { ref: 'balance-fee-type', examples: ['payment-fee'] },
)

export type BalanceFeeType = Static<typeof BalanceFeeTypeSchema>

export const BalancePrepaymentPartTypeSchema = Type.Union(
  [
    Type.Literal('fee'),
    Type.Literal('fee-reimbursement'),
    Type.Literal('fee-discount'),
    Type.Literal('fee-vat'),
    Type.Literal('fee-rounding-compensation'),
  ],
  { ref: 'balance-prepayment-part-type', examples: ['fee'] },
)

export type BalancePrepaymentPartType = Static<typeof BalancePrepaymentPartTypeSchema>

export const BalanceTransactionTypeSchema = Type.Union(
  [
    Type.Literal('api-payment-rolling-reserve-release'),
    Type.Literal('application-fee'),
    Type.Literal('balance-charge-fee'),
    Type.Literal('balance-correction'),
    Type.Literal('balance-reserve'),
    Type.Literal('balance-reserve-return'),
    Type.Literal('balance-topup'),
    Type.Literal('bank-charged-failure-fee'),
    Type.Literal('canceled-transfer'),
    Type.Literal('capture'),
    Type.Literal('cash-collateral-issuance'),
    Type.Literal('cash-collateral-release'),
    Type.Literal('chargeback'),
    Type.Literal('chargeback-compensation'),
    Type.Literal('chargeback-reversal'),
    Type.Literal('failed-payment'),
    Type.Literal('failed-payment-fee'),
    Type.Literal('failed-platform-split-payment'),
    Type.Literal('failed-split-payment-compensation'),
    Type.Literal('fee-prepayment'),
    Type.Literal('held-rolling-reserve'),
    Type.Literal('incoming-transfer'),
    Type.Literal('invoice-compensation'),
    Type.Literal('invoice-rounding-compensation'),
    Type.Literal('loan'),
    Type.Literal('movement'),
    Type.Literal('outgoing-custom-amount-transfer'),
    Type.Literal('outgoing-transfer'),
    Type.Literal('payment'),
    Type.Literal('payment-fee'),
    Type.Literal('pending-rolling-reserve'),
    Type.Literal('platform-payment-chargeback'),
    Type.Literal('platform-payment-refund'),
    Type.Literal('post-payment-split-payment'),
    Type.Literal('refund'),
    Type.Literal('refund-compensation'),
    Type.Literal('released-rolling-reserve'),
    Type.Literal('repayment'),
    Type.Literal('returned-platform-payment-refund'),
    Type.Literal('returned-refund'),
    Type.Literal('returned-refund-compensation'),
    Type.Literal('returned-transfer'),
    Type.Literal('reversed-chargeback-compensation'),
    Type.Literal('reversed-platform-payment-chargeback'),
    Type.Literal('rolling-reserve-hold'),
    Type.Literal('rolling-reserve-release'),
    Type.Literal('split-payment'),
    Type.Literal('split-transaction'),
    Type.Literal('to-be-released-rolling-reserve'),
    Type.Literal('topup'),
  ],
  { ref: 'balance-transaction-type', examples: ['payment'] },
)

export type BalanceTransactionType = Static<typeof BalanceTransactionTypeSchema>

export const SubTotalsSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'Number of transactions of this type', examples: [50] }),
    ),
    method: Type.Optional(PaymentMethodSchema),
    cardIssuer: Type.Optional(Type.Union([BalanceCardIssuerSchema, Type.Null()])),
    cardAudience: Type.Optional(Type.Union([BalanceCardAudienceSchema, Type.Null()])),
    cardRegion: Type.Optional(Type.Union([BalanceCardRegionSchema, Type.Null()])),
    feeType: Type.Optional(Type.Union([BalanceFeeTypeSchema, Type.Null()])),
    prepaymentPartType: Type.Optional(Type.Union([BalancePrepaymentPartTypeSchema, Type.Null()])),
    transactionType: Type.Optional(Type.Union([BalanceTransactionTypeSchema, Type.Null()])),
  },
  { ref: 'sub-totals' },
)

export type SubTotals = Static<typeof SubTotalsSchema>

export const SubTotals2Schema = Type.Object(
  {
    'sub-totals': Type.Optional(Type.Union([Type.Array(SubTotalsSchema), Type.Null()])),
    count: Type.Optional(
      Type.Integer({ description: 'Number of transactions of this type', examples: [50] }),
    ),
    method: Type.Optional(PaymentMethodSchema),
    cardIssuer: Type.Optional(Type.Union([BalanceCardIssuerSchema, Type.Null()])),
    cardAudience: Type.Optional(Type.Union([BalanceCardAudienceSchema, Type.Null()])),
    cardRegion: Type.Optional(Type.Union([BalanceCardRegionSchema, Type.Null()])),
    feeType: Type.Optional(Type.Union([BalanceFeeTypeSchema, Type.Null()])),
    prepaymentPartType: Type.Optional(Type.Union([BalancePrepaymentPartTypeSchema, Type.Null()])),
    transactionType: Type.Optional(Type.Union([BalanceTransactionTypeSchema, Type.Null()])),
  },
  { ref: 'sub-totals-2' },
)

export type SubTotals2 = Static<typeof SubTotals2Schema>

export const SubGroupSchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    subtotals: Type.Optional(Type.Union([Type.Array(SubTotals2Schema), Type.Null()])),
  },
  { ref: 'sub-group' },
)

export type SubGroup = Static<typeof SubGroupSchema>

export const EntityBalanceReportSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
      examples: ['balance-report'],
      readOnly: true,
    }),
    balanceId: BalanceTokenSchema,
    timeZone: Type.String({
      description:
        'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
      examples: ['Europe/Amsterdam'],
    }),
    from: Type.String({
      description:
        "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
      examples: ['2025-03-31'],
    }),
    until: Type.String({
      description:
        "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
      examples: ['2025-03-31'],
    }),
    grouping: BalanceReportGroupingSchema,
    totals: Type.Object(
      {
        pendingBalance: Type.Optional(
          Type.Union([
            Type.Object(
              {
                open: Type.Optional(SubGroupSchema),
                close: Type.Optional(SubGroupSchema),
                pending: Type.Optional(SubGroupSchema),
                movedToAvailable: Type.Optional(SubGroupSchema),
              },
              {
                description:
                  'The pending balance. Only available if grouping is `status-balances`.',
              },
            ),
            Type.Null(),
          ]),
        ),
        availableBalance: Type.Optional(
          Type.Union([
            Type.Object(
              {
                open: Type.Optional(SubGroupSchema),
                movedFromPending: Type.Optional(SubGroupSchema),
                immediatelyAvailable: Type.Optional(SubGroupSchema),
                close: Type.Optional(SubGroupSchema),
              },
              {
                description:
                  'The available balance. Only available if grouping is `status-balances`.',
              },
            ),
            Type.Null(),
          ]),
        ),
        open: Type.Optional(
          Type.Object(
            { pending: Type.Optional(SubGroupSchema), available: Type.Optional(SubGroupSchema) },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        close: Type.Optional(
          Type.Object(
            { pending: Type.Optional(SubGroupSchema), available: Type.Optional(SubGroupSchema) },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        payments: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        refunds: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        chargebacks: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        capital: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        transfers: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        'fee-prepayments': Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        corrections: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
        topups: Type.Optional(
          Type.Object(
            {
              pending: Type.Optional(SubGroupSchema),
              movedToAvailable: Type.Optional(SubGroupSchema),
              immediatelyAvailable: Type.Optional(SubGroupSchema),
            },
            { description: 'Only available on `transaction-categories` grouping.' },
          ),
        ),
      },
      {
        description:
          "Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a\ntypical grouping looks like.\n\nIf grouping `status-balances` is chosen, the main grouping is as follows:\n\n* `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and `close` sub-group\n* `availableBalance` containing an `open`, `movedFromPending`, `immediatelyAvailable`, and `close` sub-group\n\nIf grouping `transaction-categories` is chosen, the main grouping is as follows:\n\n* `open` and `close` groups, each containing a `pending` and `available` sub-group\n* Transaction type groups such as `payments`, `refunds`, `chargebacks`, `capital`, `transfers`, `fee-prepayments`, `corrections`, `topups`\neach containing a `pending`, `movedToAvailable`, and\n`immediatelyAvailable` sub-group\n\nEach sub-group typically has:\n\n* An `amount` object containing the group's total amount\n* A `count` integer if relevant (for example, counting the number of refunds)\n* A `subtotals` array containing more sub-group objects if applicable",
      },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-balance-report' },
)

export type EntityBalanceReport = Static<typeof EntityBalanceReportSchema>

export const BalanceTransactionTokenSchema = Type.String({
  ref: 'balanceTransactionToken',
  pattern: '^baltr_.+$',
  examples: ['baltr_QM24QwzUWR4ev4Xfgyt29d'],
})

export type BalanceTransactionToken = Static<typeof BalanceTransactionTokenSchema>

export const AmountNullableSchema = Type.Union([
  Type.Object(
    {
      currency: Type.String({
        description: 'A three-character ISO 4217 currency code.',
        examples: ['EUR'],
      }),
      value: Type.String({
        description: 'A string containing an exact monetary amount in the given currency.',
        examples: ['10.00'],
      }),
    },
    {
      ref: 'amount-nullable',
      description:
        'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
    },
  ),
  Type.Null(),
])

export type AmountNullable = Static<typeof AmountNullableSchema>

export const PaymentTokenSchema = Type.String({
  ref: 'paymentToken',
  pattern: '^tr_.+$',
  examples: ['tr_5B8cwPMGnU'],
})

export type PaymentToken = Static<typeof PaymentTokenSchema>

export const CaptureTokenSchema = Type.String({
  ref: 'captureToken',
  pattern: '^cpt_.+$',
  examples: ['cpt_vytxeTZskVKR7C7WgdSP3d'],
})

export type CaptureToken = Static<typeof CaptureTokenSchema>

export const RefundTokenSchema = Type.String({
  ref: 'refundToken',
  pattern: '^re_.+$',
  examples: ['re_5B8cwPMGnU'],
})

export type RefundToken = Static<typeof RefundTokenSchema>

export const ChargebackTokenSchema = Type.String({
  ref: 'chargebackToken',
  pattern: '^chb_.+$',
  examples: ['chb_xFzwUN4ci8HAmSGUACS4J'],
})

export type ChargebackToken = Static<typeof ChargebackTokenSchema>

export const TransferTokenSchema = Type.String({
  ref: 'transferToken',
  pattern: '^trf_.+$',
  examples: ['trf_nyjwa2'],
})

export type TransferToken = Static<typeof TransferTokenSchema>

export const SettlementTokenSchema = Type.String({
  ref: 'settlementToken',
  pattern: '^stl_.+$',
  examples: ['stl_5B8cwPMGnU'],
})

export type SettlementToken = Static<typeof SettlementTokenSchema>

export const InvoiceTokenSchema = Type.String({
  ref: 'invoiceToken',
  pattern: '^inv_.+$',
  examples: ['inv_aHbjjdrUdm'],
})

export type InvoiceToken = Static<typeof InvoiceTokenSchema>

export const OrganizationTokenSchema = Type.String({
  ref: 'organizationToken',
  pattern: '^org_.+$',
  examples: ['org_1234567'],
})

export type OrganizationToken = Static<typeof OrganizationTokenSchema>

export const EntityBalanceTransactionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
      examples: ['balance-transaction'],
      readOnly: true,
    }),
    id: BalanceTransactionTokenSchema,
    type: BalanceTransactionTypeSchema,
    resultAmount: AmountSchema,
    initialAmount: AmountSchema,
    deductions: Type.Optional(AmountNullableSchema),
    deductionDetails: Type.Optional(
      Type.Union([
        Type.Object(
          {
            fees: Type.Optional(AmountNullableSchema),
            commissions: Type.Optional(AmountNullableSchema),
            repayments: Type.Optional(AmountNullableSchema),
            reservations: Type.Optional(AmountNullableSchema),
          },
          {
            description:
              'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
          },
        ),
        Type.Null(),
      ]),
    ),
    context: Type.Optional(
      Type.Union([
        Type.Object(
          {
            paymentId: Type.Optional(PaymentTokenSchema),
            paymentDescription: Type.Optional(Type.String({ examples: ['Payment Description'] })),
            captureId: Type.Optional(CaptureTokenSchema),
            captureDescription: Type.Optional(Type.String({ examples: ['Capture Description'] })),
            refundId: Type.Optional(RefundTokenSchema),
            refundDescription: Type.Optional(Type.String({ examples: ['Refund Description'] })),
            chargebackId: Type.Optional(ChargebackTokenSchema),
            chargebackDescription: Type.Optional(
              Type.String({ examples: ['Chargeback Description'] }),
            ),
            transferId: Type.Optional(TransferTokenSchema),
            settlementId: Type.Optional(SettlementTokenSchema),
            invoiceId: Type.Optional(InvoiceTokenSchema),
            payingOwner: Type.Optional(OrganizationTokenSchema),
            paymentOwner: Type.Optional(OrganizationTokenSchema),
            organizationId: Type.Optional(OrganizationTokenSchema),
            feeType: Type.Optional(Type.String({ examples: ['feeType'] })),
            feeId: Type.Optional(Type.String({ examples: ['feeId'] })),
          },
          {
            description:
              'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
          },
        ),
        Type.Null(),
      ]),
    ),
    createdAt: CreatedAtSchema,
  },
  { ref: 'entity-balance-transaction' },
)

export type EntityBalanceTransaction = Static<typeof EntityBalanceTransactionSchema>

export const ReportTypeSchema = Type.Literal('transaction-margin', {
  ref: 'report-type',
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  examples: ['transaction-margin'],
})

export type ReportType = Static<typeof ReportTypeSchema>

export const CreateReportRequestSchema = Type.Object(
  {
    reportType: ReportTypeSchema,
    fromDate: Type.String({
      format: 'date',
      description:
        "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
      examples: ['2026-08-01'],
    }),
    untilDate: Type.String({
      format: 'date',
      description:
        'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
      examples: ['2026-08-31'],
    }),
  },
  {
    ref: 'create-report-request',
    description: 'Generate a transaction margin report for your organization over a date range.',
  },
)

export type CreateReportRequest = Static<typeof CreateReportRequestSchema>

export const ReportTokenSchema = Type.String({
  ref: 'reportToken',
  pattern: '^rpt_.+$',
  examples: ['rpt_XRAG3v9EUyCDcX99pJ2Vc'],
})

export type ReportToken = Static<typeof ReportTokenSchema>

export const ReportStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('failed')],
  {
    ref: 'report-status',
    description: "The report's current status.",
    examples: ['completed'],
    readOnly: true,
  },
)

export type ReportStatus = Static<typeof ReportStatusSchema>

export const ReportTypeResponseSchema = Type.Literal('transaction-margin', {
  ref: 'report-type-response',
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  examples: ['transaction-margin'],
})

export type ReportTypeResponse = Static<typeof ReportTypeResponseSchema>

export const CreateReportResponseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      examples: ['report'],
      readOnly: true,
    }),
    id: Type.Intersect(
      [
        ReportTokenSchema,
        Type.Any({
          description:
            'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        }),
      ],
      { readOnly: true },
    ),
    reportType: ReportTypeResponseSchema,
    fromDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of the report period. Only present for date-range report types.',
        examples: ['2026-08-01'],
        readOnly: true,
      }),
    ),
    untilDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The end date of the report period. Only present for date-range report types.',
        examples: ['2026-08-31'],
        readOnly: true,
      }),
    ),
    status: ReportStatusSchema,
    createdAt: CreatedAtSchema,
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'create-report-response' },
)

export type CreateReportResponse = Static<typeof CreateReportResponseSchema>

export const ReportStatusReasonCodeSchema = Type.Union(
  [
    Type.Literal('generation-failed'),
    Type.Literal('validation-failed'),
    Type.Literal('empty-report'),
  ],
  {
    ref: 'report-status-reason-code',
    description: 'A machine-readable code for the failure reason.',
    examples: ['generation-failed'],
    readOnly: true,
  },
)

export type ReportStatusReasonCode = Static<typeof ReportStatusReasonCodeSchema>

export const ReportStatusReasonSchema = Type.Object(
  {
    code: ReportStatusReasonCodeSchema,
    message: Type.String({
      description: 'A human-readable explanation of why the report failed.',
      examples: [
        'An error occurred while generating the report. Please try again or contact support if the issue persists.',
      ],
    }),
  },
  {
    ref: 'report-status-reason',
    description: 'Present when `status` is `failed`. Explains what went wrong.',
    readOnly: true,
  },
)

export type ReportStatusReason = Static<typeof ReportStatusReasonSchema>

export const EntityReportSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      examples: ['report'],
      readOnly: true,
    }),
    id: Type.Intersect(
      [
        ReportTokenSchema,
        Type.Any({
          description:
            'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        }),
      ],
      { readOnly: true },
    ),
    reportType: ReportTypeResponseSchema,
    fromDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The start date of the report period. Only present for date-range report types.',
        examples: ['2026-08-01'],
        readOnly: true,
      }),
    ),
    untilDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The end date of the report period. Only present for date-range report types.',
        examples: ['2026-08-31'],
        readOnly: true,
      }),
    ),
    status: ReportStatusSchema,
    statusReason: Type.Optional(ReportStatusReasonSchema),
    createdAt: CreatedAtSchema,
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
        examples: ['2026-09-01T09:01:12+00:00'],
        readOnly: true,
      }),
    ),
    failedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
        examples: ['2026-09-01T09:03:00+00:00'],
        readOnly: true,
      }),
    ),
    downloadExpiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
        examples: ['2026-09-01T09:16:12+00:00'],
        readOnly: true,
      }),
    ),
    _links: Type.Object(
      {
        self: UrlSchema,
        download: Type.Optional(
          Type.Intersect([
            UrlSchema,
            Type.Any({
              description:
                'A time-limited, pre-signed download link for the report file. Only present when `status` is\n`completed`.',
            }),
          ]),
        ),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-report' },
)

export type EntityReport = Static<typeof EntityReportSchema>

export const SettlementStatusSchema = Type.Union(
  [
    Type.Literal('open'),
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('processing-at-bank'),
    Type.Literal('paidout'),
    Type.Literal('failed'),
  ],
  { ref: 'settlement-status', description: 'The status of the settlement.', examples: ['paidout'] },
)

export type SettlementStatus = Static<typeof SettlementStatusSchema>

export const SettlementMethodSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('alma'),
      Type.Literal('applicationfee'),
      Type.Literal('authorizationreversal'),
      Type.Literal('bacs'),
      Type.Literal('bancomatpay'),
      Type.Literal('bancontact'),
      Type.Literal('banktransfer'),
      Type.Literal('belfius'),
      Type.Literal('billie'),
      Type.Literal('billink'),
      Type.Literal('bitcoin'),
      Type.Literal('bizum'),
      Type.Literal('blik'),
      Type.Literal('capture'),
      Type.Literal('chargeback'),
      Type.Literal('creditcard'),
      Type.Literal('directdebit'),
      Type.Literal('eps'),
      Type.Literal('giftcard'),
      Type.Literal('giropay'),
      Type.Literal('ideal'),
      Type.Literal('in3'),
      Type.Literal('inghomepay'),
      Type.Literal('kbc'),
      Type.Literal('kickback'),
      Type.Literal('klarna'),
      Type.Literal('klarnapaylater'),
      Type.Literal('klarnapaynow'),
      Type.Literal('klarnasliceit'),
      Type.Literal('mbway'),
      Type.Literal('mobilepay'),
      Type.Literal('multibanco'),
      Type.Literal('mybank'),
      Type.Literal('paybybank'),
      Type.Literal('paypal'),
      Type.Literal('paysafecard'),
      Type.Literal('podiumcadeaukaart'),
      Type.Literal('pointofsale'),
      Type.Literal('przelewy24'),
      Type.Literal('refund'),
      Type.Literal('riverty'),
      Type.Literal('rollingreserve'),
      Type.Literal('satispay'),
      Type.Literal('shiftedfee'),
      Type.Literal('sofort'),
      Type.Literal('swish'),
      Type.Literal('trustly'),
      Type.Literal('twint'),
      Type.Literal('vipps'),
      Type.Literal('voucher'),
      Type.Literal('wero'),
    ],
    {
      ref: 'settlement-method',
      description:
        'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
      examples: ['creditcard'],
    },
  ),
  Type.Null(),
])

export type SettlementMethod = Static<typeof SettlementMethodSchema>

export const EntitySettlementBaseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
      examples: ['settlement'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The identifier uniquely referring to this settlement.',
      examples: ['stl_5B8cwPMGnU'],
      readOnly: true,
    }),
    createdAt: Type.Optional(CreatedAtSchema),
    reference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
          examples: ['07049691.2406.01'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    settledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
          examples: ['2025-03-31T12:54:39+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    status: SettlementStatusSchema,
    amount: Type.Intersect(
      [AmountSchema, Type.Any({ description: 'The total amount of the settlement.' })],
      { readOnly: true },
    ),
    balanceId: BalanceTokenSchema,
    invoiceId: Type.Optional(Type.Union([InvoiceTokenSchema, Type.Null()])),
    periods: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(
          Type.String(),
          Type.Object({
            costs: Type.Optional(
              Type.Array(
                Type.Object({
                  description: Type.String({
                    description: 'A description of the cost subtotal',
                    examples: ['Credit card - Visa debit consumer domestic'],
                  }),
                  method: SettlementMethodSchema,
                  count: Type.Integer({ description: 'The number of fees', examples: [10] }),
                  rate: Type.Object(
                    {
                      fixed: AmountNullableSchema,
                      percentage: Type.Union([Type.String({ examples: ['2.5'] }), Type.Null()]),
                    },
                    {
                      description:
                        'The service rates, further divided into `fixed` and `percentage` costs.\n\nFor pass-through fees, which are charged by an external party rather than at an agreed Mollie\nrate, both `fixed` and `percentage` are `null`.',
                    },
                  ),
                  amountNet: AmountSchema,
                  amountVat: AmountNullableSchema,
                  amountGross: AmountSchema,
                }),
                {
                  description:
                    'An array of cost objects, describing the fees withheld for each payment method during this period.',
                },
              ),
            ),
            revenue: Type.Optional(
              Type.Array(
                Type.Object({
                  description: Type.String({
                    description: 'A description of the revenue subtotal',
                    examples: ['Credit card'],
                  }),
                  method: SettlementMethodSchema,
                  count: Type.Integer({ description: 'The number of payments', examples: [10] }),
                  amountNet: AmountSchema,
                  amountVat: AmountNullableSchema,
                  amountGross: AmountSchema,
                }),
                {
                  description:
                    'An array of revenue objects containing the total revenue for each payment method during this period.',
                },
              ),
            ),
            invoiceId: Type.Optional(Type.Union([InvoiceTokenSchema, Type.Null()])),
            invoiceReference: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The invoice reference, if the invoice has been created already.',
                  examples: ['MOLR2021.0001399669'],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
        {
          description:
            'For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These\ntransactions are grouped into \'period\' objects — one for each calendar month.\n\nFor example, if a settlement includes funds from 15 April until 4 May, it will include two period objects. One for\nall transactions processed between 15 April and 30 April, and one for all transactions between 1 May and 4 May.\n\nPeriod objects are grouped by year, and then by month. So in the above example, the full `periods` collection will\nlook as follows: `{"2024": {"04": {...}, "05": {...}}}`. The year and month in this documentation are referred as `<year>` and `<month>`.\n\nThe example response should give a good idea of what this looks like in practise.',
          readOnly: true,
        },
      ),
    ),
    _links: Type.Object(
      {},
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-settlement-base' },
)

export type EntitySettlementBase = Static<typeof EntitySettlementBaseSchema>

export const SettlementIdSchema = SettlementTokenSchema

export type SettlementId = Static<typeof SettlementIdSchema>

export const SettlementLinksSchema = Type.Object(
  {
    self: UrlSchema,
    payments: Type.Optional(UrlSchema),
    captures: Type.Optional(UrlSchema),
    refunds: Type.Optional(UrlSchema),
    chargebacks: Type.Optional(UrlSchema),
    invoice: Type.Optional(UrlNullableSchema),
    documentation: Type.Optional(UrlSchema),
  },
  {
    ref: 'settlement-links',
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  },
)

export type SettlementLinks = Static<typeof SettlementLinksSchema>

export const EntitySettlementSchema = Type.Intersect(
  [
    EntitySettlementBaseSchema,
    Type.Object({
      id: Type.Optional(SettlementIdSchema),
      _links: Type.Optional(SettlementLinksSchema),
    }),
  ],
  { ref: 'entity-settlement' },
)

export type EntitySettlement = Static<typeof EntitySettlementSchema>

export const OpenSettlementIdSchema = Type.Literal('open', {
  ref: 'open-settlement-id',
  examples: ['open'],
  readOnly: true,
})

export type OpenSettlementId = Static<typeof OpenSettlementIdSchema>

export const SettlementConvenienceLinksSchema = Type.Object(
  { self: UrlSchema, documentation: Type.Optional(UrlSchema) },
  {
    ref: 'settlement-convenience-links',
    description:
      "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
    readOnly: true,
  },
)

export type SettlementConvenienceLinks = Static<typeof SettlementConvenienceLinksSchema>

export const NextSettlementIdSchema = Type.Literal('next', {
  ref: 'next-settlement-id',
  examples: ['next'],
  readOnly: true,
})

export type NextSettlementId = Static<typeof NextSettlementIdSchema>

export const SortingSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'sorting',
  examples: ['desc'],
})

export type Sorting = Static<typeof SortingSchema>

export const ProfileTokenSchema = Type.String({
  ref: 'profileToken',
  pattern: '^pfl_.+$',
  description:
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  examples: ['pfl_5B8cwPMGnU'],
})

export type ProfileToken = Static<typeof ProfileTokenSchema>

export const PaymentLineTypeSchema = Type.Union(
  [
    Type.Literal('physical'),
    Type.Literal('digital'),
    Type.Literal('shipping_fee'),
    Type.Literal('discount'),
    Type.Literal('store_credit'),
    Type.Literal('gift_card'),
    Type.Literal('surcharge'),
    Type.Literal('tip'),
  ],
  {
    ref: 'payment-line-type',
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    examples: ['physical'],
  },
)

export type PaymentLineType = Static<typeof PaymentLineTypeSchema>

export const LineCategoriesSchema = Type.Union(
  [
    Type.Literal('eco'),
    Type.Literal('gift'),
    Type.Literal('meal'),
    Type.Literal('sport_culture'),
    Type.Literal('additional'),
    Type.Literal('consume'),
  ],
  { ref: 'line-categories', examples: ['eco'] },
)

export type LineCategories = Static<typeof LineCategoriesSchema>

export const PaymentLineItemSchema = Type.Object(
  {
    type: Type.Optional(PaymentLineTypeSchema),
    description: Type.String({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    quantityUnit: Type.Optional(
      Type.String({
        description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
        examples: ['pcs'],
      }),
    ),
    unitPrice: AmountSchema,
    discountAmount: Type.Optional(AmountSchema),
    totalAmount: AmountSchema,
    vatRate: Type.Optional(
      Type.String({
        description:
          'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
        examples: ['21.00'],
      }),
    ),
    vatAmount: Type.Optional(AmountSchema),
    sku: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'The SKU, EAN, ISBN or UPC of the product sold.',
        examples: ['9780241661628'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(LineCategoriesSchema, {
        description:
          'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
        examples: [['meal', 'eco']],
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to an image of the product sold.',
        examples: ['https://...'],
      }),
    ),
    productUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to the product page in your web shop of the product sold.',
        examples: ['https://...'],
      }),
    ),
  },
  { ref: 'payment-line-item' },
)

export type PaymentLineItem = Static<typeof PaymentLineItemSchema>

export const RecurringLineItemSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A description of the recurring item. If not present, the main description of the item will be used.',
        examples: ['Gym subscription'],
      }),
    ),
    interval: Type.String({
      pattern: '^(\\d+) (days?|weeks?|months?)$',
      description:
        'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['12 months'],
    }),
    amount: Type.Optional(AmountSchema),
    times: Type.Optional(
      Type.Integer({
        description:
          'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
        examples: [1],
      }),
    ),
    startDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
          examples: ['2024-12-12'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'recurring-line-item' },
)

export type RecurringLineItem = Static<typeof RecurringLineItemSchema>

export const PaymentAddressSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'The title of the person, for example *Mr.* or *Mrs.*.',
        examples: ['Mr.'],
      }),
    ),
    givenName: Type.Optional(
      Type.String({
        description:
          'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['Piet'],
      }),
    ),
    familyName: Type.Optional(
      Type.String({
        description:
          'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['Mondriaan'],
      }),
    ),
    organizationName: Type.Optional(
      Type.String({
        description: 'The name of the organization, in case the addressee is an organization.',
        examples: ['Mollie B.V.'],
      }),
    ),
    streetAndNumber: Type.Optional(
      Type.String({
        description:
          'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['Keizersgracht 126'],
      }),
    ),
    streetAdditional: Type.Optional(
      Type.String({
        description: 'Any additional addressing details, for example an apartment number.',
        examples: ['Apt. 1'],
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['1234AB'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        examples: ['piet@example.org'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description:
          'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
        examples: [31208202070],
      }),
    ),
    city: Type.Optional(
      Type.String({
        description:
          'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['Amsterdam'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The top-level administrative subdivision of the country. For example: Noord-Holland.',
        examples: ['Noord-Holland'],
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
        examples: ['NL'],
      }),
    ),
  },
  { ref: 'payment-address' },
)

export type PaymentAddress = Static<typeof PaymentAddressSchema>

export const LocaleSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('ca_ES'),
      Type.Literal('cs_CZ'),
      Type.Literal('da_DK'),
      Type.Literal('de_AT'),
      Type.Literal('de_CH'),
      Type.Literal('de_DE'),
      Type.Literal('de_LU'),
      Type.Literal('el_GR'),
      Type.Literal('en_BE'),
      Type.Literal('en_GB'),
      Type.Literal('en_NL'),
      Type.Literal('en_US'),
      Type.Literal('es_ES'),
      Type.Literal('fi_FI'),
      Type.Literal('fr_BE'),
      Type.Literal('fr_FR'),
      Type.Literal('fr_LU'),
      Type.Literal('hu_HU'),
      Type.Literal('is_IS'),
      Type.Literal('it_IT'),
      Type.Literal('lt_LT'),
      Type.Literal('lv_LV'),
      Type.Literal('nb_NO'),
      Type.Literal('nl_BE'),
      Type.Literal('nl_NL'),
      Type.Literal('pl_PL'),
      Type.Literal('pt_PT'),
      Type.Literal('sk_SK'),
      Type.Literal('sl_SI'),
      Type.Literal('sv_SE'),
      Type.Literal('tr_TR'),
    ],
    {
      ref: 'locale',
      description: 'Sets the language for customer-facing content and communications.',
      examples: ['en_US'],
    },
  ),
  Type.Null(),
])

export type Locale = Static<typeof LocaleSchema>

export const MetadataSchema = Type.Union(
  [Type.String(), Type.Number(), Type.Object({}), Type.Array(Type.String()), Type.Null()],
  {
    ref: 'metadata',
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const CaptureModeSchema = Type.Union([
  Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
    ref: 'capture-mode',
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    examples: ['manual'],
  }),
  Type.Null(),
])

export type CaptureMode = Static<typeof CaptureModeSchema>

export const RouteTokenSchema = Type.String({
  ref: 'routeToken',
  pattern: '^rt_.+$',
  examples: ['rt_5B8cwPMGnU'],
})

export type RouteToken = Static<typeof RouteTokenSchema>

export const RouteDestinationTypeSchema = Type.Literal('organization', {
  ref: 'route-destination-type',
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
  examples: ['organization'],
})

export type RouteDestinationType = Static<typeof RouteDestinationTypeSchema>

export const EntityPaymentRouteSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    }),
    id: RouteTokenSchema,
    mode: ModeSchema,
    amount: AmountSchema,
    destination: Type.Object(
      { type: RouteDestinationTypeSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of this portion of the payment.' },
    ),
    createdAt: Type.String({
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      examples: ['2024-12-12T10:00:00+00:00'],
      readOnly: true,
    }),
    releaseDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
          examples: ['2024-12-12'],
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-payment-route' },
)

export type EntityPaymentRoute = Static<typeof EntityPaymentRouteSchema>

export const SequenceTypeSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first'), Type.Literal('recurring')],
  { ref: 'sequence-type', examples: ['oneoff'] },
)

export type SequenceType = Static<typeof SequenceTypeSchema>

export const SubscriptionTokenSchema = Type.String({
  ref: 'subscriptionToken',
  pattern: '^sub_.+$',
  examples: ['sub_5B8cwPMGnU'],
})

export type SubscriptionToken = Static<typeof SubscriptionTokenSchema>

export const MandateTokenSchema = Type.String({
  ref: 'mandateToken',
  pattern: '^mdt_.+$',
  examples: ['mdt_5B8cwPMGnU'],
})

export type MandateToken = Static<typeof MandateTokenSchema>

export const CustomerTokenSchema = Type.String({
  ref: 'customerToken',
  pattern: '^cst_.+$',
  examples: ['cst_5B8cwPMGnU'],
})

export type CustomerToken = Static<typeof CustomerTokenSchema>

export const OrderTokenSchema = Type.String({
  ref: 'orderToken',
  pattern: '^ord_.+$',
  examples: ['ord_5B8cwPMGnU'],
})

export type OrderToken = Static<typeof OrderTokenSchema>

export const PaymentStatusSchema = Type.Union(
  [
    Type.Literal('open'),
    Type.Literal('pending'),
    Type.Literal('authorized'),
    Type.Literal('paid'),
    Type.Literal('canceled'),
    Type.Literal('expired'),
    Type.Literal('failed'),
  ],
  {
    ref: 'payment-status',
    description:
      "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
    examples: ['open'],
    readOnly: true,
  },
)

export type PaymentStatus = Static<typeof PaymentStatusSchema>

export const StatusReasonCardSchemeSchema = Type.Union(
  [
    Type.Literal('approved_or_completed_successfully'),
    Type.Literal('refer_to_card_issuer'),
    Type.Literal('invalid_merchant'),
    Type.Literal('capture_card'),
    Type.Literal('do_not_honor'),
    Type.Literal('error'),
    Type.Literal('partial_approval'),
    Type.Literal('invalid_transaction'),
    Type.Literal('invalid_amount'),
    Type.Literal('invalid_issuer'),
    Type.Literal('lost_card'),
    Type.Literal('stolen_card'),
    Type.Literal('insufficient_funds'),
    Type.Literal('expired_card'),
    Type.Literal('invalid_pin'),
    Type.Literal('transaction_not_permitted_to_cardholder'),
    Type.Literal('transaction_not_allowed_at_terminal'),
    Type.Literal('exceeds_withdrawal_amount_limit'),
    Type.Literal('restricted_card'),
    Type.Literal('security_violation'),
    Type.Literal('exceeds_withdrawal_count_limit'),
    Type.Literal('allowable_number_of_pin_tries_exceeded'),
    Type.Literal('no_reason_to_decline'),
    Type.Literal('cannot_verify_pin'),
    Type.Literal('issuer_unavailable'),
    Type.Literal('unable_to_route_transaction'),
    Type.Literal('duplicate_transaction'),
    Type.Literal('system_malfunction'),
    Type.Literal('honor_with_id'),
    Type.Literal('invalid_card_number'),
    Type.Literal('format_error'),
    Type.Literal('contact_card_issuer'),
    Type.Literal('pin_not_changed'),
    Type.Literal('invalid_nonexistent_to_account_specified'),
    Type.Literal('invalid_nonexistent_from_account_specified'),
    Type.Literal('invalid_nonexistent_account_specified'),
    Type.Literal('lifecycle_related'),
    Type.Literal('domestic_debit_transaction_not_allowed'),
    Type.Literal('policy_related'),
    Type.Literal('fraud_security_related'),
    Type.Literal('invalid_authorization_life_cycle'),
    Type.Literal('purchase_amount_only_no_cash_back_allowed'),
    Type.Literal('cryptographic_failure'),
    Type.Literal('unacceptable_pin'),
    Type.Literal('refer_to_card_issuer_special_condition'),
    Type.Literal('pick_up_card_special_condition'),
    Type.Literal('vip_approval'),
    Type.Literal('invalid_account_number'),
    Type.Literal('re_enter_transaction'),
    Type.Literal('no_action_taken'),
    Type.Literal('unable_to_locate_record'),
    Type.Literal('file_temporarily_unavailable'),
    Type.Literal('no_credit_account'),
    Type.Literal('closed_account'),
    Type.Literal('no_checking_account'),
    Type.Literal('no_savings_account'),
    Type.Literal('suspected_fraud'),
    Type.Literal('transaction_does_not_fulfill_aml_requirement'),
    Type.Literal('pin_data_required'),
    Type.Literal('unable_to_locate_previous_message'),
    Type.Literal('previous_message_located_inconsistent_data'),
    Type.Literal('blocked_first_used'),
    Type.Literal('transaction_reversed'),
    Type.Literal('credit_issuer_unavailable'),
    Type.Literal('pin_cryptographic_error_found'),
    Type.Literal('negative_online_cam_result'),
    Type.Literal('violation_of_law'),
    Type.Literal('force_stip'),
    Type.Literal('cash_service_not_available'),
    Type.Literal('cashback_request_exceeds_issuer_limit'),
    Type.Literal('decline_for_cvv2_failure'),
    Type.Literal('transaction_amount_exceeds_pre_authorized_amount'),
    Type.Literal('invalid_biller_information'),
    Type.Literal('pin_change_unblock_request_declined'),
    Type.Literal('unsafe_pin'),
    Type.Literal('card_authentication_failed'),
    Type.Literal('stop_payment_order'),
    Type.Literal('revocation_of_authorization'),
    Type.Literal('revocation_of_all_authorizations'),
    Type.Literal('forward_to_issuer_xa'),
    Type.Literal('forward_to_issuer_xd'),
    Type.Literal('unable_to_go_online'),
    Type.Literal('additional_customer_authentication_required'),
  ],
  { ref: 'status-reason-card-scheme' },
)

export type StatusReasonCardScheme = Static<typeof StatusReasonCardSchemeSchema>

export const StatusReasonMerchantSchema = Type.Union(
  [
    Type.Literal('merchant_id_not_found'),
    Type.Literal('merchant_account_closed'),
    Type.Literal('terminal_id_not_found'),
    Type.Literal('terminal_closed'),
    Type.Literal('invalid_category_code'),
    Type.Literal('invalid_currency'),
    Type.Literal('missing_cvv2_cvc2'),
    Type.Literal('cvv2_not_allowed'),
    Type.Literal('merchant_not_registered_vbv'),
    Type.Literal('merchant_not_registered_for_amex'),
    Type.Literal('transaction_not_permitted_at_terminal'),
    Type.Literal('agreement_terminal_not_related'),
    Type.Literal('invalid_processor_id'),
    Type.Literal('invalid_merchant_data'),
    Type.Literal('sub_merchant_account_closed'),
  ],
  { ref: 'status-reason-merchant' },
)

export type StatusReasonMerchant = Static<typeof StatusReasonMerchantSchema>

export const StatusReasonTerminalSchema = Type.Union(
  [Type.Literal('terminal_busy'), Type.Literal('terminal_unreachable')],
  { ref: 'status-reason-terminal' },
)

export type StatusReasonTerminal = Static<typeof StatusReasonTerminalSchema>

export const StatusReasonVoucherSchema = Type.Union(
  [
    Type.Literal('service_failed'),
    Type.Literal('invalid_operation'),
    Type.Literal('authorization_error'),
    Type.Literal('login_failed_without_reason'),
    Type.Literal('invalid_retailer'),
    Type.Literal('refer_to_card_issuer'),
    Type.Literal('card_does_not_exist'),
    Type.Literal('expired_card'),
    Type.Literal('card_is_blocked'),
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_card_id'),
    Type.Literal('card_is_transferred'),
    Type.Literal('card_is_not_active'),
    Type.Literal('incorrect_purchase_value'),
    Type.Literal('card_not_available'),
    Type.Literal('wrong_currency'),
    Type.Literal('login_failed_unknown_user'),
    Type.Literal('login_failed_invalid_password'),
    Type.Literal('invalid_pin'),
    Type.Literal('invalid_ean_code'),
  ],
  { ref: 'status-reason-voucher' },
)

export type StatusReasonVoucher = Static<typeof StatusReasonVoucherSchema>

export const StatusReasonCardSchemeResponseSchema = Type.Union(
  [
    Type.Literal('approved_or_completed_successfully'),
    Type.Literal('refer_to_card_issuer'),
    Type.Literal('invalid_merchant'),
    Type.Literal('capture_card'),
    Type.Literal('do_not_honor'),
    Type.Literal('error'),
    Type.Literal('partial_approval'),
    Type.Literal('invalid_transaction'),
    Type.Literal('invalid_amount'),
    Type.Literal('invalid_issuer'),
    Type.Literal('lost_card'),
    Type.Literal('stolen_card'),
    Type.Literal('insufficient_funds'),
    Type.Literal('expired_card'),
    Type.Literal('invalid_pin'),
    Type.Literal('transaction_not_permitted_to_cardholder'),
    Type.Literal('transaction_not_allowed_at_terminal'),
    Type.Literal('exceeds_withdrawal_amount_limit'),
    Type.Literal('restricted_card'),
    Type.Literal('security_violation'),
    Type.Literal('exceeds_withdrawal_count_limit'),
    Type.Literal('allowable_number_of_pin_tries_exceeded'),
    Type.Literal('no_reason_to_decline'),
    Type.Literal('cannot_verify_pin'),
    Type.Literal('issuer_unavailable'),
    Type.Literal('unable_to_route_transaction'),
    Type.Literal('duplicate_transaction'),
    Type.Literal('system_malfunction'),
    Type.Literal('honor_with_id'),
    Type.Literal('invalid_card_number'),
    Type.Literal('format_error'),
    Type.Literal('contact_card_issuer'),
    Type.Literal('pin_not_changed'),
    Type.Literal('invalid_nonexistent_to_account_specified'),
    Type.Literal('invalid_nonexistent_from_account_specified'),
    Type.Literal('invalid_nonexistent_account_specified'),
    Type.Literal('lifecycle_related'),
    Type.Literal('domestic_debit_transaction_not_allowed'),
    Type.Literal('policy_related'),
    Type.Literal('fraud_security_related'),
    Type.Literal('invalid_authorization_life_cycle'),
    Type.Literal('purchase_amount_only_no_cash_back_allowed'),
    Type.Literal('cryptographic_failure'),
    Type.Literal('unacceptable_pin'),
    Type.Literal('refer_to_card_issuer_special_condition'),
    Type.Literal('pick_up_card_special_condition'),
    Type.Literal('vip_approval'),
    Type.Literal('invalid_account_number'),
    Type.Literal('re_enter_transaction'),
    Type.Literal('no_action_taken'),
    Type.Literal('unable_to_locate_record'),
    Type.Literal('file_temporarily_unavailable'),
    Type.Literal('no_credit_account'),
    Type.Literal('closed_account'),
    Type.Literal('no_checking_account'),
    Type.Literal('no_savings_account'),
    Type.Literal('suspected_fraud'),
    Type.Literal('transaction_does_not_fulfill_aml_requirement'),
    Type.Literal('pin_data_required'),
    Type.Literal('unable_to_locate_previous_message'),
    Type.Literal('previous_message_located_inconsistent_data'),
    Type.Literal('blocked_first_used'),
    Type.Literal('transaction_reversed'),
    Type.Literal('credit_issuer_unavailable'),
    Type.Literal('pin_cryptographic_error_found'),
    Type.Literal('negative_online_cam_result'),
    Type.Literal('violation_of_law'),
    Type.Literal('force_stip'),
    Type.Literal('cash_service_not_available'),
    Type.Literal('cashback_request_exceeds_issuer_limit'),
    Type.Literal('decline_for_cvv2_failure'),
    Type.Literal('transaction_amount_exceeds_pre_authorized_amount'),
    Type.Literal('invalid_biller_information'),
    Type.Literal('pin_change_unblock_request_declined'),
    Type.Literal('unsafe_pin'),
    Type.Literal('card_authentication_failed'),
    Type.Literal('stop_payment_order'),
    Type.Literal('revocation_of_authorization'),
    Type.Literal('revocation_of_all_authorizations'),
    Type.Literal('forward_to_issuer_xa'),
    Type.Literal('forward_to_issuer_xd'),
    Type.Literal('unable_to_go_online'),
    Type.Literal('additional_customer_authentication_required'),
  ],
  { ref: 'status-reason-card-scheme-response' },
)

export type StatusReasonCardSchemeResponse = Static<typeof StatusReasonCardSchemeResponseSchema>

export const StatusReasonMerchantResponseSchema = Type.Union(
  [
    Type.Literal('merchant_id_not_found'),
    Type.Literal('merchant_account_closed'),
    Type.Literal('terminal_id_not_found'),
    Type.Literal('terminal_closed'),
    Type.Literal('invalid_category_code'),
    Type.Literal('invalid_currency'),
    Type.Literal('missing_cvv2_cvc2'),
    Type.Literal('cvv2_not_allowed'),
    Type.Literal('merchant_not_registered_vbv'),
    Type.Literal('merchant_not_registered_for_amex'),
    Type.Literal('transaction_not_permitted_at_terminal'),
    Type.Literal('agreement_terminal_not_related'),
    Type.Literal('invalid_processor_id'),
    Type.Literal('invalid_merchant_data'),
    Type.Literal('sub_merchant_account_closed'),
  ],
  { ref: 'status-reason-merchant-response' },
)

export type StatusReasonMerchantResponse = Static<typeof StatusReasonMerchantResponseSchema>

export const StatusReasonTerminalResponseSchema = Type.Union(
  [Type.Literal('terminal_busy'), Type.Literal('terminal_unreachable')],
  { ref: 'status-reason-terminal-response' },
)

export type StatusReasonTerminalResponse = Static<typeof StatusReasonTerminalResponseSchema>

export const StatusReasonVoucherResponseSchema = Type.Union(
  [
    Type.Literal('service_failed'),
    Type.Literal('invalid_operation'),
    Type.Literal('authorization_error'),
    Type.Literal('login_failed_without_reason'),
    Type.Literal('invalid_retailer'),
    Type.Literal('refer_to_card_issuer'),
    Type.Literal('card_does_not_exist'),
    Type.Literal('expired_card'),
    Type.Literal('card_is_blocked'),
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_card_id'),
    Type.Literal('card_is_transferred'),
    Type.Literal('card_is_not_active'),
    Type.Literal('incorrect_purchase_value'),
    Type.Literal('card_not_available'),
    Type.Literal('wrong_currency'),
    Type.Literal('login_failed_unknown_user'),
    Type.Literal('login_failed_invalid_password'),
    Type.Literal('invalid_pin'),
    Type.Literal('invalid_ean_code'),
  ],
  { ref: 'status-reason-voucher-response' },
)

export type StatusReasonVoucherResponse = Static<typeof StatusReasonVoucherResponseSchema>

export const StatusReasonSchema = Type.Union([
  Type.Object(
    {
      code: Type.Intersect([
        Type.String({
          description:
            "A machine-readable code that indicates the reason for the payment's status.",
          examples: ['insufficient_funds'],
        }),
        Type.Union([
          StatusReasonCardSchemeResponseSchema,
          StatusReasonMerchantResponseSchema,
          StatusReasonTerminalResponseSchema,
          StatusReasonVoucherResponseSchema,
        ]),
      ]),
      message: Type.String({
        description:
          'A description of the status reason, localized according to the payment `locale`.',
        examples: [
          'The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.',
        ],
      }),
    },
    {
      ref: 'status-reason',
      description:
        'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
      readOnly: true,
    },
  ),
  Type.Null(),
])

export type StatusReason = Static<typeof StatusReasonSchema>

export const PaymentDetailsCardAuditionSchema = Type.Union([
  Type.Union([Type.Literal('consumer'), Type.Literal('business')], {
    ref: 'payment-details-card-audition',
    description: "The card's target audience, if known.",
    examples: ['consumer'],
  }),
  Type.Null(),
])

export type PaymentDetailsCardAudition = Static<typeof PaymentDetailsCardAuditionSchema>

export const PaymentDetailsCardLabelSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('American Express'),
      Type.Literal('Carta Si'),
      Type.Literal('Carte Bleue'),
      Type.Literal('Cartes Bancaires'),
      Type.Literal('Dankort'),
      Type.Literal('Diners Club'),
      Type.Literal('Discover'),
      Type.Literal('JCB'),
      Type.Literal('Laser'),
      Type.Literal('Maestro'),
      Type.Literal('Mastercard'),
      Type.Literal('Unionpay'),
      Type.Literal('Visa'),
      Type.Literal('Vpay'),
    ],
    {
      ref: 'payment-details-card-label',
      description: "The card's label, if known.",
      examples: ['Mastercard'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsCardLabel = Static<typeof PaymentDetailsCardLabelSchema>

export const PaymentDetailsCardFundingSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('debit'),
      Type.Literal('credit'),
      Type.Literal('prepaid'),
      Type.Literal('deferred-debit'),
    ],
    { ref: 'payment-details-card-funding', description: 'The card type.', examples: ['credit'] },
  ),
  Type.Null(),
])

export type PaymentDetailsCardFunding = Static<typeof PaymentDetailsCardFundingSchema>

export const PaymentDetailsCardSecuritySchema = Type.Union([
  Type.Union([Type.Literal('normal'), Type.Literal('3dsecure')], {
    ref: 'payment-details-card-security',
    description: 'The level of security applied during card processing.',
    examples: ['normal'],
  }),
  Type.Null(),
])

export type PaymentDetailsCardSecurity = Static<typeof PaymentDetailsCardSecuritySchema>

export const PaymentDetailsFeeRegionSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('american-express'),
      Type.Literal('amex-intra-eea'),
      Type.Literal('carte-bancaire'),
      Type.Literal('cartes-bancaires-business'),
      Type.Literal('cartes-bancaires-consumer'),
      Type.Literal('domestic'),
      Type.Literal('inter'),
      Type.Literal('intra-eu'),
      Type.Literal('intra-eu-corporate'),
      Type.Literal('intra_eea'),
      Type.Literal('maestro'),
      Type.Literal('mastercard-credit-business-domestic'),
      Type.Literal('mastercard-credit-consumer-domestic'),
      Type.Literal('mastercard-credit-consumer-intra-eea'),
      Type.Literal('mastercard-debit-business-domestic'),
      Type.Literal('mastercard-debit-business-intra-eea'),
      Type.Literal('mastercard-debit-consumer-domestic'),
      Type.Literal('mastercard-debit-consumer-inter'),
      Type.Literal('mastercard-debit-consumer-intra-eea'),
      Type.Literal('other'),
      Type.Literal('visa-credit-business-domestic'),
      Type.Literal('visa-credit-consumer-domestic'),
      Type.Literal('visa-credit-consumer-inter'),
      Type.Literal('visa-credit-consumer-intra-eea'),
      Type.Literal('visa-debit-business-domestic'),
      Type.Literal('visa-debit-business-intra-eea'),
      Type.Literal('visa-debit-consumer-domestic'),
      Type.Literal('visa-debit-consumer-inter'),
      Type.Literal('visa-debit-consumer-intra-eea'),
    ],
    {
      ref: 'payment-details-fee-region',
      description: 'The applicable card fee region.',
      examples: ['maestro'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsFeeRegion = Static<typeof PaymentDetailsFeeRegionSchema>

export const PaymentDetailsFailureReasonSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('authentication_abandoned'),
      Type.Literal('authentication_failed'),
      Type.Literal('authentication_required'),
      Type.Literal('authentication_unavailable_acs'),
      Type.Literal('card_declined'),
      Type.Literal('card_expired'),
      Type.Literal('inactive_card'),
      Type.Literal('insufficient_funds'),
      Type.Literal('invalid_cvv'),
      Type.Literal('invalid_card_holder_name'),
      Type.Literal('invalid_card_number'),
      Type.Literal('invalid_card_type'),
      Type.Literal('possible_fraud'),
      Type.Literal('refused_by_issuer'),
      Type.Literal('unknown_reason'),
    ],
    {
      ref: 'payment-details-failure-reason',
      description: 'A failure code to help understand why the payment failed.',
      examples: ['card_declined'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsFailureReason = Static<typeof PaymentDetailsFailureReasonSchema>

export const PaymentDetailsWalletSchema = Type.Union([
  Type.Union([Type.Literal('applepay'), Type.Literal('googlepay')], {
    ref: 'payment-details-wallet',
    description: 'The wallet used when creating the payment.',
    examples: ['applepay'],
  }),
  Type.Null(),
])

export type PaymentDetailsWallet = Static<typeof PaymentDetailsWalletSchema>

export const PaymentDetailsSellerProtectionSchema = Type.Union([
  Type.Union(
    [Type.Literal('ELIGIBLE'), Type.Literal('PARTIALLY_ELIGIBLE'), Type.Literal('NOT_ELIGIBLE')],
    {
      ref: 'payment-details-seller-protection',
      description:
        "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
      examples: ['ELIGIBLE'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsSellerProtection = Static<typeof PaymentDetailsSellerProtectionSchema>

export const PaymentDetailsCardAuditionResponseSchema = Type.Union([
  Type.Union([Type.Literal('consumer'), Type.Literal('business')], {
    ref: 'payment-details-card-audition-response',
    description: "The card's target audience, if known.",
    examples: ['consumer'],
  }),
  Type.Null(),
])

export type PaymentDetailsCardAuditionResponse = Static<
  typeof PaymentDetailsCardAuditionResponseSchema
>

export const PaymentDetailsCardLabelResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('American Express'),
      Type.Literal('Carta Si'),
      Type.Literal('Carte Bleue'),
      Type.Literal('Cartes Bancaires'),
      Type.Literal('Dankort'),
      Type.Literal('Diners Club'),
      Type.Literal('Discover'),
      Type.Literal('JCB'),
      Type.Literal('Laser'),
      Type.Literal('Maestro'),
      Type.Literal('Mastercard'),
      Type.Literal('Unionpay'),
      Type.Literal('Visa'),
      Type.Literal('Vpay'),
    ],
    {
      ref: 'payment-details-card-label-response',
      description: "The card's label, if known.",
      examples: ['Mastercard'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsCardLabelResponse = Static<typeof PaymentDetailsCardLabelResponseSchema>

export const PaymentDetailsCardFundingResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('debit'),
      Type.Literal('credit'),
      Type.Literal('prepaid'),
      Type.Literal('deferred-debit'),
    ],
    {
      ref: 'payment-details-card-funding-response',
      description: 'The card type.',
      examples: ['credit'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsCardFundingResponse = Static<
  typeof PaymentDetailsCardFundingResponseSchema
>

export const PaymentDetailsCardSecurityResponseSchema = Type.Union([
  Type.Union([Type.Literal('normal'), Type.Literal('3dsecure')], {
    ref: 'payment-details-card-security-response',
    description: 'The level of security applied during card processing.',
    examples: ['normal'],
  }),
  Type.Null(),
])

export type PaymentDetailsCardSecurityResponse = Static<
  typeof PaymentDetailsCardSecurityResponseSchema
>

export const PaymentDetailsFeeRegionResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('american-express'),
      Type.Literal('amex-intra-eea'),
      Type.Literal('carte-bancaire'),
      Type.Literal('cartes-bancaires-business'),
      Type.Literal('cartes-bancaires-consumer'),
      Type.Literal('domestic'),
      Type.Literal('inter'),
      Type.Literal('intra-eu'),
      Type.Literal('intra-eu-corporate'),
      Type.Literal('intra_eea'),
      Type.Literal('maestro'),
      Type.Literal('mastercard-credit-business-domestic'),
      Type.Literal('mastercard-credit-consumer-domestic'),
      Type.Literal('mastercard-credit-consumer-intra-eea'),
      Type.Literal('mastercard-debit-business-domestic'),
      Type.Literal('mastercard-debit-business-intra-eea'),
      Type.Literal('mastercard-debit-consumer-domestic'),
      Type.Literal('mastercard-debit-consumer-inter'),
      Type.Literal('mastercard-debit-consumer-intra-eea'),
      Type.Literal('other'),
      Type.Literal('visa-credit-business-domestic'),
      Type.Literal('visa-credit-consumer-domestic'),
      Type.Literal('visa-credit-consumer-inter'),
      Type.Literal('visa-credit-consumer-intra-eea'),
      Type.Literal('visa-debit-business-domestic'),
      Type.Literal('visa-debit-business-intra-eea'),
      Type.Literal('visa-debit-consumer-domestic'),
      Type.Literal('visa-debit-consumer-inter'),
      Type.Literal('visa-debit-consumer-intra-eea'),
    ],
    {
      ref: 'payment-details-fee-region-response',
      description: 'The applicable card fee region.',
      examples: ['maestro'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsFeeRegionResponse = Static<typeof PaymentDetailsFeeRegionResponseSchema>

export const PaymentDetailsFailureReasonResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('authentication_abandoned'),
      Type.Literal('authentication_failed'),
      Type.Literal('authentication_required'),
      Type.Literal('authentication_unavailable_acs'),
      Type.Literal('card_declined'),
      Type.Literal('card_expired'),
      Type.Literal('inactive_card'),
      Type.Literal('insufficient_funds'),
      Type.Literal('invalid_cvv'),
      Type.Literal('invalid_card_holder_name'),
      Type.Literal('invalid_card_number'),
      Type.Literal('invalid_card_type'),
      Type.Literal('possible_fraud'),
      Type.Literal('refused_by_issuer'),
      Type.Literal('unknown_reason'),
    ],
    {
      ref: 'payment-details-failure-reason-response',
      description: 'A failure code to help understand why the payment failed.',
      examples: ['card_declined'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsFailureReasonResponse = Static<
  typeof PaymentDetailsFailureReasonResponseSchema
>

export const PaymentDetailsWalletResponseSchema = Type.Union([
  Type.Union([Type.Literal('applepay'), Type.Literal('googlepay')], {
    ref: 'payment-details-wallet-response',
    description: 'The wallet used when creating the payment.',
    examples: ['applepay'],
  }),
  Type.Null(),
])

export type PaymentDetailsWalletResponse = Static<typeof PaymentDetailsWalletResponseSchema>

export const PaymentDetailsSellerProtectionResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('ELIGIBLE'),
      Type.Literal('PARTIALLY_ELIGIBLE'),
      Type.Literal('NOT_ELIGIBLE'),
      Type.Literal('Eligible'),
      Type.Literal('Ineligible'),
      Type.Literal('Partially Eligible - INR Only'),
      Type.Literal('Partially Eligible - Unauth Only'),
      Type.Literal('Partially Eligible'),
      Type.Literal('None'),
      Type.Literal('Active'),
      Type.Literal('Fraud Control - Unauth Premium Eligible'),
    ],
    {
      ref: 'payment-details-seller-protection-response',
      description:
        "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
      examples: ['ELIGIBLE'],
    },
  ),
  Type.Null(),
])

export type PaymentDetailsSellerProtectionResponse = Static<
  typeof PaymentDetailsSellerProtectionResponseSchema
>

export const PaymentDetailsSchema = Type.Union([
  Type.Object(
    {
      consumerName: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
            examples: ['John Doe'],
          }),
          Type.Null(),
        ]),
      ),
      consumerAccount: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
            examples: ['NL91ABNA0417164300'],
          }),
          Type.Null(),
        ]),
      ),
      consumerBic: Type.Optional(
        Type.Union([
          Type.String({
            description: "The BIC of the customer's bank account, if applicable.",
            examples: ['ABNANL2A'],
          }),
          Type.Null(),
        ]),
      ),
      shippingAddress: Type.Optional(
        Type.Union([
          Type.Object(
            {},
            {
              description:
                'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
            },
          ),
          Type.Null(),
        ]),
      ),
      cardNumber: Type.Optional(
        Type.Union([
          Type.String({
            description: "The customer's masked card number.",
            examples: ['************1234'],
          }),
          Type.Null(),
        ]),
      ),
      bankName: Type.Optional(
        Type.String({
          description:
            'The name of the bank that the customer will need to make the bank transfer payment towards.',
          examples: ['Mollie Bank'],
        }),
      ),
      bankAccount: Type.Optional(
        Type.String({
          description:
            'The bank account number the customer will need to make the bank transfer payment towards.',
          examples: ['NL91ABNA0417164300'],
        }),
      ),
      bankBic: Type.Optional(
        Type.String({
          description:
            'The BIC of the bank the customer will need to make the bank transfer payment towards.',
          examples: ['ABNANL2A'],
        }),
      ),
      transferReference: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      bizumReference: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Bizum payment reference of the transaction.',
            examples: ['2901tq2ure1d'],
          }),
          Type.Null(),
        ]),
      ),
      cardFingerprint: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'A unique fingerprint for this specific card. Can be used to identify returning customers.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      cardHolder: Type.Optional(
        Type.Union([
          Type.String({
            description: "The customer's name as shown on their card.",
            examples: ['John Doe'],
          }),
          Type.Null(),
        ]),
      ),
      cardAudience: Type.Optional(PaymentDetailsCardAuditionResponseSchema),
      cardLabel: Type.Optional(PaymentDetailsCardLabelResponseSchema),
      cardCountryCode: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
            examples: ['NL'],
          }),
          Type.Null(),
        ]),
      ),
      cardExpiryDate: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The expiry date (`MM/YY`) of the card as displayed on the card.',
            examples: ['12/25'],
          }),
          Type.Null(),
        ]),
      ),
      cardFunding: Type.Optional(PaymentDetailsCardFundingResponseSchema),
      cardSecurity: Type.Optional(
        Type.Union([PaymentDetailsCardSecurityResponseSchema, Type.Null()]),
      ),
      feeRegion: Type.Optional(PaymentDetailsFeeRegionResponseSchema),
      cardMaskedNumber: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The first6 and last4 digits of the card number.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      card3dsEci: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      cardBin: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The first6 digit of the card bank identification number.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      cardIssuer: Type.Optional(
        Type.Union([
          Type.String({ description: 'The issuer of the Card.', examples: ['...'] }),
          Type.Null(),
        ]),
      ),
      failureReason: Type.Optional(PaymentDetailsFailureReasonResponseSchema),
      failureMessage: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
            examples: ['Your card was declined.'],
          }),
          Type.Null(),
        ]),
      ),
      wallet: Type.Optional(PaymentDetailsWalletResponseSchema),
      multibancoReference: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Multibanco payment reference of the transaction.',
            examples: [123456789],
          }),
          Type.Null(),
        ]),
      ),
      multibancoEntity: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Multibanco entity reference of the transaction.',
            examples: [98765],
          }),
          Type.Null(),
        ]),
      ),
      paypalReference: Type.Optional(
        Type.Union([
          Type.String({ description: "PayPal's reference for the payment.", examples: ['...'] }),
          Type.Null(),
        ]),
      ),
      paypalPayerId: Type.Optional(
        Type.Union([
          Type.String({ description: "ID of the customer's PayPal account.", examples: ['...'] }),
          Type.Null(),
        ]),
      ),
      sellerProtection: Type.Optional(PaymentDetailsSellerProtectionResponseSchema),
      paypalFee: Type.Optional(AmountNullableSchema),
      customerReference: Type.Optional(
        Type.String({
          description:
            'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
          examples: ['...'],
        }),
      ),
      terminalId: Type.Optional(
        Type.String({
          description: 'The ID of the terminal device where the payment took place on.',
          examples: ['term_12345'],
        }),
      ),
      maskedNumber: Type.Optional(
        Type.Union([
          Type.String({
            description: "The first 6 digits & last 4 digits of the customer's masked card number.",
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      creditorIdentifier: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      dueDate: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
            examples: ['2025-01-01'],
          }),
          Type.Null(),
        ]),
      ),
      signatureDate: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date',
            description:
              'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
            examples: ['2024-03-20'],
          }),
          Type.Null(),
        ]),
      ),
      bankReasonCode: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      bankReason: Type.Optional(
        Type.Union([
          Type.String({
            description: 'A human-friendly description of the failure reason.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      endToEndIdentifier: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The end-to-end identifier you provided in the batch file.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      mandateReference: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The mandate reference you provided in the batch file.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      batchReference: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The batch reference you provided in the batch file.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      fileReference: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The file reference you provided in the batch file.',
            examples: ['...'],
          }),
          Type.Null(),
        ]),
      ),
      qrCode: Type.Optional(
        Type.Object(
          {
            height: Type.Optional(
              Type.Integer({
                description: 'The height of the QR code image in pixels.',
                examples: [300],
              }),
            ),
            width: Type.Optional(
              Type.Integer({
                description: 'The width of the QR code image in pixels.',
                examples: [300],
              }),
            ),
            src: Type.Optional(
              Type.String({
                description: 'The URL to the QR code image.',
                examples: ['https://www.mollie.com/images/qr-code.png'],
              }),
            ),
          },
          {
            description:
              '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
          },
        ),
      ),
      voucherNumber: Type.Optional(
        Type.String({
          description:
            'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
          examples: ['...'],
        }),
      ),
      giftcards: Type.Optional(
        Type.Array(Type.Object({}), {
          description:
            'An array of detail objects for each gift card that was used on this payment, if any.',
        }),
      ),
      issuer: Type.Optional(
        Type.String({
          description: 'For payments with vouchers: the brand name of the first voucher applied.',
          examples: ['...'],
        }),
      ),
      vouchers: Type.Optional(
        Type.Array(Type.Object({}), {
          description:
            'An array of detail objects for each voucher that was used on this payment, if any.',
        }),
      ),
      remainderAmount: Type.Optional(AmountSchema),
      remainderMethod: Type.Optional(
        Type.String({
          description:
            'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
          examples: ['creditcard'],
        }),
      ),
      remainderDetails: Type.Optional(
        Type.Object(
          {},
          {
            description:
              '**Optional include.** The full payment method details of the remainder payment.',
          },
        ),
      ),
    },
    {
      ref: 'payment-details',
      description:
        "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
      readOnly: true,
    },
  ),
  Type.Null(),
])

export type PaymentDetails = Static<typeof PaymentDetailsSchema>

export const TestmodeCreateSchema = Type.Union([
  Type.Boolean({
    ref: 'testmode-create',
    description:
      'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
    examples: [false],
    writeOnly: true,
  }),
  Type.Null(),
])

export type TestmodeCreate = Static<typeof TestmodeCreateSchema>

export const EntityPaymentSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
        examples: ['payment'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(PaymentTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
        examples: ['Chess Board'],
      }),
    ),
    amount: Type.Optional(AmountSchema),
    amountRefunded: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountRemaining: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountCaptured: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountChargedBack: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    redirectUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
          examples: ['https://example.org/redirect'],
        }),
        Type.Null(),
      ]),
    ),
    cancelUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
          examples: ['https://example.org/cancel'],
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          examples: ['https://example.org/webhooks'],
        }),
        Type.Null(),
      ]),
    ),
    lines: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Intersect([
            PaymentLineItemSchema,
            Type.Object({ recurring: Type.Optional(RecurringLineItemSchema) }),
          ]),
          {
            description:
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    billingAddress: Type.Optional(
      Type.Intersect(
        [
          PaymentAddressSchema,
          Type.Object({
            organizationName: Type.Optional(
              Type.Any({
                description:
                  'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              }),
            ),
          }),
        ],
        {
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
        },
      ),
    ),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    locale: Type.Optional(Type.Union([LocaleSchema, Type.Null()])),
    countryCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description:
            "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
          examples: ['BE'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    method: Type.Optional(Type.Any()),
    issuer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
          examples: ['ideal_INGBNL2A'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    restrictPaymentMethodsToCountry: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
          examples: ['NL'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(MetadataSchema),
    captureMode: Type.Optional(CaptureModeSchema),
    captureDelay: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d+ (hours?|days?)$',
          description:
            "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
          examples: ['8 hours'],
        }),
        Type.Null(),
      ]),
    ),
    captureBefore: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    applicationFee: Type.Optional(
      Type.Union([
        Type.Object(
          {
            amount: AmountSchema,
            description: Type.String({
              maxLength: 255,
              description:
                'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
              examples: ['Platform fee'],
            }),
          },
          {
            description:
              "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
          },
        ),
        Type.Null(),
      ]),
    ),
    routing: Type.Optional(
      Type.Union([
        Type.Array(EntityPaymentRouteSchema, {
          description:
            "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
        }),
        Type.Null(),
      ]),
    ),
    sequenceType: Type.Optional(SequenceTypeSchema),
    subscriptionId: Type.Optional(Type.Union([SubscriptionTokenSchema, Type.Null()])),
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    customerId: Type.Optional(Type.Union([CustomerTokenSchema, Type.Null()])),
    profileId: Type.Optional(ProfileTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    orderId: Type.Optional(Type.Union([OrderTokenSchema, Type.Null()])),
    status: Type.Optional(PaymentStatusSchema),
    statusReason: Type.Optional(StatusReasonSchema),
    isCancelable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
          examples: [true],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(PaymentDetailsSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    authorizedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    failedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
          examples: ['2025-01-01'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    storeCredentials: Type.Optional(
      Type.Boolean({
        description:
          'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
        examples: [true],
        writeOnly: true,
      }),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          checkout: Type.Optional(UrlSchema),
          mobileAppCheckout: Type.Optional(UrlSchema),
          changePaymentState: Type.Optional(UrlNullableSchema),
          dashboard: UrlSchema,
          refunds: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          captures: Type.Optional(UrlSchema),
          settlement: Type.Optional(UrlSchema),
          customer: Type.Optional(UrlSchema),
          mandate: Type.Optional(UrlSchema),
          subscription: Type.Optional(UrlSchema),
          order: Type.Optional(UrlSchema),
          terminal: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
          status: Type.Optional(UrlSchema),
          payOnline: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-payment' },
)

export type EntityPayment = Static<typeof EntityPaymentSchema>

export const MethodSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('alma'),
      Type.Literal('applepay'),
      Type.Literal('bacs'),
      Type.Literal('bancomatpay'),
      Type.Literal('bancontact'),
      Type.Literal('banktransfer'),
      Type.Literal('belfius'),
      Type.Literal('billie'),
      Type.Literal('billink'),
      Type.Literal('bizum'),
      Type.Literal('blik'),
      Type.Literal('creditcard'),
      Type.Literal('directdebit'),
      Type.Literal('eps'),
      Type.Literal('giftcard'),
      Type.Literal('ideal'),
      Type.Literal('in3'),
      Type.Literal('kbc'),
      Type.Literal('klarna'),
      Type.Literal('mbway'),
      Type.Literal('mobilepay'),
      Type.Literal('multibanco'),
      Type.Literal('mybank'),
      Type.Literal('paybybank'),
      Type.Literal('paypal'),
      Type.Literal('paysafecard'),
      Type.Literal('pointofsale'),
      Type.Literal('przelewy24'),
      Type.Literal('riverty'),
      Type.Literal('satispay'),
      Type.Literal('swish'),
      Type.Literal('trustly'),
      Type.Literal('twint'),
      Type.Literal('vipps'),
      Type.Literal('voucher'),
      Type.Literal('wero'),
    ],
    { ref: 'method', examples: ['ideal'] },
  ),
  Type.Null(),
])

export type Method = Static<typeof MethodSchema>

export const PaymentLineTypeResponseSchema = Type.Union(
  [
    Type.Literal('physical'),
    Type.Literal('digital'),
    Type.Literal('shipping_fee'),
    Type.Literal('discount'),
    Type.Literal('store_credit'),
    Type.Literal('gift_card'),
    Type.Literal('surcharge'),
    Type.Literal('tip'),
  ],
  {
    ref: 'payment-line-type-response',
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    examples: ['physical'],
  },
)

export type PaymentLineTypeResponse = Static<typeof PaymentLineTypeResponseSchema>

export const LineCategoriesResponseSchema = Type.Union(
  [
    Type.Literal('eco'),
    Type.Literal('gift'),
    Type.Literal('meal'),
    Type.Literal('sport_culture'),
    Type.Literal('additional'),
    Type.Literal('consume'),
  ],
  { ref: 'line-categories-response', examples: ['eco'] },
)

export type LineCategoriesResponse = Static<typeof LineCategoriesResponseSchema>

export const PaymentLineItemResponseSchema = Type.Object(
  {
    type: Type.Optional(PaymentLineTypeResponseSchema),
    description: Type.String({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    quantityUnit: Type.Optional(
      Type.String({
        description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
        examples: ['pcs'],
      }),
    ),
    unitPrice: AmountSchema,
    discountAmount: Type.Optional(AmountSchema),
    totalAmount: AmountSchema,
    vatRate: Type.Optional(
      Type.String({
        description:
          'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
        examples: ['21.00'],
      }),
    ),
    vatAmount: Type.Optional(AmountSchema),
    sku: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'The SKU, EAN, ISBN or UPC of the product sold.',
        examples: ['9780241661628'],
      }),
    ),
    categories: Type.Optional(
      Type.Array(LineCategoriesResponseSchema, {
        description:
          'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
        examples: [['meal', 'eco']],
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to an image of the product sold.',
        examples: ['https://...'],
      }),
    ),
    productUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to the product page in your web shop of the product sold.',
        examples: ['https://...'],
      }),
    ),
  },
  { ref: 'payment-line-item-response' },
)

export type PaymentLineItemResponse = Static<typeof PaymentLineItemResponseSchema>

export const LocaleResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('ca_ES'),
      Type.Literal('cs_CZ'),
      Type.Literal('da_DK'),
      Type.Literal('de_AT'),
      Type.Literal('de_CH'),
      Type.Literal('de_DE'),
      Type.Literal('de_LU'),
      Type.Literal('el_GR'),
      Type.Literal('en_BE'),
      Type.Literal('en_GB'),
      Type.Literal('en_NL'),
      Type.Literal('en_US'),
      Type.Literal('es_ES'),
      Type.Literal('fi_FI'),
      Type.Literal('fr_BE'),
      Type.Literal('fr_FR'),
      Type.Literal('fr_LU'),
      Type.Literal('hu_HU'),
      Type.Literal('is_IS'),
      Type.Literal('it_IT'),
      Type.Literal('lt_LT'),
      Type.Literal('lv_LV'),
      Type.Literal('nb_NO'),
      Type.Literal('nl_BE'),
      Type.Literal('nl_NL'),
      Type.Literal('pl_PL'),
      Type.Literal('pt_PT'),
      Type.Literal('sk_SK'),
      Type.Literal('sl_SI'),
      Type.Literal('sv_SE'),
      Type.Literal('tr_TR'),
    ],
    {
      ref: 'locale-response',
      description: 'Sets the language for customer-facing content and communications.',
      examples: ['en_US'],
    },
  ),
  Type.Null(),
])

export type LocaleResponse = Static<typeof LocaleResponseSchema>

export const CaptureModeResponseSchema = Type.Union([
  Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
    ref: 'capture-mode-response',
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    examples: ['manual'],
  }),
  Type.Null(),
])

export type CaptureModeResponse = Static<typeof CaptureModeResponseSchema>

export const RouteDestinationTypeResponseSchema = Type.Literal('organization', {
  ref: 'route-destination-type-response',
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
  examples: ['organization'],
})

export type RouteDestinationTypeResponse = Static<typeof RouteDestinationTypeResponseSchema>

export const EntityPaymentRouteResponseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      examples: ['route'],
      readOnly: true,
    }),
    id: RouteTokenSchema,
    mode: ModeSchema,
    amount: AmountSchema,
    destination: Type.Object(
      { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of this portion of the payment.' },
    ),
    createdAt: Type.String({
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      examples: ['2024-12-12T10:00:00+00:00'],
      readOnly: true,
    }),
    releaseDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
          examples: ['2024-12-12'],
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-payment-route-response' },
)

export type EntityPaymentRouteResponse = Static<typeof EntityPaymentRouteResponseSchema>

export const SequenceTypeResponseSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first'), Type.Literal('recurring')],
  { ref: 'sequence-type-response', examples: ['oneoff'] },
)

export type SequenceTypeResponse = Static<typeof SequenceTypeResponseSchema>

export const EntityPaymentResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
        examples: ['payment'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(PaymentTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
        examples: ['Chess Board'],
      }),
    ),
    amount: Type.Optional(AmountSchema),
    amountRefunded: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountRemaining: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountCaptured: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountChargedBack: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    redirectUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
          examples: ['https://example.org/redirect'],
        }),
        Type.Null(),
      ]),
    ),
    cancelUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
          examples: ['https://example.org/cancel'],
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          examples: ['https://example.org/webhooks'],
        }),
        Type.Null(),
      ]),
    ),
    lines: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Intersect([
            PaymentLineItemResponseSchema,
            Type.Object({ recurring: Type.Optional(RecurringLineItemSchema) }),
          ]),
          {
            description:
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    billingAddress: Type.Optional(
      Type.Intersect(
        [
          PaymentAddressSchema,
          Type.Object({
            organizationName: Type.Optional(
              Type.Any({
                description:
                  'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              }),
            ),
          }),
        ],
        {
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
        },
      ),
    ),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
    countryCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description:
            "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
          examples: ['BE'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    method: Type.Optional(Type.Any()),
    issuer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
          examples: ['ideal_INGBNL2A'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    restrictPaymentMethodsToCountry: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
          examples: ['NL'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(MetadataSchema),
    captureMode: Type.Optional(CaptureModeResponseSchema),
    captureDelay: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d+ (hours?|days?)$',
          description:
            "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
          examples: ['8 hours'],
        }),
        Type.Null(),
      ]),
    ),
    captureBefore: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    applicationFee: Type.Optional(
      Type.Union([
        Type.Object(
          {
            amount: AmountSchema,
            description: Type.String({
              maxLength: 255,
              description:
                'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
              examples: ['Platform fee'],
            }),
          },
          {
            description:
              "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
          },
        ),
        Type.Null(),
      ]),
    ),
    routing: Type.Optional(
      Type.Union([
        Type.Array(EntityPaymentRouteResponseSchema, {
          description:
            "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
        }),
        Type.Null(),
      ]),
    ),
    sequenceType: Type.Optional(SequenceTypeResponseSchema),
    subscriptionId: Type.Optional(Type.Union([SubscriptionTokenSchema, Type.Null()])),
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    customerId: Type.Optional(Type.Union([CustomerTokenSchema, Type.Null()])),
    profileId: Type.Optional(ProfileTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    orderId: Type.Optional(Type.Union([OrderTokenSchema, Type.Null()])),
    status: Type.Optional(PaymentStatusSchema),
    statusReason: Type.Optional(StatusReasonSchema),
    isCancelable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
          examples: [true],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(PaymentDetailsSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    authorizedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    failedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
          examples: ['2025-01-01'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    storeCredentials: Type.Optional(
      Type.Boolean({
        description:
          'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
        examples: [true],
        writeOnly: true,
      }),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          checkout: Type.Optional(UrlSchema),
          mobileAppCheckout: Type.Optional(UrlSchema),
          changePaymentState: Type.Optional(UrlNullableSchema),
          dashboard: UrlSchema,
          refunds: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          captures: Type.Optional(UrlSchema),
          settlement: Type.Optional(UrlSchema),
          customer: Type.Optional(UrlSchema),
          mandate: Type.Optional(UrlSchema),
          subscription: Type.Optional(UrlSchema),
          order: Type.Optional(UrlSchema),
          terminal: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
          status: Type.Optional(UrlSchema),
          payOnline: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-payment-response' },
)

export type EntityPaymentResponse = Static<typeof EntityPaymentResponseSchema>

export const MethodResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('alma'),
      Type.Literal('applepay'),
      Type.Literal('bacs'),
      Type.Literal('bancomatpay'),
      Type.Literal('bancontact'),
      Type.Literal('banktransfer'),
      Type.Literal('belfius'),
      Type.Literal('billie'),
      Type.Literal('billink'),
      Type.Literal('bizum'),
      Type.Literal('blik'),
      Type.Literal('creditcard'),
      Type.Literal('directdebit'),
      Type.Literal('eps'),
      Type.Literal('giftcard'),
      Type.Literal('ideal'),
      Type.Literal('in3'),
      Type.Literal('kbc'),
      Type.Literal('klarna'),
      Type.Literal('mbway'),
      Type.Literal('mobilepay'),
      Type.Literal('multibanco'),
      Type.Literal('mybank'),
      Type.Literal('paybybank'),
      Type.Literal('paypal'),
      Type.Literal('paysafecard'),
      Type.Literal('pointofsale'),
      Type.Literal('przelewy24'),
      Type.Literal('riverty'),
      Type.Literal('satispay'),
      Type.Literal('swish'),
      Type.Literal('trustly'),
      Type.Literal('twint'),
      Type.Literal('vipps'),
      Type.Literal('voucher'),
      Type.Literal('wero'),
      Type.Literal('klarnapaylater'),
      Type.Literal('klarnapaynow'),
      Type.Literal('klarnasliceit'),
      Type.Literal('payconiq'),
    ],
    { ref: 'method-response', examples: ['ideal'] },
  ),
  Type.Null(),
])

export type MethodResponse = Static<typeof MethodResponseSchema>

export const PaymentResponseSchema = Type.Intersect(
  [EntityPaymentResponseSchema, Type.Object({ method: Type.Optional(MethodResponseSchema) })],
  { ref: 'payment-response' },
)

export type PaymentResponse = Static<typeof PaymentResponseSchema>

export const SettlementModeSchema = Type.Literal('live', {
  ref: 'settlement-mode',
  description:
    'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
  examples: ['live'],
  readOnly: true,
})

export type SettlementMode = Static<typeof SettlementModeSchema>

export const SettlementPaymentStatusSchema = Type.Literal('paid', {
  ref: 'settlement-payment-status',
  description: "The payment's status. Settlement payments always have a status of `paid`.",
  examples: ['paid'],
  readOnly: true,
})

export type SettlementPaymentStatus = Static<typeof SettlementPaymentStatusSchema>

export const SettlementPaymentResponseSchema = Type.Intersect(
  [
    PaymentResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementPaymentStatusSchema),
      settlementAmount: Type.Optional(
        Type.Intersect(
          [
            AmountSchema,
            Type.Any({
              description:
                'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
            }),
          ],
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'settlement-payment-response' },
)

export type SettlementPaymentResponse = Static<typeof SettlementPaymentResponseSchema>

export const CaptureStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
  { ref: 'capture-status', description: "The capture's status.", examples: ['succeeded'] },
)

export type CaptureStatus = Static<typeof CaptureStatusSchema>

export const ShipmentTokenSchema = Type.String({
  ref: 'shipmentToken',
  pattern: '^shp_.+$',
  examples: ['shp_5x4xQJDWGNcY3tKGL7X5J'],
})

export type ShipmentToken = Static<typeof ShipmentTokenSchema>

export const EntityCaptureSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
        examples: ['capture'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CaptureTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the capture.',
        examples: ['Capture for cart #12345'],
      }),
    ),
    amount: Type.Optional(AmountNullableSchema),
    status: Type.Optional(CaptureStatusSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    shipmentId: Type.Optional(Type.Union([ShipmentTokenSchema, Type.Null()])),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          payment: UrlSchema,
          settlement: Type.Optional(UrlNullableSchema),
          shipment: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-capture' },
)

export type EntityCapture = Static<typeof EntityCaptureSchema>

export const CaptureStatusResponseSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
  { ref: 'capture-status-response', description: "The capture's status.", examples: ['succeeded'] },
)

export type CaptureStatusResponse = Static<typeof CaptureStatusResponseSchema>

export const EntityCaptureResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
        examples: ['capture'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CaptureTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the capture.',
        examples: ['Capture for cart #12345'],
      }),
    ),
    amount: Type.Optional(AmountNullableSchema),
    status: Type.Optional(CaptureStatusResponseSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    shipmentId: Type.Optional(Type.Union([ShipmentTokenSchema, Type.Null()])),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          payment: UrlSchema,
          settlement: Type.Optional(UrlNullableSchema),
          shipment: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-capture-response' },
)

export type EntityCaptureResponse = Static<typeof EntityCaptureResponseSchema>

export const CaptureResponseSchema = EntityCaptureResponseSchema

export type CaptureResponse = Static<typeof CaptureResponseSchema>

export const SettlementCaptureStatusSchema = Type.Literal('succeeded', {
  ref: 'settlement-capture-status',
  description: "The capture's status. Settlement captures always have a status of `succeeded`.",
  examples: ['succeeded'],
  readOnly: true,
})

export type SettlementCaptureStatus = Static<typeof SettlementCaptureStatusSchema>

export const SettlementCaptureResponseSchema = Type.Intersect(
  [
    CaptureResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementCaptureStatusSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'settlement-capture-response' },
)

export type SettlementCaptureResponse = Static<typeof SettlementCaptureResponseSchema>

export const RefundStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('refunded'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  { ref: 'refund-status', examples: ['queued'] },
)

export type RefundStatus = Static<typeof RefundStatusSchema>

export const RefundExternalReferenceTypeSchema = Type.Literal('acquirer-reference', {
  ref: 'refund-external-reference-type',
  description: 'Specifies the reference type',
  examples: ['acquirer-reference'],
})

export type RefundExternalReferenceType = Static<typeof RefundExternalReferenceTypeSchema>

export const RefundRoutingReversalsSourceTypeSchema = Type.Literal('organization', {
  ref: 'refund-routing-reversals-source-type',
  description: 'The type of source. Currently only the source type `organization` is supported.',
  examples: ['organization'],
})

export type RefundRoutingReversalsSourceType = Static<typeof RefundRoutingReversalsSourceTypeSchema>

export const EntityRefundSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
        examples: ['refund'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(RefundTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The description of the refund that may be shown to your customer, depending on the payment method used.',
          examples: ['Refunding a Chess Board'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(AmountSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    status: Type.Optional(RefundStatusSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    externalReference: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(RefundExternalReferenceTypeSchema),
          id: Type.Optional(
            Type.String({
              description: 'Unique reference from the payment provider',
              examples: [123456789012345],
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    reverseRouting: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
          examples: [false],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    routingReversals: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            amount: Type.Optional(AmountSchema),
            source: Type.Optional(
              Type.Object(
                {
                  type: Type.Optional(RefundRoutingReversalsSourceTypeSchema),
                  organizationId: Type.Optional(OrganizationTokenSchema),
                },
                { description: 'Where the funds will be pulled back from.' },
              ),
            ),
          }),
          {
            description:
              '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
          },
        ),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          payment: UrlSchema,
          settlement: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-refund' },
)

export type EntityRefund = Static<typeof EntityRefundSchema>

export const RefundStatusResponseSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('pending'),
    Type.Literal('processing'),
    Type.Literal('refunded'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  { ref: 'refund-status-response', examples: ['queued'] },
)

export type RefundStatusResponse = Static<typeof RefundStatusResponseSchema>

export const RefundExternalReferenceTypeResponseSchema = Type.Literal('acquirer-reference', {
  ref: 'refund-external-reference-type-response',
  description: 'Specifies the reference type',
  examples: ['acquirer-reference'],
})

export type RefundExternalReferenceTypeResponse = Static<
  typeof RefundExternalReferenceTypeResponseSchema
>

export const RefundRoutingReversalsSourceTypeResponseSchema = Type.Literal('organization', {
  ref: 'refund-routing-reversals-source-type-response',
  description: 'The type of source. Currently only the source type `organization` is supported.',
  examples: ['organization'],
})

export type RefundRoutingReversalsSourceTypeResponse = Static<
  typeof RefundRoutingReversalsSourceTypeResponseSchema
>

export const EntityRefundResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
        examples: ['refund'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(RefundTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The description of the refund that may be shown to your customer, depending on the payment method used.',
          examples: ['Refunding a Chess Board'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(AmountSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    status: Type.Optional(RefundStatusResponseSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    externalReference: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(RefundExternalReferenceTypeResponseSchema),
          id: Type.Optional(
            Type.String({
              description: 'Unique reference from the payment provider',
              examples: [123456789012345],
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    reverseRouting: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
          examples: [false],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    routingReversals: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            amount: Type.Optional(AmountSchema),
            source: Type.Optional(
              Type.Object(
                {
                  type: Type.Optional(RefundRoutingReversalsSourceTypeResponseSchema),
                  organizationId: Type.Optional(OrganizationTokenSchema),
                },
                { description: 'Where the funds will be pulled back from.' },
              ),
            ),
          }),
          {
            description:
              '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
          },
        ),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          payment: UrlSchema,
          settlement: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-refund-response' },
)

export type EntityRefundResponse = Static<typeof EntityRefundResponseSchema>

export const RefundResponseSchema = EntityRefundResponseSchema

export type RefundResponse = Static<typeof RefundResponseSchema>

export const SettlementRefundStatusSchema = Type.Union(
  [Type.Literal('refunded'), Type.Literal('failed')],
  {
    ref: 'settlement-refund-status',
    description:
      "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
    examples: ['refunded'],
    readOnly: true,
  },
)

export type SettlementRefundStatus = Static<typeof SettlementRefundStatusSchema>

export const SettlementRefundResponseSchema = Type.Intersect(
  [
    RefundResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementRefundStatusSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'settlement-refund-response' },
)

export type SettlementRefundResponse = Static<typeof SettlementRefundResponseSchema>

export const EntityChargebackSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      examples: ['chargeback'],
      readOnly: true,
    }),
    id: ChargebackTokenSchema,
    amount: AmountSchema,
    reason: Type.Optional(
      Type.Union([
        Type.Object(
          {
            code: Type.String({
              description: 'Technical code provided by the bank.',
              examples: ['AC01'],
            }),
            description: Type.String({
              description: 'A more detailed human-friendly description.',
              examples: ['Account identifier incorrect (i.e. invalid IBAN)'],
            }),
          },
          {
            description:
              'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    paymentId: PaymentTokenSchema,
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    createdAt: CreatedAtSchema,
    reversedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
          examples: ['2024-03-21T09:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: Type.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-chargeback' },
)

export type EntityChargeback = Static<typeof EntityChargebackSchema>

export const SettlementChargebackResponseSchema = Type.Intersect(
  [
    EntityChargebackSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'settlement-chargeback-response' },
)

export type SettlementChargebackResponse = Static<typeof SettlementChargebackResponseSchema>

export const InvoiceStatusSchema = Type.Union(
  [Type.Literal('open'), Type.Literal('paid'), Type.Literal('overdue')],
  { ref: 'invoice-status', description: 'Status of the invoice.', examples: ['open'] },
)

export type InvoiceStatus = Static<typeof InvoiceStatusSchema>

export const EntityInvoiceSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      examples: ['invoice'],
      readOnly: true,
    }),
    id: InvoiceTokenSchema,
    reference: Type.String({
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      examples: ['2024.10000'],
      readOnly: true,
    }),
    vatNumber: Type.Union([
      Type.String({
        description: 'The VAT number to which the invoice was issued to, if applicable.',
        examples: ['NL123456789B01'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    status: InvoiceStatusSchema,
    netAmount: Type.Intersect(
      [AmountSchema, Type.Any({ description: 'Total amount of the invoice, excluding VAT.' })],
      { readOnly: true },
    ),
    vatAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        }),
      ],
      { readOnly: true },
    ),
    grossAmount: Type.Intersect(
      [AmountSchema, Type.Any({ description: 'Total amount of the invoice, including VAT.' })],
      { readOnly: true },
    ),
    lines: Type.Array(
      Type.Object({
        period: Type.String({
          description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
          examples: ['2024-01'],
        }),
        description: Type.String({
          description: 'Description of the product.',
          examples: ['Product #1'],
        }),
        count: Type.Integer({
          description: 'Number of products invoiced. For example, the number of payments.',
          examples: [3],
        }),
        vatPercentage: Type.Integer({
          description: 'VAT percentage rate that applies to this product.',
          examples: [21],
        }),
        amount: AmountSchema,
      }),
      { description: 'The collection of products which make up the invoice.', readOnly: true },
    ),
    issuedAt: Type.String({
      description: 'The invoice date in `YYYY-MM-DD` format.',
      examples: ['2024-01-15'],
      readOnly: true,
    }),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
          examples: ['2024-01-20'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
          examples: ['2024-01-30'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      {
        self: Type.Optional(UrlSchema),
        pdf: Type.Optional(UrlSchema),
        documentation: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-invoice' },
)

export type EntityInvoice = Static<typeof EntityInvoiceSchema>

export const PermissionTokenSchema = Type.String({
  ref: 'permissionToken',
  minLength: 1,
  examples: ['payments.read'],
})

export type PermissionToken = Static<typeof PermissionTokenSchema>

export const EntityPermissionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      examples: ['permission'],
      readOnly: true,
    }),
    id: PermissionTokenSchema,
    description: Type.String({
      description: 'A short description of what kind of access the permission enables.',
      examples: ['View your payments'],
      readOnly: true,
    }),
    granted: Type.Boolean({
      description: 'Whether this permission is granted to the app by the organization.',
      examples: [true],
      readOnly: true,
    }),
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-permission' },
)

export type EntityPermission = Static<typeof EntityPermissionSchema>

export const AddressSchema = Type.Object(
  {
    streetAndNumber: Type.String({
      description: 'A street and street number.',
      examples: ['Keizersgracht 126'],
    }),
    postalCode: Type.String({
      description:
        'A postal code. This field may be required if the provided country has a postal code system.',
      examples: ['1015 CW'],
    }),
    city: Type.String({ examples: ['Amsterdam'] }),
    country: Type.String({
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      examples: ['NL'],
    }),
  },
  { ref: 'address' },
)

export type Address = Static<typeof AddressSchema>

export const OrganizationVatRegulationSchema = Type.Union([
  Type.Union([Type.Literal('dutch'), Type.Literal('british'), Type.Literal('shifted')], {
    ref: 'organization-vat-regulation',
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
    examples: ['dutch'],
  }),
  Type.Null(),
])

export type OrganizationVatRegulation = Static<typeof OrganizationVatRegulationSchema>

export const EntityOrganizationSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
      examples: ['organization'],
      readOnly: true,
    }),
    id: OrganizationTokenSchema,
    name: Type.String({
      description: 'The name of the organization.',
      examples: ['My Online Store'],
      readOnly: true,
    }),
    email: Type.String({
      description:
        'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      examples: ['example@mail.com'],
      readOnly: true,
    }),
    locale: LocaleResponseSchema,
    address: Type.Optional(AddressSchema),
    registrationNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The registration number of the organization at their local chamber of commerce.',
          examples: ['12345678'],
        }),
        Type.Null(),
      ]),
    ),
    vatNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
          examples: ['NL123456789B01'],
        }),
        Type.Null(),
      ]),
    ),
    vatRegulation: Type.Optional(OrganizationVatRegulationSchema),
    _links: Type.Object(
      {
        self: Type.Optional(UrlSchema),
        dashboard: Type.Optional(UrlSchema),
        documentation: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-organization' },
)

export type EntityOrganization = Static<typeof EntityOrganizationSchema>

export const ProfileStatusSchema = Type.Union(
  [Type.Literal('unverified'), Type.Literal('verified'), Type.Literal('blocked')],
  {
    ref: 'profile-status',
    description:
      'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
    examples: ['unverified'],
  },
)

export type ProfileStatus = Static<typeof ProfileStatusSchema>

export const ProfileReviewStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('rejected')],
  {
    ref: 'profile-review-status',
    description: 'The status of the requested changes.',
    examples: ['pending'],
  },
)

export type ProfileReviewStatus = Static<typeof ProfileReviewStatusSchema>

export const EntityProfileSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
        examples: ['profile'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
        examples: ['pfl_QkEhN94Ba'],
        readOnly: true,
      }),
    ),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.String({
        description:
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        examples: ['My website name'],
      }),
    ),
    website: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
        examples: ['https://example.com'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        examples: ['test@mollie.com'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: "The phone number associated with the profile's trade name or brand.",
        examples: ['+31208202070'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 500,
        description: "The products or services offered by the profile's website or application.",
        examples: ['My website description'],
      }),
    ),
    countriesOfActivity: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        examples: [['NL', 'GB']],
      }),
    ),
    businessCategory: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
          examples: ['OTHER_MERCHANDISE'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(ProfileStatusSchema),
    review: Type.Optional(
      Type.Object(
        { status: Type.Optional(ProfileReviewStatusSchema) },
        {
          description:
            'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
          examples: [{ status: 'pending' }],
          readOnly: true,
        },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          dashboard: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          methods: Type.Optional(UrlSchema),
          payments: Type.Optional(UrlSchema),
          refunds: Type.Optional(UrlSchema),
          checkoutPreviewUrl: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          examples: [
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
        },
      ),
    ),
  },
  { ref: 'entity-profile' },
)

export type EntityProfile = Static<typeof EntityProfileSchema>

export const BusinessCategorySchema = Type.Union([
  Type.String({
    ref: 'businessCategory',
    description:
      "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
    examples: ['OTHER_MERCHANDISE'],
  }),
  Type.Null(),
])

export type BusinessCategory = Static<typeof BusinessCategorySchema>

export const ProfileStatusResponseSchema = Type.Union(
  [Type.Literal('unverified'), Type.Literal('verified'), Type.Literal('blocked')],
  {
    ref: 'profile-status-response',
    description:
      'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
    examples: ['unverified'],
  },
)

export type ProfileStatusResponse = Static<typeof ProfileStatusResponseSchema>

export const ProfileReviewStatusResponseSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('rejected')],
  {
    ref: 'profile-review-status-response',
    description: 'The status of the requested changes.',
    examples: ['pending'],
  },
)

export type ProfileReviewStatusResponse = Static<typeof ProfileReviewStatusResponseSchema>

export const EntityProfileResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
        examples: ['profile'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
        examples: ['pfl_QkEhN94Ba'],
        readOnly: true,
      }),
    ),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.String({
        description:
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        examples: ['My website name'],
      }),
    ),
    website: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
        examples: ['https://example.com'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        examples: ['test@mollie.com'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: "The phone number associated with the profile's trade name or brand.",
        examples: ['+31208202070'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 500,
        description: "The products or services offered by the profile's website or application.",
        examples: ['My website description'],
      }),
    ),
    countriesOfActivity: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        examples: [['NL', 'GB']],
      }),
    ),
    businessCategory: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
          examples: ['OTHER_MERCHANDISE'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(ProfileStatusResponseSchema),
    review: Type.Optional(
      Type.Object(
        { status: Type.Optional(ProfileReviewStatusResponseSchema) },
        {
          description:
            'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
          examples: [{ status: 'pending' }],
          readOnly: true,
        },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          dashboard: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          methods: Type.Optional(UrlSchema),
          payments: Type.Optional(UrlSchema),
          refunds: Type.Optional(UrlSchema),
          checkoutPreviewUrl: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          examples: [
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
        },
      ),
    ),
  },
  { ref: 'entity-profile-response' },
)

export type EntityProfileResponse = Static<typeof EntityProfileResponseSchema>

export const ProfileResponseSchema = Type.Intersect(
  [
    EntityProfileResponseSchema,
    Type.Object({
      businessCategory: Type.Union([BusinessCategorySchema, Type.Null()]),
      resource: Type.Unknown(),
      id: Type.Unknown(),
      mode: Type.Unknown(),
      name: Type.Unknown(),
      website: Type.Unknown(),
      email: Type.Unknown(),
      phone: Type.Unknown(),
      status: Type.Unknown(),
      createdAt: Type.Unknown(),
      _links: Type.Unknown(),
    }),
  ],
  { ref: 'profile-response' },
)

export type ProfileResponse = Static<typeof ProfileResponseSchema>

export const ProfileRequestSchema = Type.Intersect(
  [EntityProfileSchema, Type.Object({}, { required: ['name', 'website', 'email', 'phone'] })],
  { ref: 'profile-request' },
)

export type ProfileRequest = Static<typeof ProfileRequestSchema>

export const OnboardingStatusSchema = Type.Union(
  [Type.Literal('needs-data'), Type.Literal('in-review'), Type.Literal('completed')],
  {
    ref: 'onboarding-status',
    description: "The current status of the organization's onboarding process.",
    examples: ['completed'],
  },
)

export type OnboardingStatus = Static<typeof OnboardingStatusSchema>

export const EntityOnboardingStatusSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
      examples: ['onboarding'],
      readOnly: true,
    }),
    name: Type.String({
      description: 'The name of the organization.',
      examples: ['My webshop'],
      readOnly: true,
    }),
    status: OnboardingStatusSchema,
    canReceivePayments: Type.Boolean({
      description: 'Whether the organization can receive payments.',
      examples: [true],
      readOnly: true,
    }),
    canReceiveSettlements: Type.Boolean({
      description:
        'Whether the organization can receive settlements to their external bank account.',
      examples: [true],
      readOnly: true,
    }),
    signedUpAt: Type.String({
      description:
        'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2023-01-15T13:45:30+00:00'],
      readOnly: true,
    }),
    _links: Type.Object(
      {
        self: Type.Optional(UrlSchema),
        dashboard: Type.Optional(UrlSchema),
        organization: Type.Optional(UrlSchema),
        documentation: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-onboarding-status' },
)

export type EntityOnboardingStatus = Static<typeof EntityOnboardingStatusSchema>

export const OnboardingVatRegulationSchema = Type.Union([
  Type.Union([Type.Literal('dutch'), Type.Literal('british'), Type.Literal('shifted')], {
    ref: 'onboarding-vat-regulation',
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
    examples: ['dutch'],
  }),
  Type.Null(),
])

export type OnboardingVatRegulation = Static<typeof OnboardingVatRegulationSchema>

export const CapabilityStatusSchema = Type.Union(
  [
    Type.Literal('unrequested'),
    Type.Literal('enabled'),
    Type.Literal('disabled'),
    Type.Literal('pending'),
  ],
  { ref: 'capability-status', examples: ['pending'] },
)

export type CapabilityStatus = Static<typeof CapabilityStatusSchema>

export const CapabilityStatusReasonSchema = Type.Union([
  Type.Union(
    [Type.Literal('requirement-past-due'), Type.Literal('onboarding-information-needed')],
    { ref: 'capability-status-reason', examples: ['requirement-past-due'] },
  ),
  Type.Null(),
])

export type CapabilityStatusReason = Static<typeof CapabilityStatusReasonSchema>

export const CapabilityRequirementStatusSchema = Type.Union(
  [Type.Literal('currently-due'), Type.Literal('past-due'), Type.Literal('requested')],
  {
    ref: 'capability-requirement-status',
    description:
      'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
    examples: ['past-due'],
  },
)

export type CapabilityRequirementStatus = Static<typeof CapabilityRequirementStatusSchema>

export const EntityCapabilityRequirementSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
      examples: ['needs-data'],
    }),
    status: CapabilityRequirementStatusSchema,
    dueDate: Type.Union([
      Type.String({
        description:
          'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
        examples: ['2024-01-01T12:00:00+00:00'],
      }),
      Type.Null(),
    ]),
    _links: Type.Object({ dashboard: Type.Optional(UrlSchema) }),
  },
  { ref: 'entity-capability-requirement' },
)

export type EntityCapabilityRequirement = Static<typeof EntityCapabilityRequirementSchema>

export const EntityCapabilitySchema = Type.Object(
  {
    resource: Type.String({
      description: 'Always the word `capability` for this resource type.',
      examples: ['capability'],
    }),
    name: Type.String({
      description: 'A unique name for this capability like `payments` / `settlements`.',
      examples: ['payments'],
    }),
    status: CapabilityStatusSchema,
    statusReason: CapabilityStatusReasonSchema,
    requirements: Type.Array(EntityCapabilityRequirementSchema),
  },
  { ref: 'entity-capability' },
)

export type EntityCapability = Static<typeof EntityCapabilitySchema>

export const EntityClientSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      examples: ['client'],
      readOnly: true,
    }),
    id: OrganizationTokenSchema,
    commission: Type.Optional(
      Type.Union([
        Type.Object(
          {
            count: Type.Optional(
              Type.Integer({ description: 'The commission count.', examples: [10] }),
            ),
          },
          { description: 'The commission object.' },
        ),
        Type.Null(),
      ]),
    ),
    organizationCreatedAt: Type.Optional(
      Type.String({
        description:
          'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        examples: ['2023-01-15T13:45:30+00:00'],
        readOnly: true,
      }),
    ),
    _links: Type.Object(
      {
        self: UrlSchema,
        organization: Type.Optional(UrlSchema),
        onboarding: Type.Optional(UrlSchema),
        documentation: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-client' },
)

export type EntityClient = Static<typeof EntityClientSchema>

export const EntityClientLinkSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
        examples: ['client-link'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
        examples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
        readOnly: true,
      }),
    ),
    owner: Type.Optional(
      Type.Object(
        {
          email: Type.String({
            description:
              'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
            examples: ['john@example.org'],
          }),
          givenName: Type.String({
            description: 'The given name (first name) of your customer.',
            examples: ['John'],
          }),
          familyName: Type.String({
            description: 'The family name (surname) of your customer.',
            examples: ['Doe'],
          }),
          locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
        },
        { description: 'Personal data of your customer.', writeOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the organization.',
        examples: ['Acme Corporation'],
        writeOnly: true,
      }),
    ),
    address: Type.Optional(
      Type.Object(
        {
          streetAndNumber: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The street name and house number of the organization.',
                examples: ['Main Street 123'],
              }),
              Type.Null(),
            ]),
          ),
          postalCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
                examples: ['1234AB'],
              }),
              Type.Null(),
            ]),
          ),
          city: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The city of the organization. Required if a street address is provided.',
                examples: ['Amsterdam'],
              }),
              Type.Null(),
            ]),
          ),
          country: Type.String({
            description:
              'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            examples: ['NL'],
          }),
        },
        { description: 'Address of the organization.', writeOnly: true },
      ),
    ),
    registrationNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The registration number of the organization at their local chamber of commerce.',
          examples: [12345678],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    vatNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
          examples: ['NL123456789B01'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    legalEntity: Type.Optional(
      Type.String({
        description:
          'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
        examples: ['nl-bv'],
        writeOnly: true,
      }),
    ),
    registrationOffice: Type.Optional(
      Type.String({
        description:
          'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
        examples: ['aachen'],
        writeOnly: true,
      }),
    ),
    incorporationDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
          examples: ['2024-12-24'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          clientLink: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-client-link' },
)

export type EntityClientLink = Static<typeof EntityClientLinkSchema>

export const ClientLinkRequestSchema = Type.Intersect(
  [EntityClientLinkSchema, Type.Object({}, { required: ['owner', 'name', 'address'] })],
  { ref: 'client-link-request' },
)

export type ClientLinkRequest = Static<typeof ClientLinkRequestSchema>

export const EntityClientLinkResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
        examples: ['client-link'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
        examples: ['cl_vZCnNQsV2UtfXxYifWKWH'],
        readOnly: true,
      }),
    ),
    owner: Type.Optional(
      Type.Object(
        {
          email: Type.String({
            description:
              'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
            examples: ['john@example.org'],
          }),
          givenName: Type.String({
            description: 'The given name (first name) of your customer.',
            examples: ['John'],
          }),
          familyName: Type.String({
            description: 'The family name (surname) of your customer.',
            examples: ['Doe'],
          }),
          locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
        },
        { description: 'Personal data of your customer.', writeOnly: true },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the organization.',
        examples: ['Acme Corporation'],
        writeOnly: true,
      }),
    ),
    address: Type.Optional(
      Type.Object(
        {
          streetAndNumber: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The street name and house number of the organization.',
                examples: ['Main Street 123'],
              }),
              Type.Null(),
            ]),
          ),
          postalCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
                examples: ['1234AB'],
              }),
              Type.Null(),
            ]),
          ),
          city: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The city of the organization. Required if a street address is provided.',
                examples: ['Amsterdam'],
              }),
              Type.Null(),
            ]),
          ),
          country: Type.String({
            description:
              'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
            examples: ['NL'],
          }),
        },
        { description: 'Address of the organization.', writeOnly: true },
      ),
    ),
    registrationNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The registration number of the organization at their local chamber of commerce.',
          examples: [12345678],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    vatNumber: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
          examples: ['NL123456789B01'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    legalEntity: Type.Optional(
      Type.String({
        description:
          'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
        examples: ['nl-bv'],
        writeOnly: true,
      }),
    ),
    registrationOffice: Type.Optional(
      Type.String({
        description:
          'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
        examples: ['aachen'],
        writeOnly: true,
      }),
    ),
    incorporationDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
          examples: ['2024-12-24'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          clientLink: Type.Optional(UrlSchema),
          documentation: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-client-link-response' },
)

export type EntityClientLinkResponse = Static<typeof EntityClientLinkResponseSchema>

export const ClientLinkResponseSchema = Type.Intersect(
  [EntityClientLinkResponseSchema, Type.Object({}, { required: ['resource', 'id', '_links'] })],
  { ref: 'client-link-response' },
)

export type ClientLinkResponse = Static<typeof ClientLinkResponseSchema>

export const WebhookEventTypesSchema = Type.Union(
  [
    Type.Literal('payment.paid'),
    Type.Literal('payment.authorized'),
    Type.Literal('payment.failed'),
    Type.Literal('payment.canceled'),
    Type.Literal('payment.expired'),
    Type.Literal('payment.pending'),
    Type.Literal('refund.queued'),
    Type.Literal('refund.pending'),
    Type.Literal('refund.processing'),
    Type.Literal('refund.refunded'),
    Type.Literal('refund.failed'),
    Type.Literal('refund.canceled'),
    Type.Literal('chargeback.received'),
    Type.Literal('chargeback.reversed'),
    Type.Literal('capture.succeeded'),
    Type.Literal('capture.failed'),
    Type.Literal('payment-link.paid'),
    Type.Literal('balance-transaction.created'),
    Type.Literal('payout.initiated'),
    Type.Literal('payout.processing-at-bank'),
    Type.Literal('payout.completed'),
    Type.Literal('payout.canceled'),
    Type.Literal('payout.failed'),
    Type.Literal('sales-invoice.created'),
    Type.Literal('sales-invoice.issued'),
    Type.Literal('sales-invoice.canceled'),
    Type.Literal('sales-invoice.paid'),
    Type.Literal('sales-invoice.e-invoice-failed'),
    Type.Literal('sales-invoice.e-invoice-issued'),
    Type.Literal('business-account-transfer.requested'),
    Type.Literal('business-account-transfer.initiated'),
    Type.Literal('business-account-transfer.pending-review'),
    Type.Literal('business-account-transfer.processed'),
    Type.Literal('business-account-transfer.failed'),
    Type.Literal('business-account-transfer.blocked'),
    Type.Literal('business-account-transfer.returned'),
    Type.Literal('business-account-draft-transfer.created'),
    Type.Literal('business-account-draft-transfer.approved'),
    Type.Literal('business-account-draft-transfer.declined'),
    Type.Literal('business-account.created'),
    Type.Literal('unmatched-credit-transfer.received'),
    Type.Literal('unmatched-credit-transfer.matched'),
    Type.Literal('unmatched-credit-transfer.returned'),
    Type.Literal('unmatched-credit-transfer.expired'),
    Type.Literal('unmatched-credit-transfer.match.completed'),
    Type.Literal('unmatched-credit-transfer.match.failed'),
    Type.Literal('unmatched-credit-transfer.return.completed'),
    Type.Literal('unmatched-credit-transfer.return.failed'),
    Type.Literal('report.completed'),
    Type.Literal('report.failed'),
    Type.Literal('dispute.created'),
    Type.Literal('dispute.updated'),
    Type.Literal('dispute.resolved'),
    Type.Literal('file.accepted'),
    Type.Literal('file.rejected'),
    Type.Literal('file.failed'),
    Type.Literal('*'),
  ],
  {
    ref: 'webhook-event-types',
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    examples: ['payment-link.paid'],
  },
)

export type WebhookEventTypes = Static<typeof WebhookEventTypesSchema>

export const WebhookStatusSchema = Type.Union(
  [
    Type.Literal('enabled'),
    Type.Literal('blocked'),
    Type.Literal('disabled'),
    Type.Literal('deleted'),
  ],
  {
    ref: 'webhook-status',
    description: "The subscription's current status.",
    examples: ['enabled'],
  },
)

export type WebhookStatus = Static<typeof WebhookStatusSchema>

export const WebhookEventTypesResponseSchema = Type.Union(
  [
    Type.Literal('payment.paid'),
    Type.Literal('payment.authorized'),
    Type.Literal('payment.failed'),
    Type.Literal('payment.canceled'),
    Type.Literal('payment.expired'),
    Type.Literal('payment.pending'),
    Type.Literal('refund.queued'),
    Type.Literal('refund.pending'),
    Type.Literal('refund.processing'),
    Type.Literal('refund.refunded'),
    Type.Literal('refund.failed'),
    Type.Literal('refund.canceled'),
    Type.Literal('chargeback.received'),
    Type.Literal('chargeback.reversed'),
    Type.Literal('capture.succeeded'),
    Type.Literal('capture.failed'),
    Type.Literal('payment-link.paid'),
    Type.Literal('balance-transaction.created'),
    Type.Literal('payout.initiated'),
    Type.Literal('payout.processing-at-bank'),
    Type.Literal('payout.completed'),
    Type.Literal('payout.canceled'),
    Type.Literal('payout.failed'),
    Type.Literal('sales-invoice.created'),
    Type.Literal('sales-invoice.issued'),
    Type.Literal('sales-invoice.canceled'),
    Type.Literal('sales-invoice.paid'),
    Type.Literal('sales-invoice.e-invoice-failed'),
    Type.Literal('sales-invoice.e-invoice-issued'),
    Type.Literal('business-account-transfer.requested'),
    Type.Literal('business-account-transfer.initiated'),
    Type.Literal('business-account-transfer.pending-review'),
    Type.Literal('business-account-transfer.processed'),
    Type.Literal('business-account-transfer.failed'),
    Type.Literal('business-account-transfer.blocked'),
    Type.Literal('business-account-transfer.returned'),
    Type.Literal('business-account-draft-transfer.created'),
    Type.Literal('business-account-draft-transfer.approved'),
    Type.Literal('business-account-draft-transfer.declined'),
    Type.Literal('business-account.created'),
    Type.Literal('unmatched-credit-transfer.received'),
    Type.Literal('unmatched-credit-transfer.matched'),
    Type.Literal('unmatched-credit-transfer.returned'),
    Type.Literal('unmatched-credit-transfer.expired'),
    Type.Literal('unmatched-credit-transfer.match.completed'),
    Type.Literal('unmatched-credit-transfer.match.failed'),
    Type.Literal('unmatched-credit-transfer.return.completed'),
    Type.Literal('unmatched-credit-transfer.return.failed'),
    Type.Literal('report.completed'),
    Type.Literal('report.failed'),
    Type.Literal('dispute.created'),
    Type.Literal('dispute.updated'),
    Type.Literal('dispute.resolved'),
    Type.Literal('file.accepted'),
    Type.Literal('file.rejected'),
    Type.Literal('file.failed'),
    Type.Literal('*'),
  ],
  {
    ref: 'webhook-event-types-response',
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    examples: ['payment-link.paid'],
  },
)

export type WebhookEventTypesResponse = Static<typeof WebhookEventTypesResponseSchema>

export const EntityWebhookSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
    url: Type.String({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
    profileId: Type.Union([
      Type.String({
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        examples: ['pfl_YyoaNFjtHc'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      description: "The subscription's date time of creation.",
      examples: ['2023-03-15T10:00:00+00:00'],
      readOnly: true,
    }),
    name: Type.String({
      description: "The subscription's name.",
      examples: ['Profile Updates Webhook'],
    }),
    eventTypes: Type.Array(WebhookEventTypesResponseSchema, {
      description: 'The events types that are subscribed.',
      examples: [['profile.create', 'profile.blocked']],
    }),
    status: WebhookStatusSchema,
    mode: ModeSchema,
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-webhook' },
)

export type EntityWebhook = Static<typeof EntityWebhookSchema>

export const OauthTestmodeCreateSchema = Type.Boolean({
  ref: 'oauth-testmode-create',
  description:
    'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
  examples: [false],
  writeOnly: true,
})

export type OauthTestmodeCreate = Static<typeof OauthTestmodeCreateSchema>

export const CreateWebhookSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
    url: Type.String({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
    profileId: Type.Union([
      Type.String({
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        examples: ['pfl_YyoaNFjtHc'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      description: "The subscription's date time of creation.",
      examples: ['2023-01-01T12:00:00+00:00'],
      readOnly: true,
    }),
    name: Type.String({
      description: "The subscription's name.",
      examples: ['Profile Updates Webhook'],
    }),
    eventTypes: Type.Array(WebhookEventTypesResponseSchema, {
      description: 'The events types that are subscribed.',
      examples: [['sales-invoice.paid, sales-invoice.canceled']],
    }),
    status: WebhookStatusSchema,
    mode: ModeSchema,
    webhookSecret: Type.String({ description: "The subscription's secret.", examples: ['secret'] }),
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'create-webhook' },
)

export type CreateWebhook = Static<typeof CreateWebhookSchema>

export const WebhookTokenSchema = Type.String({
  ref: 'webhookToken',
  pattern: '^hook_.+$',
  examples: ['hook_1234567890'],
})

export type WebhookToken = Static<typeof WebhookTokenSchema>

export const OauthTestmodeSchema = Type.Boolean({
  ref: 'oauth-testmode',
  description:
    'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  examples: [false],
  writeOnly: true,
})

export type OauthTestmode = Static<typeof OauthTestmodeSchema>

export const TestmodePatchSchema = Type.Boolean({
  ref: 'testmode-patch',
  description:
    'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  examples: [false],
  writeOnly: true,
})

export type TestmodePatch = Static<typeof TestmodePatchSchema>

export const WebhookEventTokenSchema = Type.String({
  ref: 'webhookEventToken',
  pattern: '^event_.+$',
  examples: ['event_1234567890'],
})

export type WebhookEventToken = Static<typeof WebhookEventTokenSchema>

export const PaymentLinkTokenSchema = Type.String({
  ref: 'paymentLinkToken',
  pattern: '^pl_.+$',
  examples: ['pl_d9fQur83kFdhH8hIhaZfq'],
})

export type PaymentLinkToken = Static<typeof PaymentLinkTokenSchema>

export const PaymentLinkMethodSchema = Type.Union(
  [
    Type.Literal('applepay'),
    Type.Literal('bacs'),
    Type.Literal('bancomatpay'),
    Type.Literal('bancontact'),
    Type.Literal('banktransfer'),
    Type.Literal('belfius'),
    Type.Literal('billie'),
    Type.Literal('blik'),
    Type.Literal('creditcard'),
    Type.Literal('eps'),
    Type.Literal('giftcard'),
    Type.Literal('googlepay'),
    Type.Literal('ideal'),
    Type.Literal('in3'),
    Type.Literal('kbc'),
    Type.Literal('klarna'),
    Type.Literal('mbway'),
    Type.Literal('multibanco'),
    Type.Literal('mybank'),
    Type.Literal('paybybank'),
    Type.Literal('paypal'),
    Type.Literal('paysafecard'),
    Type.Literal('pointofsale'),
    Type.Literal('przelewy24'),
    Type.Literal('riverty'),
    Type.Literal('satispay'),
    Type.Literal('swish'),
    Type.Literal('trustly'),
    Type.Literal('twint'),
    Type.Literal('voucher'),
    Type.Literal('wero'),
  ],
  { ref: 'payment-link-method', examples: ['ideal'] },
)

export type PaymentLinkMethod = Static<typeof PaymentLinkMethodSchema>

export const PaymentLinkMethodsSchema = Type.Union([
  Type.Array(PaymentLinkMethodSchema, {
    ref: 'payment-link-methods',
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  }),
  Type.Null(),
])

export type PaymentLinkMethods = Static<typeof PaymentLinkMethodsSchema>

export const PaymentLinkSequenceTypeSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first')],
  { ref: 'payment-link-sequence-type', examples: ['oneoff'] },
)

export type PaymentLinkSequenceType = Static<typeof PaymentLinkSequenceTypeSchema>

export const PaymentLinkMethodResponseSchema = Type.Union(
  [
    Type.Literal('applepay'),
    Type.Literal('bacs'),
    Type.Literal('bancomatpay'),
    Type.Literal('bancontact'),
    Type.Literal('banktransfer'),
    Type.Literal('belfius'),
    Type.Literal('billie'),
    Type.Literal('blik'),
    Type.Literal('creditcard'),
    Type.Literal('eps'),
    Type.Literal('giftcard'),
    Type.Literal('googlepay'),
    Type.Literal('ideal'),
    Type.Literal('in3'),
    Type.Literal('kbc'),
    Type.Literal('klarna'),
    Type.Literal('mbway'),
    Type.Literal('multibanco'),
    Type.Literal('mybank'),
    Type.Literal('paybybank'),
    Type.Literal('paypal'),
    Type.Literal('paysafecard'),
    Type.Literal('pointofsale'),
    Type.Literal('przelewy24'),
    Type.Literal('riverty'),
    Type.Literal('satispay'),
    Type.Literal('swish'),
    Type.Literal('trustly'),
    Type.Literal('twint'),
    Type.Literal('voucher'),
    Type.Literal('wero'),
  ],
  { ref: 'payment-link-method-response', examples: ['ideal'] },
)

export type PaymentLinkMethodResponse = Static<typeof PaymentLinkMethodResponseSchema>

export const PaymentLinkMethodsResponseSchema = Type.Union([
  Type.Array(PaymentLinkMethodResponseSchema, {
    ref: 'payment-link-methods-response',
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  }),
  Type.Null(),
])

export type PaymentLinkMethodsResponse = Static<typeof PaymentLinkMethodsResponseSchema>

export const PaymentLinkSequenceTypeResponseSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first')],
  { ref: 'payment-link-sequence-type-response', examples: ['oneoff'] },
)

export type PaymentLinkSequenceTypeResponse = Static<typeof PaymentLinkSequenceTypeResponseSchema>

export const EntityPaymentLinkSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        examples: ['payment-link'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(PaymentLinkTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
        examples: ['Chess Board'],
      }),
    ),
    amount: Type.Optional(AmountNullableSchema),
    minimumAmount: Type.Optional(AmountNullableSchema),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        examples: [false],
        readOnly: true,
      }),
    ),
    redirectUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
          examples: ['https://webshop.example.org/payment-links/redirect/'],
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          examples: ['https://webshop.example.org/payment-links/webhook/'],
        }),
        Type.Null(),
      ]),
    ),
    lines: Type.Optional(
      Type.Union([
        Type.Array(PaymentLineItemResponseSchema, {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        }),
        Type.Null(),
      ]),
    ),
    billingAddress: Type.Optional(PaymentAddressSchema),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    profileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          examples: ['pfl_QkEhN94Ba'],
        }),
        Type.Null(),
      ]),
    ),
    reusable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time the payment link became paid, in ISO 8601 format.',
          examples: ['2025-12-24T11:00:16+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
          examples: ['2025-12-24T11:00:16+00:00'],
        }),
        Type.Null(),
      ]),
    ),
    allowedMethods: Type.Optional(PaymentLinkMethodsResponseSchema),
    applicationFee: Type.Optional(
      Type.Object(
        {
          amount: AmountSchema,
          description: Type.String({
            maxLength: 255,
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            examples: ['Platform fee'],
          }),
        },
        {
          description:
            "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        },
      ),
    ),
    sequenceType: Type.Optional(PaymentLinkSequenceTypeResponseSchema),
    customerId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
          examples: ['cst_XimFHuaEzd'],
        }),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, paymentLink: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-payment-link' },
)

export type EntityPaymentLink = Static<typeof EntityPaymentLinkSchema>

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export type PaymentLinkResponse = Static<typeof PaymentLinkResponseSchema>

export const PayoutStatusSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('initiated'),
    Type.Literal('processing-at-bank'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  {
    ref: 'payout-status',
    description: 'The status of the payout.',
    examples: ['requested'],
    readOnly: true,
  },
)

export type PayoutStatus = Static<typeof PayoutStatusSchema>

export const PayoutStatusReasonCodeSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('initiated'),
    Type.Literal('processing_at_bank'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
    Type.Literal('failed'),
    Type.Literal('insufficient_funds'),
    Type.Literal('returned'),
    Type.Literal('invalid_request'),
    Type.Literal('organization_inactive'),
    Type.Literal('payouts_blocked'),
    Type.Literal('bank_processing_failed'),
    Type.Literal('balance_not_found'),
    Type.Literal('expired'),
  ],
  {
    ref: 'payout-status-reason-code',
    description: "A machine-readable code describing the reason for the payout's current status.",
    examples: ['requested'],
    readOnly: true,
  },
)

export type PayoutStatusReasonCode = Static<typeof PayoutStatusReasonCodeSchema>

export const PayoutStatusReasonSchema = Type.Object(
  {
    code: PayoutStatusReasonCodeSchema,
    message: Type.String({
      description: 'A human-readable description of the status reason.',
      examples: ['The payout has been requested.'],
    }),
  },
  {
    ref: 'payout-status-reason',
    description: "The reason for the payout's current status.",
    readOnly: true,
  },
)

export type PayoutStatusReason = Static<typeof PayoutStatusReasonSchema>

export const EntityPayoutSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
    id: Type.String({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
    balanceId: Type.String({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
    amount: Type.Optional(AmountNullableSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The description that will appear on the bank statement for this payout.',
          examples: ['My payout description'],
        }),
        Type.Null(),
      ]),
    ),
    status: PayoutStatusSchema,
    statusReason: PayoutStatusReasonSchema,
    createdAt: CreatedAtSchema,
    initiatedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
          examples: ['2024-03-20T09:13:40+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
          examples: ['2024-03-20T14:00:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
          examples: [null],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mode: ModeSchema,
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-payout' },
)

export type EntityPayout = Static<typeof EntityPayoutSchema>

export const SalesInvoiceTokenSchema = Type.String({
  ref: 'salesInvoiceToken',
  pattern: '^invoice_.+$',
  examples: ['invoice_4Y0eZitmBnQ6IDoMqZQKh'],
})

export type SalesInvoiceToken = Static<typeof SalesInvoiceTokenSchema>

export const SalesInvoiceEInvoiceStatusSchema = Type.Union(
  [Type.Literal('issuing'), Type.Literal('issued'), Type.Literal('failed')],
  {
    ref: 'sales-invoice-e-invoice-status',
    description:
      'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
    examples: ['issuing'],
    readOnly: true,
  },
)

export type SalesInvoiceEInvoiceStatus = Static<typeof SalesInvoiceEInvoiceStatusSchema>

export const SalesInvoiceVatSchemeSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('one-stop-shop')],
  {
    ref: 'sales-invoice-vat-scheme',
    description:
      'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
    examples: ['standard'],
  },
)

export type SalesInvoiceVatScheme = Static<typeof SalesInvoiceVatSchemeSchema>

export const SalesInvoiceVatModeSchema = Type.Union(
  [Type.Literal('exclusive'), Type.Literal('inclusive')],
  {
    ref: 'sales-invoice-vat-mode',
    description:
      'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
    examples: ['exclusive'],
  },
)

export type SalesInvoiceVatMode = Static<typeof SalesInvoiceVatModeSchema>

export const SalesInvoicePaymentTermSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('7 days'),
      Type.Literal('14 days'),
      Type.Literal('30 days'),
      Type.Literal('45 days'),
      Type.Literal('60 days'),
      Type.Literal('90 days'),
      Type.Literal('120 days'),
    ],
    {
      ref: 'sales-invoice-payment-term',
      description: 'The payment term to be set on the invoice.',
      examples: ['30 days'],
    },
  ),
  Type.Null(),
])

export type SalesInvoicePaymentTerm = Static<typeof SalesInvoicePaymentTermSchema>

export const SalesInvoiceEmailDetailsSchema = Type.Union([
  Type.Object(
    {
      subject: Type.String({
        description: 'The subject of the email to be sent.',
        examples: ['Your invoice is available'],
      }),
      body: Type.String({
        description:
          'The body of the email to be sent. To add newline characters, you can use `\\n`.',
        examples: ['Please find your invoice enclosed.'],
      }),
    },
    { ref: 'sales-invoice-email-details' },
  ),
  Type.Null(),
])

export type SalesInvoiceEmailDetails = Static<typeof SalesInvoiceEmailDetailsSchema>

export const SalesInvoiceRecipientTypeSchema = Type.Union(
  [Type.Literal('consumer'), Type.Literal('business')],
  {
    ref: 'sales-invoice-recipient-type',
    description:
      'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
    examples: ['consumer'],
  },
)

export type SalesInvoiceRecipientType = Static<typeof SalesInvoiceRecipientTypeSchema>

export const SalesInvoiceRecipientLocaleSchema = Type.Union(
  [
    Type.Literal('en_US'),
    Type.Literal('en_GB'),
    Type.Literal('nl_NL'),
    Type.Literal('nl_BE'),
    Type.Literal('de_DE'),
    Type.Literal('de_AT'),
    Type.Literal('de_CH'),
    Type.Literal('fr_FR'),
    Type.Literal('fr_BE'),
  ],
  {
    ref: 'sales-invoice-recipient-locale',
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    examples: ['nl_NL'],
  },
)

export type SalesInvoiceRecipientLocale = Static<typeof SalesInvoiceRecipientLocaleSchema>

export const SalesInvoiceRecipientSchema = Type.Union([
  Type.Object(
    {
      type: SalesInvoiceRecipientTypeSchema,
      title: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
            examples: ['Mrs.'],
          }),
          Type.Null(),
        ]),
      ),
      givenName: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
            examples: ['Jane'],
          }),
          Type.Null(),
        ]),
      ),
      familyName: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
            examples: ['Doe'],
          }),
          Type.Null(),
        ]),
      ),
      organizationName: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The trading name of the `business` type recipient.',
            examples: ['Organization Corp.'],
          }),
          Type.Null(),
        ]),
      ),
      organizationNumber: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
            examples: ['12345678'],
          }),
          Type.Null(),
        ]),
      ),
      vatNumber: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
            examples: ['NL123456789B01'],
          }),
          Type.Null(),
        ]),
      ),
      email: Type.String({
        description:
          'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        examples: ['example@email.com'],
      }),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the recipient.',
            examples: ['+0123456789'],
          }),
          Type.Null(),
        ]),
      ),
      streetAndNumber: Type.String({
        description: 'A street and street number.',
        examples: ['Keizersgracht 126'],
      }),
      streetAdditional: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Any additional addressing details, for example an apartment number.',
            examples: ['4th floor'],
          }),
          Type.Null(),
        ]),
      ),
      postalCode: Type.String({ description: 'A postal code.', examples: ['5678AB'] }),
      city: Type.String({ description: "The recipient's city.", examples: ['Amsterdam'] }),
      region: Type.Optional(
        Type.Union([
          Type.String({ description: "The recipient's region.", examples: ['Noord-Holland'] }),
          Type.Null(),
        ]),
      ),
      country: Type.String({
        description:
          'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['NL'],
      }),
      locale: SalesInvoiceRecipientLocaleSchema,
    },
    { ref: 'sales-invoice-recipient' },
  ),
  Type.Null(),
])

export type SalesInvoiceRecipient = Static<typeof SalesInvoiceRecipientSchema>

export const SalesInvoiceDiscountTypeSchema = Type.Union(
  [Type.Literal('amount'), Type.Literal('percentage')],
  {
    ref: 'sales-invoice-discount-type',
    description: 'The type of discount.',
    examples: ['amount'],
  },
)

export type SalesInvoiceDiscountType = Static<typeof SalesInvoiceDiscountTypeSchema>

export const SalesInvoiceDiscountSchema = Type.Union([
  Type.Object(
    {
      type: SalesInvoiceDiscountTypeSchema,
      value: Type.String({
        description:
          'A string containing an exact monetary amount in the given currency, or the percentage.',
        examples: ['10.00'],
      }),
    },
    { ref: 'sales-invoice-discount' },
  ),
  Type.Null(),
])

export type SalesInvoiceDiscount = Static<typeof SalesInvoiceDiscountSchema>

export const SalesInvoiceLineItemSchema = Type.Object(
  {
    description: Type.String({
      maxLength: 100,
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    vatRate: Type.String({
      description: 'The vat rate to be applied to this line item.',
      examples: ['21.00'],
    }),
    unitPrice: AmountSchema,
    discount: Type.Optional(SalesInvoiceDiscountSchema),
  },
  { ref: 'sales-invoice-line-item' },
)

export type SalesInvoiceLineItem = Static<typeof SalesInvoiceLineItemSchema>

export const EntitySalesInvoiceSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
        examples: ['sales-invoice'],
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(SalesInvoiceTokenSchema),
    mode: Type.Optional(ModeSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    invoiceNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'When issued, an invoice number will be set for the sales invoice.',
          examples: ['INV-0000001'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          examples: ['pfl_QkEhN94Ba'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.String({ examples: ['draft'] })),
    eInvoiceStatus: Type.Optional(SalesInvoiceEInvoiceStatusSchema),
    vatScheme: Type.Optional(SalesInvoiceVatSchemeSchema),
    vatMode: Type.Optional(SalesInvoiceVatModeSchema),
    memo: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
          examples: ['This is a memo!'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
          },
        ),
        Type.Null(),
      ]),
    ),
    paymentTerm: Type.Optional(SalesInvoicePaymentTermSchema),
    paymentDetails: Type.Optional(
      Type.Any({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
    emailDetails: Type.Optional(SalesInvoiceEmailDetailsSchema),
    customerId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['cst_8wmqcHMN4U'],
      }),
    ),
    mandateId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['mdt_pWUnw6pkBN'],
      }),
    ),
    recipientIdentifier: Type.Optional(
      Type.String({
        description:
          "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
        examples: ['customer-xyz-0123'],
      }),
    ),
    recipient: Type.Optional(SalesInvoiceRecipientSchema),
    lines: Type.Optional(
      Type.Union([
        Type.Array(SalesInvoiceLineItemSchema, {
          description:
            'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
        }),
        Type.Null(),
      ]),
    ),
    discount: Type.Optional(SalesInvoiceDiscountSchema),
    isEInvoice: Type.Optional(
      Type.Boolean({
        description:
          "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
        examples: [false],
      }),
    ),
    amountDue: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The amount that is left to be paid.' })],
        { readOnly: true },
      ),
    ),
    subtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT before discounts.' })],
        { readOnly: true },
      ),
    ),
    totalAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total amount with VAT.' })], {
        readOnly: true,
      }),
    ),
    totalVatAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total VAT amount.' })], {
        readOnly: true,
      }),
    ),
    discountedSubtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT after discounts.' })],
        { readOnly: true },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    issuedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-03T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-04T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-11-01T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          invoicePayment: Type.Optional(UrlSchema),
          pdfLink: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          documentation: Type.Optional(UrlSchema),
          next: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          previous: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
          writeOnly: false,
        },
      ),
    ),
  },
  { ref: 'entity-sales-invoice' },
)

export type EntitySalesInvoice = Static<typeof EntitySalesInvoiceSchema>

export const SalesInvoiceStatusResponseSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('issuing'),
    Type.Literal('issued'),
    Type.Literal('pending-payment'),
    Type.Literal('paid'),
    Type.Literal('overdue'),
    Type.Literal('payment-reversed'),
    Type.Literal('cancelled'),
    Type.Literal('expired'),
    Type.Literal('failed'),
  ],
  {
    ref: 'sales-invoice-status-response',
    description: 'The current status of the invoice.',
    examples: ['draft'],
  },
)

export type SalesInvoiceStatusResponse = Static<typeof SalesInvoiceStatusResponseSchema>

export const SalesInvoicePaymentDetailsSourceSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('payment-link'), Type.Literal('payment')],
  {
    ref: 'sales-invoice-payment-details-source',
    description: 'The way through which the invoice is to be set to paid.',
    examples: ['payment-link'],
  },
)

export type SalesInvoicePaymentDetailsSource = Static<typeof SalesInvoicePaymentDetailsSourceSchema>

export const SalesInvoicePaymentDetailsSchema = Type.Object(
  {
    source: SalesInvoicePaymentDetailsSourceSchema,
    sourceReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
          examples: ['pl_d9fQur83kFdhH8hIhaZfq'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'sales-invoice-payment-details' },
)

export type SalesInvoicePaymentDetails = Static<typeof SalesInvoicePaymentDetailsSchema>

export const SalesInvoiceVatSchemeResponseSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('one-stop-shop')],
  {
    ref: 'sales-invoice-vat-scheme-response',
    description:
      'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
    examples: ['standard'],
  },
)

export type SalesInvoiceVatSchemeResponse = Static<typeof SalesInvoiceVatSchemeResponseSchema>

export const SalesInvoiceVatModeResponseSchema = Type.Union(
  [Type.Literal('exclusive'), Type.Literal('inclusive')],
  {
    ref: 'sales-invoice-vat-mode-response',
    description:
      'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
    examples: ['exclusive'],
  },
)

export type SalesInvoiceVatModeResponse = Static<typeof SalesInvoiceVatModeResponseSchema>

export const SalesInvoicePaymentTermResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('7 days'),
      Type.Literal('14 days'),
      Type.Literal('30 days'),
      Type.Literal('45 days'),
      Type.Literal('60 days'),
      Type.Literal('90 days'),
      Type.Literal('120 days'),
    ],
    {
      ref: 'sales-invoice-payment-term-response',
      description: 'The payment term to be set on the invoice.',
      examples: ['30 days'],
    },
  ),
  Type.Null(),
])

export type SalesInvoicePaymentTermResponse = Static<typeof SalesInvoicePaymentTermResponseSchema>

export const SalesInvoiceRecipientTypeResponseSchema = Type.Union(
  [Type.Literal('consumer'), Type.Literal('business')],
  {
    ref: 'sales-invoice-recipient-type-response',
    description:
      'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
    examples: ['consumer'],
  },
)

export type SalesInvoiceRecipientTypeResponse = Static<
  typeof SalesInvoiceRecipientTypeResponseSchema
>

export const SalesInvoiceRecipientLocaleResponseSchema = Type.Union(
  [
    Type.Literal('en_US'),
    Type.Literal('en_GB'),
    Type.Literal('nl_NL'),
    Type.Literal('nl_BE'),
    Type.Literal('de_DE'),
    Type.Literal('de_AT'),
    Type.Literal('de_CH'),
    Type.Literal('fr_FR'),
    Type.Literal('fr_BE'),
  ],
  {
    ref: 'sales-invoice-recipient-locale-response',
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    examples: ['nl_NL'],
  },
)

export type SalesInvoiceRecipientLocaleResponse = Static<
  typeof SalesInvoiceRecipientLocaleResponseSchema
>

export const SalesInvoiceRecipientResponseSchema = Type.Union([
  Type.Object(
    {
      type: SalesInvoiceRecipientTypeResponseSchema,
      title: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
            examples: ['Mrs.'],
          }),
          Type.Null(),
        ]),
      ),
      givenName: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
            examples: ['Jane'],
          }),
          Type.Null(),
        ]),
      ),
      familyName: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
            examples: ['Doe'],
          }),
          Type.Null(),
        ]),
      ),
      organizationName: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The trading name of the `business` type recipient.',
            examples: ['Organization Corp.'],
          }),
          Type.Null(),
        ]),
      ),
      organizationNumber: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
            examples: ['12345678'],
          }),
          Type.Null(),
        ]),
      ),
      vatNumber: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
            examples: ['NL123456789B01'],
          }),
          Type.Null(),
        ]),
      ),
      email: Type.String({
        description:
          'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        examples: ['example@email.com'],
      }),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the recipient.',
            examples: ['+0123456789'],
          }),
          Type.Null(),
        ]),
      ),
      streetAndNumber: Type.String({
        description: 'A street and street number.',
        examples: ['Keizersgracht 126'],
      }),
      streetAdditional: Type.Optional(
        Type.Union([
          Type.String({
            description: 'Any additional addressing details, for example an apartment number.',
            examples: ['4th floor'],
          }),
          Type.Null(),
        ]),
      ),
      postalCode: Type.String({ description: 'A postal code.', examples: ['5678AB'] }),
      city: Type.String({ description: "The recipient's city.", examples: ['Amsterdam'] }),
      region: Type.Optional(
        Type.Union([
          Type.String({ description: "The recipient's region.", examples: ['Noord-Holland'] }),
          Type.Null(),
        ]),
      ),
      country: Type.String({
        description:
          'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        examples: ['NL'],
      }),
      locale: SalesInvoiceRecipientLocaleResponseSchema,
    },
    { ref: 'sales-invoice-recipient-response' },
  ),
  Type.Null(),
])

export type SalesInvoiceRecipientResponse = Static<typeof SalesInvoiceRecipientResponseSchema>

export const SalesInvoiceDiscountTypeResponseSchema = Type.Union(
  [Type.Literal('amount'), Type.Literal('percentage')],
  {
    ref: 'sales-invoice-discount-type-response',
    description: 'The type of discount.',
    examples: ['amount'],
  },
)

export type SalesInvoiceDiscountTypeResponse = Static<typeof SalesInvoiceDiscountTypeResponseSchema>

export const SalesInvoiceDiscountResponseSchema = Type.Union([
  Type.Object(
    {
      type: SalesInvoiceDiscountTypeResponseSchema,
      value: Type.String({
        description:
          'A string containing an exact monetary amount in the given currency, or the percentage.',
        examples: ['10.00'],
      }),
    },
    { ref: 'sales-invoice-discount-response' },
  ),
  Type.Null(),
])

export type SalesInvoiceDiscountResponse = Static<typeof SalesInvoiceDiscountResponseSchema>

export const SalesInvoiceLineItemResponseSchema = Type.Object(
  {
    description: Type.String({
      maxLength: 100,
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    vatRate: Type.String({
      description: 'The vat rate to be applied to this line item.',
      examples: ['21.00'],
    }),
    unitPrice: AmountSchema,
    discount: Type.Optional(SalesInvoiceDiscountResponseSchema),
  },
  { ref: 'sales-invoice-line-item-response' },
)

export type SalesInvoiceLineItemResponse = Static<typeof SalesInvoiceLineItemResponseSchema>

export const EntitySalesInvoiceResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
        examples: ['sales-invoice'],
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(SalesInvoiceTokenSchema),
    mode: Type.Optional(ModeSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    invoiceNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'When issued, an invoice number will be set for the sales invoice.',
          examples: ['INV-0000001'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          examples: ['pfl_QkEhN94Ba'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.String({ examples: ['draft'] })),
    eInvoiceStatus: Type.Optional(SalesInvoiceEInvoiceStatusSchema),
    vatScheme: Type.Optional(SalesInvoiceVatSchemeResponseSchema),
    vatMode: Type.Optional(SalesInvoiceVatModeResponseSchema),
    memo: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
          examples: ['This is a memo!'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
          },
        ),
        Type.Null(),
      ]),
    ),
    paymentTerm: Type.Optional(SalesInvoicePaymentTermResponseSchema),
    paymentDetails: Type.Optional(
      Type.Any({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
    emailDetails: Type.Optional(SalesInvoiceEmailDetailsSchema),
    customerId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['cst_8wmqcHMN4U'],
      }),
    ),
    mandateId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['mdt_pWUnw6pkBN'],
      }),
    ),
    recipientIdentifier: Type.Optional(
      Type.String({
        description:
          "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
        examples: ['customer-xyz-0123'],
      }),
    ),
    recipient: Type.Optional(SalesInvoiceRecipientResponseSchema),
    lines: Type.Optional(
      Type.Union([
        Type.Array(SalesInvoiceLineItemResponseSchema, {
          description:
            'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
        }),
        Type.Null(),
      ]),
    ),
    discount: Type.Optional(SalesInvoiceDiscountResponseSchema),
    isEInvoice: Type.Optional(
      Type.Boolean({
        description:
          "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
        examples: [false],
      }),
    ),
    amountDue: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The amount that is left to be paid.' })],
        { readOnly: true },
      ),
    ),
    subtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT before discounts.' })],
        { readOnly: true },
      ),
    ),
    totalAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total amount with VAT.' })], {
        readOnly: true,
      }),
    ),
    totalVatAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total VAT amount.' })], {
        readOnly: true,
      }),
    ),
    discountedSubtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT after discounts.' })],
        { readOnly: true },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    issuedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-03T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-04T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-11-01T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          invoicePayment: Type.Optional(UrlSchema),
          pdfLink: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          documentation: Type.Optional(UrlSchema),
          next: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          previous: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
          writeOnly: false,
        },
      ),
    ),
  },
  { ref: 'entity-sales-invoice-response' },
)

export type EntitySalesInvoiceResponse = Static<typeof EntitySalesInvoiceResponseSchema>

export const SalesInvoicePaymentDetailsSourceResponseSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('payment-link'), Type.Literal('payment')],
  {
    ref: 'sales-invoice-payment-details-source-response',
    description: 'The way through which the invoice is to be set to paid.',
    examples: ['payment-link'],
  },
)

export type SalesInvoicePaymentDetailsSourceResponse = Static<
  typeof SalesInvoicePaymentDetailsSourceResponseSchema
>

export const SalesInvoicePaymentDetailsResponseSchema = Type.Object(
  {
    source: SalesInvoicePaymentDetailsSourceResponseSchema,
    sourceReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
          examples: ['pl_d9fQur83kFdhH8hIhaZfq'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'sales-invoice-payment-details-response' },
)

export type SalesInvoicePaymentDetailsResponse = Static<
  typeof SalesInvoicePaymentDetailsResponseSchema
>

export const SalesInvoiceResponseSchema = Type.Intersect(
  [
    EntitySalesInvoiceResponseSchema,
    Type.Object({
      status: Type.Optional(SalesInvoiceStatusResponseSchema),
      paymentDetails: Type.Optional(
        Type.Array(SalesInvoicePaymentDetailsResponseSchema, {
          description:
            'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
        }),
      ),
    }),
  ],
  { ref: 'sales-invoice-response' },
)

export type SalesInvoiceResponse = Static<typeof SalesInvoiceResponseSchema>

export const BusinessAccountTransferTokenSchema = Type.String({
  ref: 'businessAccountTransferToken',
  pattern: '^batrf_.+$',
  examples: ['batrf_87GByBuj4UCcUTEbs6aGJ'],
})

export type BusinessAccountTransferToken = Static<typeof BusinessAccountTransferTokenSchema>

export const TransferPartySchema = Type.Object(
  {
    fullName: Type.String({
      description: 'The full name of the account holder.',
      examples: ['Jan Jansen'],
    }),
    account: Type.Object(
      {
        iban: Type.String({
          description: 'The IBAN (International Bank Account Number) of the account holder.',
          examples: ['NL02ABNA0123456789'],
        }),
      },
      { description: 'The bank account details of the party.' },
    ),
  },
  {
    ref: 'transfer-party',
    description:
      "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
  },
)

export type TransferParty = Static<typeof TransferPartySchema>

export const BusinessAccountTransactionTokenSchema = Type.String({
  ref: 'businessAccountTransactionToken',
  pattern: '^batr_.+$',
  examples: ['batr_87GByBuj4UCcUTEbs6aGJ'],
})

export type BusinessAccountTransactionToken = Static<typeof BusinessAccountTransactionTokenSchema>

export const TransferSchemeTypeSchema = Type.Union(
  [Type.Literal('sepa-credit-inst'), Type.Literal('sepa-credit')],
  {
    ref: 'transfer-scheme-type',
    description:
      'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
    examples: ['sepa-credit-inst'],
  },
)

export type TransferSchemeType = Static<typeof TransferSchemeTypeSchema>

export const TransferSchemeSchema = Type.Object(
  { type: TransferSchemeTypeSchema },
  { ref: 'transfer-scheme', description: 'The scheme, as requested by the client.' },
)

export type TransferScheme = Static<typeof TransferSchemeSchema>

export const CreditDebitIndicatorSchema = Type.Union(
  [Type.Literal('credit'), Type.Literal('debit')],
  {
    ref: 'credit-debit-indicator',
    description:
      'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
    examples: ['debit'],
    readOnly: true,
  },
)

export type CreditDebitIndicator = Static<typeof CreditDebitIndicatorSchema>

export const TransferStatusSchema = Type.Union(
  [
    Type.Literal('requested'),
    Type.Literal('initiated'),
    Type.Literal('pending-review'),
    Type.Literal('processed'),
    Type.Literal('failed'),
    Type.Literal('blocked'),
    Type.Literal('returned'),
  ],
  {
    ref: 'transfer-status',
    description: 'The status of the transfer.',
    examples: ['initiated'],
    readOnly: true,
  },
)

export type TransferStatus = Static<typeof TransferStatusSchema>

export const StatusReasonCodeSchema = Type.Union(
  [Type.Literal('insufficient-funds'), Type.Literal('rejected'), Type.Literal('error')],
  {
    ref: 'status-reason-code',
    description:
      "A machine-readable code indicating the reason for the transfer's terminal status.",
    examples: ['insufficient-funds'],
  },
)

export type StatusReasonCode = Static<typeof StatusReasonCodeSchema>

export const StatusReasonCodeResponseSchema = Type.Union(
  [Type.Literal('insufficient-funds'), Type.Literal('rejected'), Type.Literal('error')],
  {
    ref: 'status-reason-code-response',
    description:
      "A machine-readable code indicating the reason for the transfer's terminal status.",
    examples: ['insufficient-funds'],
  },
)

export type StatusReasonCodeResponse = Static<typeof StatusReasonCodeResponseSchema>

export const StatusReason2Schema = Type.Union([
  Type.Object(
    {
      code: Type.Optional(StatusReasonCodeResponseSchema),
      message: Type.Optional(
        Type.String({
          description:
            'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
          examples: ['The creditor account does not exist.'],
        }),
      ),
    },
    {
      ref: 'status-reason-2',
      description:
        'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
      readOnly: true,
    },
  ),
  Type.Null(),
])

export type StatusReason2 = Static<typeof StatusReason2Schema>

export const StatusHistoryEntrySchema = Type.Object(
  {
    status: TransferStatusSchema,
    createdAt: CreatedAtSchema,
    statusReason: Type.Optional(StatusReason2Schema),
  },
  {
    ref: 'status-history-entry',
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  },
)

export type StatusHistoryEntry = Static<typeof StatusHistoryEntrySchema>

export const EntityTransferSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
        examples: ['business-account-transfer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(BusinessAccountTransferTokenSchema),
    mode: Type.Optional(ModeSchema),
    debtorIban: Type.Optional(
      Type.String({
        description:
          "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
        examples: ['NL55MLLE0123456789'],
        writeOnly: true,
      }),
    ),
    debtor: Type.Optional(TransferPartySchema),
    creditor: Type.Optional(TransferPartySchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^(?![:\\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\\s]*[a-zA-Z0-9/\\-?:().,'+_ ]*)?$",
          maxLength: 140,
          description:
            "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
          examples: ['Invoice 12345'],
        }),
        Type.Null(),
      ]),
    ),
    businessAccountTransactionId: Type.Optional(BusinessAccountTransactionTokenSchema),
    transferScheme: Type.Optional(TransferSchemeSchema),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
    status: Type.Optional(TransferStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(StatusHistoryEntrySchema, {
        description: 'A chronological list of status transitions the transfer has gone through.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    statusReason: Type.Optional(StatusReason2Schema),
    metadata: Type.Optional(MetadataSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
  },
  { ref: 'entity-transfer' },
)

export type EntityTransfer = Static<typeof EntityTransferSchema>

export const TransferSchemeTypeResponseSchema = Type.Union(
  [Type.Literal('sepa-credit-inst'), Type.Literal('sepa-credit')],
  {
    ref: 'transfer-scheme-type-response',
    description:
      'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
    examples: ['sepa-credit-inst'],
  },
)

export type TransferSchemeTypeResponse = Static<typeof TransferSchemeTypeResponseSchema>

export const TransferSchemeResponseSchema = Type.Object(
  { type: TransferSchemeTypeResponseSchema },
  { ref: 'transfer-scheme-response', description: 'The scheme, as requested by the client.' },
)

export type TransferSchemeResponse = Static<typeof TransferSchemeResponseSchema>

export const StatusHistoryEntryResponseSchema = Type.Object(
  {
    status: TransferStatusSchema,
    createdAt: CreatedAtSchema,
    statusReason: Type.Optional(StatusReason2Schema),
  },
  {
    ref: 'status-history-entry-response',
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  },
)

export type StatusHistoryEntryResponse = Static<typeof StatusHistoryEntryResponseSchema>

export const EntityTransferResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
        examples: ['business-account-transfer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(BusinessAccountTransferTokenSchema),
    mode: Type.Optional(ModeSchema),
    debtorIban: Type.Optional(
      Type.String({
        description:
          "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
        examples: ['NL55MLLE0123456789'],
        writeOnly: true,
      }),
    ),
    debtor: Type.Optional(TransferPartySchema),
    creditor: Type.Optional(TransferPartySchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          pattern: "^(?![:\\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\\s]*[a-zA-Z0-9/\\-?:().,'+_ ]*)?$",
          maxLength: 140,
          description:
            "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
          examples: ['Invoice 12345'],
        }),
        Type.Null(),
      ]),
    ),
    businessAccountTransactionId: Type.Optional(BusinessAccountTransactionTokenSchema),
    transferScheme: Type.Optional(TransferSchemeResponseSchema),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
    status: Type.Optional(TransferStatusSchema),
    statusHistory: Type.Optional(
      Type.Array(StatusHistoryEntryResponseSchema, {
        description: 'A chronological list of status transitions the transfer has gone through.',
        readOnly: true,
      }),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    statusReason: Type.Optional(StatusReason2Schema),
    metadata: Type.Optional(MetadataSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
  },
  { ref: 'entity-transfer-response' },
)

export type EntityTransferResponse = Static<typeof EntityTransferResponseSchema>

export const TransferResponseSchema = EntityTransferResponseSchema

export type TransferResponse = Static<typeof TransferResponseSchema>

export const DraftTransferTokenSchema = Type.String({
  ref: 'draftTransferToken',
  pattern: '^badrt_.+$',
  examples: ['badrt_87GByBuj4UCcUTEbs6aGJ'],
})

export type DraftTransferToken = Static<typeof DraftTransferTokenSchema>

export const DraftTransferPartySchema = Type.Object(
  {
    fullName: Type.String({
      maxLength: 70,
      description: 'The full name of the account holder.',
      examples: ['Jan Jansen'],
    }),
    account: Type.Object(
      {
        iban: Type.String({
          pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9]+$',
          description: 'The IBAN (International Bank Account Number) of the account holder.',
          examples: ['NL02ABNA0123456789'],
        }),
      },
      { description: 'The bank account details of the party.' },
    ),
  },
  {
    ref: 'draft-transfer-party',
    description:
      "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
  },
)

export type DraftTransferParty = Static<typeof DraftTransferPartySchema>

export const DraftTransferStatusSchema = Type.Union(
  [Type.Literal('pending-review'), Type.Literal('approved'), Type.Literal('declined')],
  {
    ref: 'draft-transfer-status',
    description: 'The status of the draft transfer.',
    examples: ['pending-review'],
  },
)

export type DraftTransferStatus = Static<typeof DraftTransferStatusSchema>

export const DraftTransferStatusReasonCodeSchema = Type.Union(
  [
    Type.Literal('deleted-by-creator'),
    Type.Literal('declined-by-initiator'),
    Type.Literal('account-closed'),
  ],
  {
    ref: 'draft-transfer-status-reason-code',
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    examples: ['deleted-by-creator'],
  },
)

export type DraftTransferStatusReasonCode = Static<typeof DraftTransferStatusReasonCodeSchema>

export const DraftTransferStatusReasonCodeResponseSchema = Type.Union(
  [
    Type.Literal('deleted-by-creator'),
    Type.Literal('declined-by-initiator'),
    Type.Literal('account-closed'),
  ],
  {
    ref: 'draft-transfer-status-reason-code-response',
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    examples: ['deleted-by-creator'],
  },
)

export type DraftTransferStatusReasonCodeResponse = Static<
  typeof DraftTransferStatusReasonCodeResponseSchema
>

export const DraftTransferStatusReasonSchema = Type.Union([
  Type.Object(
    {
      code: DraftTransferStatusReasonCodeResponseSchema,
      message: Type.String({
        description:
          "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
        examples: ['The draft transfer has been deleted by the user who created it'],
      }),
    },
    {
      ref: 'draft-transfer-status-reason',
      description:
        "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
      readOnly: true,
    },
  ),
  Type.Null(),
])

export type DraftTransferStatusReason = Static<typeof DraftTransferStatusReasonSchema>

export const EntityDraftTransferSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
        examples: ['business-account-draft-transfer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(DraftTransferTokenSchema),
    mode: Type.Optional(ModeSchema),
    debtorIban: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$',
        description: "The IBAN of the debtor's (sender) Mollie Business Account.",
        examples: ['NL55MLLE0123456789'],
        writeOnly: true,
      }),
    ),
    debtor: Type.Optional(DraftTransferPartySchema),
    creditor: Type.Optional(DraftTransferPartySchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 140,
          description:
            'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
          examples: ['Invoice 12345'],
        }),
        Type.Null(),
      ]),
    ),
    scheduledExecutionDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
          examples: ['2025-03-01'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(DraftTransferStatusSchema),
    statusReason: Type.Optional(DraftTransferStatusReasonSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    approvedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    declinedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Object(
            {
              href: Type.Optional(
                Type.String({
                  examples: [
                    'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
                  ],
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['application/hal+json'] })),
            },
            { description: 'The URL to this draft transfer.' },
          ),
        },
        { description: 'Links to related resources.', readOnly: true },
      ),
    ),
  },
  { ref: 'entity-draft-transfer' },
)

export type EntityDraftTransfer = Static<typeof EntityDraftTransferSchema>

export const DraftTransferStatusResponseSchema = Type.Union(
  [Type.Literal('pending-review'), Type.Literal('approved'), Type.Literal('declined')],
  {
    ref: 'draft-transfer-status-response',
    description: 'The status of the draft transfer.',
    examples: ['pending-review'],
  },
)

export type DraftTransferStatusResponse = Static<typeof DraftTransferStatusResponseSchema>

export const EntityDraftTransferResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
        examples: ['business-account-draft-transfer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(DraftTransferTokenSchema),
    mode: Type.Optional(ModeSchema),
    debtorIban: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$',
        description: "The IBAN of the debtor's (sender) Mollie Business Account.",
        examples: ['NL55MLLE0123456789'],
        writeOnly: true,
      }),
    ),
    debtor: Type.Optional(DraftTransferPartySchema),
    creditor: Type.Optional(DraftTransferPartySchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 140,
          description:
            'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
          examples: ['Invoice 12345'],
        }),
        Type.Null(),
      ]),
    ),
    scheduledExecutionDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
          examples: ['2025-03-01'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(DraftTransferStatusResponseSchema),
    statusReason: Type.Optional(DraftTransferStatusReasonSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    approvedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    declinedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deletedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
          examples: ['2025-01-01T12:05:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Object(
            {
              href: Type.Optional(
                Type.String({
                  examples: [
                    'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
                  ],
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['application/hal+json'] })),
            },
            { description: 'The URL to this draft transfer.' },
          ),
        },
        { description: 'Links to related resources.', readOnly: true },
      ),
    ),
  },
  { ref: 'entity-draft-transfer-response' },
)

export type EntityDraftTransferResponse = Static<typeof EntityDraftTransferResponseSchema>

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export type DraftTransferResponse = Static<typeof DraftTransferResponseSchema>

export const BusinessAccountTokenSchema = Type.String({
  ref: 'businessAccountToken',
  pattern: '^ba_.+$',
  examples: ['ba_nopqrstuvwxyz23456789A'],
})

export type BusinessAccountToken = Static<typeof BusinessAccountTokenSchema>

export const AccountDetailsSchema = Type.Object(
  {
    accountHolderName: Type.String({
      description: 'The name of the account holder.',
      examples: ['Mollie B.V.'],
    }),
    name: Type.Optional(
      Type.String({ description: 'A name of the account.', examples: ['Main Checking Account'] }),
    ),
    currency: Type.String({
      description: 'The currency of the account in ISO 4217 format.',
      examples: ['EUR'],
    }),
    iban: Type.String({
      description: 'The IBAN (International Bank Account Number) of the account.',
      examples: ['NL95MLLE1234567890'],
    }),
    bic: Type.Optional(
      Type.String({
        description: 'The BIC (Bank Identifier Code) of the account.',
        examples: ['MLLENL2AXXX'],
      }),
    ),
  },
  {
    ref: 'account-details',
    description:
      'The account holder details and bank account information for the business account.',
  },
)

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const BalanceSchema = Type.Object(
  { total: AmountSchema },
  { ref: 'balance', description: 'The balance of the business account.' },
)

export type Balance = Static<typeof BalanceSchema>

export const AccountStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('blocked'), Type.Literal('closed')],
  {
    ref: 'account-status',
    description: 'The status of the business account.',
    examples: ['active'],
    readOnly: true,
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const EntityBusinessAccountSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
        examples: ['business-account'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(BusinessAccountTokenSchema),
    accountDetails: Type.Optional(AccountDetailsSchema),
    balance: Type.Optional(BalanceSchema),
    status: Type.Optional(AccountStatusSchema),
    mode: Type.Optional(ModeSchema),
    createdAt: Type.Optional(CreatedAtSchema),
  },
  { ref: 'entity-business-account' },
)

export type EntityBusinessAccount = Static<typeof EntityBusinessAccountSchema>

export const BusinessAccountResponseSchema = Type.Intersect(
  [
    EntityBusinessAccountSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Object(
          { self: UrlSchema, documentation: UrlSchema },
          {
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'business-account-response' },
)

export type BusinessAccountResponse = Static<typeof BusinessAccountResponseSchema>

export const DisputeTokenSchema = Type.String({ ref: 'disputeToken', examples: ['dsp_5B8cwPMGnU'] })

export type DisputeToken = Static<typeof DisputeTokenSchema>

export const DisputeStatusSchema = Type.Union(
  [
    Type.Literal('open'),
    Type.Literal('response-required'),
    Type.Literal('under-review'),
    Type.Literal('lost'),
    Type.Literal('won'),
  ],
  {
    ref: 'dispute-status',
    description: 'The current status of the dispute.',
    examples: ['response-required'],
  },
)

export type DisputeStatus = Static<typeof DisputeStatusSchema>

export const EntityDisputeSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      examples: ['dispute'],
      readOnly: true,
    }),
    id: DisputeTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp of the latest accepted update to the dispute.',
      examples: ['2026-01-15T10:30:00Z'],
      readOnly: true,
    }),
    responseDueBefore: Type.String({
      format: 'date-time',
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
    reason: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description: 'The reason code received from the payment method provider.',
            examples: ['4855'],
            readOnly: true,
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'A human-readable description of the dispute reason.',
            examples: ['Goods or services not provided or not as described'],
            readOnly: true,
          }),
        ),
      },
      { description: 'Details about the dispute reason.', readOnly: true },
    ),
    status: DisputeStatusSchema,
    amount: AmountSchema,
    paymentId: PaymentTokenSchema,
    _links: Type.Object(
      {
        self: Type.Optional(UrlSchema),
        payment: Type.Optional(UrlSchema),
        defenses: Type.Optional(UrlSchema),
        documentation: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-dispute' },
)

export type EntityDispute = Static<typeof EntityDisputeSchema>

export const FileTokenSchema = Type.String({ ref: 'fileToken', examples: ['file_1A2B3C4D5E'] })

export type FileToken = Static<typeof FileTokenSchema>

export const FilePurposeSchema = Type.Literal('dispute-evidence', {
  ref: 'file-purpose',
  description: 'The purpose of the file.',
  examples: ['dispute-evidence'],
})

export type FilePurpose = Static<typeof FilePurposeSchema>

export const FileStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('accepted'),
    Type.Literal('rejected'),
    Type.Literal('failed'),
  ],
  { ref: 'file-status', description: 'The current status of the file.', examples: ['accepted'] },
)

export type FileStatus = Static<typeof FileStatusSchema>

export const FilePurposeResponseSchema = Type.Literal('dispute-evidence', {
  ref: 'file-purpose-response',
  description: 'The purpose of the file.',
  examples: ['dispute-evidence'],
})

export type FilePurposeResponse = Static<typeof FilePurposeResponseSchema>

export const EntityFileSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      examples: ['file'],
      readOnly: true,
    }),
    id: FileTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    expiresAt: Type.String({
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
    filename: Type.String({
      description: 'The original filename.',
      examples: ['shipping-receipt.pdf'],
      readOnly: true,
    }),
    sizeInBytes: Type.Integer({
      description: 'File size in bytes.',
      examples: [8429],
      readOnly: true,
    }),
    purpose: FilePurposeResponseSchema,
    profileId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.',
        examples: ['pfl_5B8cwPMGnU'],
        readOnly: true,
      }),
    ),
    status: FileStatusSchema,
    statusReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
          examples: ['The file has been accepted as valid evidence.'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-file' },
)

export type EntityFile = Static<typeof EntityFileSchema>

export const EntityPayoutResponseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
    id: Type.String({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
    balanceId: Type.String({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
    amount: Type.Optional(AmountNullableSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The description that will appear on the bank statement for this payout.',
          examples: ['My payout description'],
        }),
        Type.Null(),
      ]),
    ),
    status: PayoutStatusSchema,
    statusReason: PayoutStatusReasonSchema,
    createdAt: CreatedAtSchema,
    initiatedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
          examples: ['2024-03-20T09:13:40+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
          examples: ['2024-03-20T14:00:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
          examples: [null],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mode: ModeSchema,
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-payout-response' },
)

export type EntityPayoutResponse = Static<typeof EntityPayoutResponseSchema>

export const EntityWebhookEventSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
      examples: ['event'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The identifier uniquely referring to this event.',
      examples: ['event_GvJ8WHrp5isUdRub9CJyH'],
      readOnly: true,
    }),
    type: WebhookEventTypesResponseSchema,
    entityId: Type.String({
      description: 'The entity token that triggered the event',
      examples: ['pl_qng5gbbv8NAZ5gpM5ZYgx'],
      readOnly: true,
    }),
    createdAt: Type.String({
      description: "The event's date time of creation.",
      examples: ['2024-06-10T14:23:45+00:00'],
      readOnly: true,
    }),
    _embedded: Type.Optional(
      Type.Union([
        Type.Object(
          {
            entity: Type.Optional(
              Type.Union([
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
          },
          { description: 'Full payload of the event.', readOnly: true },
        ),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema, entity: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-webhook-event' },
)

export type EntityWebhookEvent = Static<typeof EntityWebhookEventSchema>

export const ConnectBalanceTransferTokenSchema = Type.String({
  ref: 'connectBalanceTransferToken',
  pattern: '^cbtr_.+$',
  examples: ['cbtr_j8NvRAM2WNZtsykpLEX8J'],
})

export type ConnectBalanceTransferToken = Static<typeof ConnectBalanceTransferTokenSchema>

export const BalanceTransferPartyTypeSchema = Type.Literal('organization', {
  ref: 'balance-transfer-party-type',
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
  examples: ['organization'],
})

export type BalanceTransferPartyType = Static<typeof BalanceTransferPartyTypeSchema>

export const EntityBalanceTransferPartySchema = Type.Object(
  {
    type: BalanceTransferPartyTypeSchema,
    id: OrganizationTokenSchema,
    description: Type.String({
      maxLength: 255,
      description:
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
      examples: ['Invoice fee'],
    }),
  },
  {
    ref: 'entity-balance-transfer-party',
    description: 'A party involved in the balance transfer, either the sender or the receiver.',
  },
)

export type EntityBalanceTransferParty = Static<typeof EntityBalanceTransferPartySchema>

export const BalanceTransferStatusSchema = Type.Union(
  [Type.Literal('created'), Type.Literal('failed'), Type.Literal('succeeded')],
  {
    ref: 'balance-transfer-status',
    description: 'The status of the transfer.',
    examples: ['created'],
    readOnly: true,
  },
)

export type BalanceTransferStatus = Static<typeof BalanceTransferStatusSchema>

export const BalanceTransferStatusReasonSchema = Type.Union(
  [
    Type.Literal('request_created'),
    Type.Literal('success'),
    Type.Literal('source_not_allowed'),
    Type.Literal('destination_not_allowed'),
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_source_balance'),
    Type.Literal('invalid_destination_balance'),
    Type.Literal('transfer_request_expired'),
    Type.Literal('transfer_limit_reached'),
  ],
  {
    ref: 'balance-transfer-status-reason',
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    examples: ['insufficient_funds'],
  },
)

export type BalanceTransferStatusReason = Static<typeof BalanceTransferStatusReasonSchema>

export const BalanceTransferCategorySchema = Type.Union(
  [
    Type.Literal('invoice_collection'),
    Type.Literal('purchase'),
    Type.Literal('chargeback'),
    Type.Literal('refund'),
    Type.Literal('service_penalty'),
    Type.Literal('discount_compensation'),
    Type.Literal('manual_correction'),
    Type.Literal('other_fee'),
  ],
  {
    ref: 'balance-transfer-category',
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    examples: ['invoice_collection'],
  },
)

export type BalanceTransferCategory = Static<typeof BalanceTransferCategorySchema>

export const EntityBalanceTransferSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      examples: ['connect-balance-transfer'],
      readOnly: true,
    }),
    id: ConnectBalanceTransferTokenSchema,
    amount: AmountSchema,
    source: EntityBalanceTransferPartySchema,
    destination: EntityBalanceTransferPartySchema,
    description: Type.String({
      maxLength: 255,
      description: 'The transfer description for initiating party.',
      examples: ['Invoice fee'],
    }),
    status: BalanceTransferStatusSchema,
    statusReason: Type.Object(
      {
        code: BalanceTransferStatusReasonSchema,
        message: Type.String({
          description: 'A description of the status reason, localized according to the transfer.',
          examples: ['Insufficient funds in the source balance.'],
        }),
      },
      {
        description: 'The reason for the current status of the transfer, if applicable.',
        readOnly: true,
      },
    ),
    category: Type.Optional(BalanceTransferCategorySchema),
    metadata: Type.Optional(
      Type.Any({
        description:
          'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
        examples: [{ order_id: 12345, customer_id: 9876 }],
      }),
    ),
    createdAt: CreatedAtSchema,
    executedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(OauthTestmodeCreateSchema),
    mode: ModeSchema,
  },
  { ref: 'entity-balance-transfer' },
)

export type EntityBalanceTransfer = Static<typeof EntityBalanceTransferSchema>

export const ExtraParameterParametersSchema = Type.Object(
  {
    applePayPaymentToken: Type.Optional(
      Type.String({
        description:
          'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
        examples: ['{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}'],
        writeOnly: true,
      }),
    ),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
          examples: ['2025-12-08'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    company: Type.Optional(
      Type.Object(
        {
          registrationNumber: Type.Optional(
            Type.String({
              description: "The organization's registration number.",
              examples: ['12345678'],
            }),
          ),
          vatNumber: Type.Optional(
            Type.String({
              description: "The organization's VAT number.",
              examples: ['NL123456789B01'],
            }),
          ),
          entityType: Type.Optional(
            Type.String({ description: "The organization's entity type.", examples: ['LLC'] }),
          ),
        },
        {
          description:
            "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
          writeOnly: true,
        },
      ),
    ),
    cardToken: Type.Optional(
      Type.String({
        description:
          "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
        examples: ['tkn_12345'],
        writeOnly: true,
      }),
    ),
    googlePayPaymentToken: Type.Optional(
      Type.String({
        description:
          'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
        examples: [
          '{"signature": "MEYCIQCv...", "protocolVersion": "ECv2", "signedMessage": "{\\"encryptedMessage\\":\\"...\\",\\"ephemeralPublicKey\\":\\"...\\",\\"tag\\":\\"...\\"}"}',
        ],
        writeOnly: true,
      }),
    ),
    voucherNumber: Type.Optional(
      Type.String({
        description: 'Number of the voucher.',
        examples: ['1234567890'],
        writeOnly: true,
      }),
    ),
    voucherPin: Type.Optional(
      Type.String({
        description:
          'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
        examples: ['1234'],
        writeOnly: true,
      }),
    ),
    consumerDateOfBirth: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
        examples: ['2000-01-01'],
        writeOnly: true,
      }),
    ),
    extraMerchantData: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
          writeOnly: true,
        },
      ),
    ),
    sessionId: Type.Optional(
      Type.String({
        description:
          'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
        examples: ['...'],
        writeOnly: true,
      }),
    ),
    digitalGoods: Type.Optional(
      Type.Boolean({
        description:
          "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
        examples: [true],
        writeOnly: true,
      }),
    ),
    customerReference: Type.Optional(
      Type.String({
        description:
          "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
        examples: ['1234567890'],
        writeOnly: true,
      }),
    ),
    terminalId: Type.Optional(
      Type.String({
        description:
          'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
        examples: ['term_1234567890'],
        writeOnly: true,
      }),
    ),
  },
  { ref: 'extra-parameter-parameters' },
)

export type ExtraParameterParameters = Static<typeof ExtraParameterParametersSchema>

export const PaymentRequestSchema = Type.Intersect(
  [
    EntityPaymentSchema,
    Type.Object({}, { required: ['amount', 'description'] }),
    Type.Object({
      method: Type.Optional(
        Type.Union([MethodSchema, Type.Array(MethodSchema)], {
          description:
            "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
        }),
      ),
    }),
    ExtraParameterParametersSchema,
  ],
  { ref: 'payment-request' },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const DescriptionSchema = Type.String({
  ref: 'description',
  maxLength: 255,
  description:
    'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
  examples: ['Chess Board'],
})

export type Description = Static<typeof DescriptionSchema>

export const RedirectUrlSchema = Type.Union([
  Type.String({
    ref: 'redirectUrl',
    description:
      'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
    examples: ['https://example.org/redirect'],
  }),
  Type.Null(),
])

export type RedirectUrl = Static<typeof RedirectUrlSchema>

export const CancelUrlSchema = Type.Union([
  Type.String({
    ref: 'cancelUrl',
    description:
      'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
    examples: ['https://example.org/cancel'],
  }),
  Type.Null(),
])

export type CancelUrl = Static<typeof CancelUrlSchema>

export const WebhookUrlSchema = Type.Union([
  Type.String({
    ref: 'webhookUrl',
    description:
      "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
    examples: ['https://example.org/webhooks'],
  }),
  Type.Null(),
])

export type WebhookUrl = Static<typeof WebhookUrlSchema>

export const MethodRequestSchema = Type.Union([MethodSchema, Type.Array(MethodSchema)], {
  ref: 'method-request',
  description:
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
})

export type MethodRequest = Static<typeof MethodRequestSchema>

export const Locale2Schema = Type.Union([LocaleSchema, Type.Null()])

export type Locale2 = Static<typeof Locale2Schema>

export const DueDateSchema = Type.Union([
  Type.String({
    ref: 'dueDate',
    description:
      'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
    examples: ['2025-01-01'],
    writeOnly: true,
  }),
  Type.Null(),
])

export type DueDate = Static<typeof DueDateSchema>

export const RestrictPaymentMethodsToCountrySchema = Type.Union([
  Type.String({
    ref: 'restrictPaymentMethodsToCountry',
    description:
      "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
    examples: ['NL'],
  }),
  Type.Null(),
])

export type RestrictPaymentMethodsToCountry = Static<typeof RestrictPaymentMethodsToCountrySchema>

export const IssuerSchema = Type.Union([
  Type.String({
    ref: 'issuer',
    description:
      '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
    examples: ['ideal_INGBNL2A'],
    writeOnly: true,
  }),
  Type.Null(),
])

export type Issuer = Static<typeof IssuerSchema>

export const BillingAddressSchema = Type.Intersect(
  [
    PaymentAddressSchema,
    Type.Object({
      organizationName: Type.Optional(
        Type.Any({
          description:
            'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
        }),
      ),
    }),
  ],
  {
    ref: 'billingAddress',
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
  },
)

export type BillingAddress = Static<typeof BillingAddressSchema>

export const ShippingAddressSchema = PaymentAddressSchema

export type ShippingAddress = Static<typeof ShippingAddressSchema>

export const ProfileIdSchema = ProfileTokenSchema

export type ProfileId = Static<typeof ProfileIdSchema>

export const UnmatchedCreditTransferTokenSchema = Type.String({
  ref: 'unmatchedCreditTransferToken',
  pattern: '^uct_.+$',
  examples: ['uct_abcDEFghij123456789'],
})

export type UnmatchedCreditTransferToken = Static<typeof UnmatchedCreditTransferTokenSchema>

export const UnmatchedCreditTransferStatusSchema = Type.Union(
  [
    Type.Literal('received'),
    Type.Literal('matched'),
    Type.Literal('returned'),
    Type.Literal('expired'),
  ],
  { ref: 'unmatched-credit-transfer-status', examples: ['received'] },
)

export type UnmatchedCreditTransferStatus = Static<typeof UnmatchedCreditTransferStatusSchema>

export const EntityUnmatchedCreditTransferSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      examples: ['unmatched-credit-transfer'],
      readOnly: true,
    }),
    id: UnmatchedCreditTransferTokenSchema,
    profileId: ProfileTokenSchema,
    amount: AmountSchema,
    source: Type.Object(
      {
        format: Type.String({
          description: 'The format of the source account. Currently always `iban`.',
          examples: ['iban'],
        }),
        accountHolderName: Type.String({
          description: 'The name of the account holder who sent the unmatched credit transfer.',
          examples: ['Jan Jansen'],
        }),
        iban: Type.String({
          description: "The IBAN of the sender's bank account.",
          examples: ['NL91ABNA0417164300'],
        }),
        bic: Type.String({ description: "The BIC of the sender's bank.", examples: ['ABNANL2A'] }),
      },
      { description: 'Details about the sender of the credit transfer.', readOnly: true },
    ),
    remittanceInformation: Type.Object(
      {
        unstructured: Type.Optional(
          Type.String({
            description:
              'Unstructured remittance information, such as a free-text payment description.',
            examples: [''],
          }),
        ),
        references: Type.Optional(
          Type.Object(
            {
              creditorReference: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The creditor reference.',
                    examples: ['RF33678094651239'],
                  }),
                  Type.Null(),
                ]),
              ),
              endToEndId: Type.Optional(
                Type.String({
                  description: 'The end-to-end identifier.',
                  examples: ['NOTPROVIDED'],
                }),
              ),
            },
            { description: 'Structured references provided with the unmatched credit transfer.' },
          ),
        ),
      },
      {
        description: 'Remittance information provided with the unmatched credit transfer.',
        readOnly: true,
      },
    ),
    status: UnmatchedCreditTransferStatusSchema,
    createdAt: CreatedAtSchema,
    expiresAt: Type.String({
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-22T09:13:37+00:00'],
      readOnly: true,
    }),
    paymentIds: Type.Optional(
      Type.Array(PaymentTokenSchema, {
        description:
          'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
        readOnly: true,
      }),
    ),
    _links: Type.Object(
      {
        self: Type.Optional(
          Type.Object(
            {
              href: Type.Optional(
                Type.String({
                  examples: [
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                  ],
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['application/hal+json'] })),
            },
            { description: 'The URL to this unmatched credit transfer.' },
          ),
        ),
        documentation: Type.Optional(
          Type.Object(
            {
              href: Type.Optional(
                Type.String({
                  examples: ['https://docs.mollie.com/reference/get-unmatched-credit-transfer'],
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['text/html'] })),
            },
            { description: 'The URL to the documentation of this endpoint.' },
          ),
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  },
  { ref: 'entity-unmatched-credit-transfer' },
)

export type EntityUnmatchedCreditTransfer = Static<typeof EntityUnmatchedCreditTransferSchema>

export const UnmatchedCreditTransferMatchRequestSchema = Type.Object(
  {
    paymentIds: Type.Array(PaymentTokenSchema, {
      description: 'The IDs of the payments to match against the unmatched credit transfer.',
    }),
  },
  { ref: 'unmatched-credit-transfer-match-request' },
)

export type UnmatchedCreditTransferMatchRequest = Static<
  typeof UnmatchedCreditTransferMatchRequestSchema
>

export const UnmatchedCreditTransferActionTokenSchema = Type.String({
  ref: 'unmatchedCreditTransferActionToken',
  pattern: '^uct-act_.+$',
  examples: ['uct-act_xyz789'],
})

export type UnmatchedCreditTransferActionToken = Static<
  typeof UnmatchedCreditTransferActionTokenSchema
>

export const UnmatchedCreditTransferActionTypeSchema = Type.Union(
  [Type.Literal('match'), Type.Literal('return')],
  { ref: 'unmatched-credit-transfer-action-type' },
)

export type UnmatchedCreditTransferActionType = Static<
  typeof UnmatchedCreditTransferActionTypeSchema
>

export const UnmatchedCreditTransferActionStatusSchema = Type.Literal('pending', {
  ref: 'unmatched-credit-transfer-action-status',
})

export type UnmatchedCreditTransferActionStatus = Static<
  typeof UnmatchedCreditTransferActionStatusSchema
>

export const EntityUnmatchedCreditTransferActionSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description: 'The resource type of the object.',
        examples: ['unmatched-credit-transfer-action'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(UnmatchedCreditTransferActionTokenSchema),
    unmatchedCreditTransferId: Type.Optional(UnmatchedCreditTransferTokenSchema),
    action: Type.Optional(UnmatchedCreditTransferActionTypeSchema),
    status: Type.Optional(UnmatchedCreditTransferActionStatusSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    details: Type.Optional(
      Type.Object(
        {
          paymentIds: Type.Optional(
            Type.Array(PaymentTokenSchema, {
              description: 'The IDs of the payments matched to the unmatched credit transfer.',
            }),
          ),
        },
        { description: 'Additional details about the action.', readOnly: true },
      ),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(
                  Type.String({
                    examples: [
                      'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
                    ],
                  }),
                ),
                type: Type.Optional(Type.String({ examples: ['application/hal+json'] })),
              },
              { description: 'The URL to this action.' },
            ),
          ),
          documentation: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(
                  Type.String({
                    examples: ['https://docs.mollie.com/reference/match-unmatched-credit-transfer'],
                  }),
                ),
                type: Type.Optional(Type.String({ examples: ['text/html'] })),
              },
              { description: 'The URL to the documentation of this endpoint.' },
            ),
          ),
        },
        { description: 'Links to related resources.', readOnly: true },
      ),
    ),
  },
  { ref: 'entity-unmatched-credit-transfer-action' },
)

export type EntityUnmatchedCreditTransferAction = Static<
  typeof EntityUnmatchedCreditTransferActionSchema
>

export const UnmatchedCreditTransferActionResponseSchema = Type.Intersect(
  [
    EntityUnmatchedCreditTransferActionSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'unmatchedCreditTransferId',
          'action',
          'status',
          'createdAt',
          '_links',
        ],
      },
    ),
  ],
  { ref: 'unmatched-credit-transfer-action-response' },
)

export type UnmatchedCreditTransferActionResponse = Static<
  typeof UnmatchedCreditTransferActionResponseSchema
>

export const SessionTokenSchema = Type.String({
  ref: 'sessionToken',
  pattern: '^sess_.+$',
  examples: ['sess_82jFYDTrLcCQV68NLDvMJ'],
})

export type SessionToken = Static<typeof SessionTokenSchema>

export const SessionStatusSchema = Type.Union(
  [Type.Literal('open'), Type.Literal('completed'), Type.Literal('expired')],
  {
    ref: 'session-status',
    description: "The Checkout Session's status.",
    examples: ['open'],
    readOnly: true,
  },
)

export type SessionStatus = Static<typeof SessionStatusSchema>

export const SessionLineItemSchema = Type.Object(
  {
    type: Type.Optional(PaymentLineTypeResponseSchema),
    description: Type.String({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    quantityUnit: Type.Optional(
      Type.String({
        description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
        examples: ['pcs'],
      }),
    ),
    unitPrice: AmountSchema,
    discountAmount: Type.Optional(AmountSchema),
    totalAmount: AmountSchema,
    vatRate: Type.Optional(
      Type.String({
        description:
          'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
        examples: ['21.00'],
      }),
    ),
    vatAmount: Type.Optional(AmountSchema),
    sku: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'The SKU, EAN, ISBN or UPC of the product sold.',
        examples: ['9780241661628'],
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to an image of the product sold.',
        examples: ['https://...'],
      }),
    ),
    productUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to the product page in your web shop of the product sold.',
        examples: ['https://...'],
      }),
    ),
  },
  { ref: 'session-line-item' },
)

export type SessionLineItem = Static<typeof SessionLineItemSchema>

export const SessionRequiredCustomerDetailsSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('billing-address'), Type.Literal('shipping-address')],
  {
    ref: 'session-required-customer-details',
    description: 'Customer details that should be collected during checkout.',
    examples: ['billing-address'],
  },
)

export type SessionRequiredCustomerDetails = Static<typeof SessionRequiredCustomerDetailsSchema>

export const SessionSequenceTypeSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first')],
  { ref: 'session-sequence-type', examples: ['oneoff'] },
)

export type SessionSequenceType = Static<typeof SessionSequenceTypeSchema>

export const EntitySessionSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description: 'The resource type of the object.',
        examples: ['session'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(SessionTokenSchema),
    mode: Type.Optional(ModeSchema),
    clientAccessToken: Type.Optional(
      Type.String({
        description:
          'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
        examples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(SessionStatusSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
        examples: ['Order #12345'],
      }),
    ),
    lines: Type.Optional(
      Type.Array(SessionLineItemSchema, {
        description:
          "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
        examples: ['https://example.org/redirect'],
      }),
    ),
    requiredCustomerDetails: Type.Optional(
      Type.Array(SessionRequiredCustomerDetailsSchema, {
        uniqueItems: true,
        description:
          "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      }),
    ),
    billingAddress: Type.Optional(PaymentAddressSchema),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    shipping: Type.Optional(
      Type.Union([Type.Any(), Type.Any()], {
        description:
          '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
      }),
    ),
    customerId: Type.Optional(Type.Union([CustomerTokenSchema, Type.Null()])),
    sequenceType: Type.Optional(SessionSequenceTypeSchema),
    metadata: Type.Optional(
      Type.Any({
        description:
          'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      }),
    ),
    payment: Type.Optional(
      Type.Object({
        webhookUrl: Type.Optional(
          Type.String({
            description:
              'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
            examples: ['https://example.org/webhook'],
          }),
        ),
      }),
    ),
    profileId: Type.Optional(ProfileTokenSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
          examples: ['2024-03-20T10:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
          examples: ['2024-03-20T11:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-session' },
)

export type EntitySession = Static<typeof EntitySessionSchema>

export const SessionRequestSchema = Type.Intersect(
  [
    EntitySessionSchema,
    Type.Object({}, { required: ['amount', 'description', 'lines', 'redirectUrl'] }),
  ],
  { ref: 'session-request' },
)

export type SessionRequest = Static<typeof SessionRequestSchema>

export const SessionLineItemResponseSchema = Type.Object(
  {
    type: Type.Optional(PaymentLineTypeResponseSchema),
    description: Type.String({
      description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
      examples: ['LEGO 4440 Forest Police Station'],
    }),
    quantity: Type.Integer({ minimum: 1, description: 'The number of items.', examples: [1] }),
    quantityUnit: Type.Optional(
      Type.String({
        description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
        examples: ['pcs'],
      }),
    ),
    unitPrice: AmountSchema,
    discountAmount: Type.Optional(AmountSchema),
    totalAmount: AmountSchema,
    vatRate: Type.Optional(
      Type.String({
        description:
          'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
        examples: ['21.00'],
      }),
    ),
    vatAmount: Type.Optional(AmountSchema),
    sku: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'The SKU, EAN, ISBN or UPC of the product sold.',
        examples: ['9780241661628'],
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to an image of the product sold.',
        examples: ['https://...'],
      }),
    ),
    productUrl: Type.Optional(
      Type.String({
        description: 'A link pointing to the product page in your web shop of the product sold.',
        examples: ['https://...'],
      }),
    ),
  },
  { ref: 'session-line-item-response' },
)

export type SessionLineItemResponse = Static<typeof SessionLineItemResponseSchema>

export const SessionRequiredCustomerDetailsResponseSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('billing-address'), Type.Literal('shipping-address')],
  {
    ref: 'session-required-customer-details-response',
    description: 'Customer details that should be collected during checkout.',
    examples: ['billing-address'],
  },
)

export type SessionRequiredCustomerDetailsResponse = Static<
  typeof SessionRequiredCustomerDetailsResponseSchema
>

export const SessionSequenceTypeResponseSchema = Type.Union(
  [Type.Literal('oneoff'), Type.Literal('first')],
  { ref: 'session-sequence-type-response', examples: ['oneoff'] },
)

export type SessionSequenceTypeResponse = Static<typeof SessionSequenceTypeResponseSchema>

export const EntitySessionResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description: 'The resource type of the object.',
        examples: ['session'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(SessionTokenSchema),
    mode: Type.Optional(ModeSchema),
    clientAccessToken: Type.Optional(
      Type.String({
        description:
          'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
        examples: ['ewogICJzZXNzaW9uVG9rZW4i...'],
        readOnly: true,
      }),
    ),
    status: Type.Optional(SessionStatusSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
        examples: ['Order #12345'],
      }),
    ),
    lines: Type.Optional(
      Type.Array(SessionLineItemResponseSchema, {
        description:
          "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
        examples: ['https://example.org/redirect'],
      }),
    ),
    requiredCustomerDetails: Type.Optional(
      Type.Array(SessionRequiredCustomerDetailsResponseSchema, {
        uniqueItems: true,
        description:
          "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      }),
    ),
    billingAddress: Type.Optional(PaymentAddressSchema),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    shipping: Type.Optional(
      Type.Union([Type.Any(), Type.Any()], {
        description:
          '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
      }),
    ),
    customerId: Type.Optional(Type.Union([CustomerTokenSchema, Type.Null()])),
    sequenceType: Type.Optional(SessionSequenceTypeResponseSchema),
    metadata: Type.Optional(
      Type.Any({
        description:
          'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      }),
    ),
    payment: Type.Optional(
      Type.Object({
        webhookUrl: Type.Optional(
          Type.String({
            description:
              'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
            examples: ['https://example.org/webhook'],
          }),
        ),
      }),
    ),
    profileId: Type.Optional(ProfileTokenSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
          examples: ['2024-03-20T10:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
          examples: ['2024-03-20T11:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-session-response' },
)

export type EntitySessionResponse = Static<typeof EntitySessionResponseSchema>

export const SessionResponseSchema = Type.Intersect(
  [
    EntitySessionResponseSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'session-response' },
)

export type SessionResponse = Static<typeof SessionResponseSchema>

export const MethodResourceParameterSchema = Type.Union(
  [Type.Literal('payments'), Type.Literal('orders')],
  { ref: 'method-resource-parameter', examples: ['payments'] },
)

export type MethodResourceParameter = Static<typeof MethodResourceParameterSchema>

export const MethodIncludeWalletsParameterSchema = Type.Union(
  [Type.Literal('applepay'), Type.Literal('googlepay')],
  { ref: 'method-include-wallets-parameter', examples: ['applepay'] },
)

export type MethodIncludeWalletsParameter = Static<typeof MethodIncludeWalletsParameterSchema>

export const MethodIdSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('alma'),
      Type.Literal('applepay'),
      Type.Literal('bacs'),
      Type.Literal('bancomatpay'),
      Type.Literal('bancontact'),
      Type.Literal('banktransfer'),
      Type.Literal('belfius'),
      Type.Literal('billie'),
      Type.Literal('billink'),
      Type.Literal('bizum'),
      Type.Literal('blik'),
      Type.Literal('creditcard'),
      Type.Literal('directdebit'),
      Type.Literal('eps'),
      Type.Literal('giftcard'),
      Type.Literal('googlepay'),
      Type.Literal('ideal'),
      Type.Literal('in3'),
      Type.Literal('kbc'),
      Type.Literal('klarna'),
      Type.Literal('mbway'),
      Type.Literal('mobilepay'),
      Type.Literal('multibanco'),
      Type.Literal('mybank'),
      Type.Literal('paybybank'),
      Type.Literal('paypal'),
      Type.Literal('paysafecard'),
      Type.Literal('pointofsale'),
      Type.Literal('przelewy24'),
      Type.Literal('riverty'),
      Type.Literal('satispay'),
      Type.Literal('swish'),
      Type.Literal('trustly'),
      Type.Literal('twint'),
      Type.Literal('vipps'),
      Type.Literal('voucher'),
      Type.Literal('wero'),
    ],
    {
      ref: 'method-id',
      description:
        "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
      examples: ['ideal'],
    },
  ),
  Type.Null(),
])

export type MethodId = Static<typeof MethodIdSchema>

export const MethodStatusSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('activated'),
      Type.Literal('pending-boarding'),
      Type.Literal('pending-review'),
      Type.Literal('pending-external'),
      Type.Literal('rejected'),
    ],
    {
      ref: 'method-status',
      description: "The payment method's activation status for this profile.",
      examples: ['activated'],
    },
  ),
  Type.Null(),
])

export type MethodStatus = Static<typeof MethodStatusSchema>

export const EntityMethodSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      examples: ['method'],
      readOnly: true,
    }),
    id: MethodIdSchema,
    description: Type.String({
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      examples: ['iDeal'],
      readOnly: true,
    }),
    minimumAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description: 'The minimum payment amount required to use this payment method.',
        }),
      ],
      { readOnly: true },
    ),
    maximumAmount: AmountNullableSchema,
    image: Type.Object(
      {
        size1x: Type.String({
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
          examples: ['https://...'],
        }),
        size2x: Type.String({
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
          examples: ['https://...'],
        }),
        svg: Type.String({
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          examples: ['https://...'],
        }),
      },
      { description: 'URLs of images representing the payment method.', readOnly: true },
    ),
    status: MethodStatusSchema,
    issuers: Type.Optional(
      Type.Array(
        Type.Object(
          {
            resource: Type.String({ examples: ['issuer'] }),
            id: Type.String({ examples: ['ideal_ABNANL2A'] }),
            name: Type.String({
              description: 'The full name of the issuer.',
              examples: ['ING Bank'],
            }),
            image: Type.Object(
              {
                size1x: Type.Optional(
                  Type.String({
                    description: 'The URL pointing to an icon of 32 by 24 pixels.',
                    examples: ['https://...'],
                  }),
                ),
                size2x: Type.Optional(
                  Type.String({
                    description: 'The URL pointing to an icon of 64 by 48 pixels.',
                    examples: ['https://...'],
                  }),
                ),
                svg: Type.Optional(
                  Type.String({
                    description:
                      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                    examples: ['https://...'],
                  }),
                ),
              },
              {
                description:
                  'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
              },
            ),
          },
          { readOnly: true },
        ),
        {
          description:
            "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
        },
      ),
    ),
    _links: Type.Object(
      { self: UrlSchema, documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-method' },
)

export type EntityMethod = Static<typeof EntityMethodSchema>

export const EntityMethodAllSchema = Type.Intersect(
  [
    EntityMethodSchema,
    Type.Object({
      pricing: Type.Optional(
        Type.Array(
          Type.Object({
            description: Type.String({
              description:
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              examples: ['The Netherlands'],
            }),
            fixed: AmountSchema,
            variable: Type.String({
              description: 'The variable price charged per payment, as a percentage string.',
              examples: [0],
            }),
            feeRegion: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
                  examples: ['other'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'entity-method-all' },
)

export type EntityMethodAll = Static<typeof EntityMethodAllSchema>

export const EntityMethodGetSchema = Type.Intersect(
  [EntityMethodSchema, Type.Object({ id: Type.Optional(MethodIdSchema) })],
  { ref: 'entity-method-get' },
)

export type EntityMethodGet = Static<typeof EntityMethodGetSchema>

export const MethodIdWithIssuerSchema = Type.Union(
  [Type.Literal('voucher'), Type.Literal('giftcard')],
  { ref: 'method-id-with-issuer', examples: ['voucher'] },
)

export type MethodIdWithIssuer = Static<typeof MethodIdWithIssuerSchema>

export const MethodIssuerStatusSchema = Type.Union(
  [Type.Literal('activated'), Type.Literal('pending-issuer')],
  {
    ref: 'method-issuer-status',
    description:
      'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
    examples: ['activated'],
  },
)

export type MethodIssuerStatus = Static<typeof MethodIssuerStatusSchema>

export const GiftcardSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      examples: ['issuer'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The unique identifier of the payment method issuer.',
      examples: ['festivalcadeau'],
      readOnly: true,
    }),
    description: Type.String({
      description: 'The full name of the payment method issuer.',
      examples: ['FestivalCadeau Giftcard'],
      readOnly: true,
    }),
    status: MethodIssuerStatusSchema,
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'giftcard' },
)

export type Giftcard = Static<typeof GiftcardSchema>

export const VoucherSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      examples: ['issuer'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The unique identifier of the payment method issuer.',
      examples: ['edenred-belgium-eco'],
      readOnly: true,
    }),
    name: Type.String({
      description: 'The full name of the payment method issuer.',
      examples: ['Edenred Eco'],
      readOnly: true,
    }),
    image: Type.Object(
      {
        size1x: Type.Optional(
          Type.String({
            description: 'The URL pointing to an icon of 32 by 24 pixels.',
            examples: ['https://...'],
          }),
        ),
        size2x: Type.Optional(
          Type.String({
            description: 'The URL pointing to an icon of 64 by 48 pixels.',
            examples: ['https://...'],
          }),
        ),
        svg: Type.Optional(
          Type.String({
            description:
              'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
            examples: ['https://...'],
          }),
        ),
      },
      { description: 'URLs of images representing the payment method issuer.', readOnly: true },
    ),
    status: MethodIssuerStatusSchema,
    contractor: Type.Object(
      {
        id: Type.Optional(Type.String({ examples: ['Apetiz'] })),
        name: Type.Optional(Type.String({ examples: ['Apetiz'] })),
        contractId: Type.Optional(Type.String({ examples: ['someContractId'] })),
      },
      {
        description: 'Information regarding the *contractor*. Only relevant for `voucher` issuers.',
        readOnly: true,
      },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'voucher' },
)

export type Voucher = Static<typeof VoucherSchema>

export const RefundRequestSchema = Type.Intersect(
  [EntityRefundSchema, Type.Object({}, { required: ['amount'] })],
  { ref: 'refund-request' },
)

export type RefundRequest = Static<typeof RefundRequestSchema>

export const EntitySession2Schema = Type.Object({}, { ref: 'entity-session-2' })

export type EntitySession2 = Static<typeof EntitySession2Schema>

export const TestmodeSchema = Type.Union([
  Type.Boolean({
    ref: 'testmode',
    description:
      'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
    examples: [false],
    writeOnly: true,
  }),
  Type.Null(),
])

export type Testmode = Static<typeof TestmodeSchema>

export const TerminalTokenSchema = Type.String({
  ref: 'terminalToken',
  pattern: '^term_.+$',
  examples: ['term_vytxeTZskVKR7C7WgdSP3d'],
})

export type TerminalToken = Static<typeof TerminalTokenSchema>

export const TerminalStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('active'), Type.Literal('inactive')],
  { ref: 'terminal-status', description: 'The status of the terminal.', examples: ['active'] },
)

export type TerminalStatus = Static<typeof TerminalStatusSchema>

export const TerminalBrandSchema = Type.Union([
  Type.Union([Type.Literal('PAX'), Type.Literal('Tap')], {
    ref: 'terminal-brand',
    description: 'The brand of the terminal.',
    examples: ['PAX'],
  }),
  Type.Null(),
])

export type TerminalBrand = Static<typeof TerminalBrandSchema>

export const TerminalModelSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('A35'),
      Type.Literal('A77'),
      Type.Literal('A920'),
      Type.Literal('A920Pro'),
      Type.Literal('IM30'),
      Type.Literal('Tap'),
    ],
    {
      ref: 'terminal-model',
      description:
        "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
      examples: ['A920'],
    },
  ),
  Type.Null(),
])

export type TerminalModel = Static<typeof TerminalModelSchema>

export const EntityTerminalSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      examples: ['terminal'],
      readOnly: true,
    }),
    id: TerminalTokenSchema,
    mode: ModeSchema,
    description: Type.String({
      maxLength: 255,
      description:
        'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
      examples: ['Main Terminal'],
    }),
    status: TerminalStatusSchema,
    brand: TerminalBrandSchema,
    model: TerminalModelSchema,
    serialNumber: Type.Union([
      Type.String({
        description:
          'The serial number of the terminal. The serial number is provided at terminal creation time.',
        examples: ['1234567890'],
      }),
      Type.Null(),
    ]),
    currency: Type.String({
      description:
        'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
      examples: ['EUR'],
    }),
    profileId: ProfileTokenSchema,
    createdAt: CreatedAtSchema,
    updatedAt: Type.String({
      description:
        "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2025-03-20T09:13:37+00:00'],
    }),
    _links: Type.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-terminal' },
)

export type EntityTerminal = Static<typeof EntityTerminalSchema>

export const TerminalPairingCodeTokenSchema = Type.String({
  ref: 'terminalPairingCodeToken',
  examples: ['termpc_R7gX5Ea9bC4DkFj3G'],
})

export type TerminalPairingCodeToken = Static<typeof TerminalPairingCodeTokenSchema>

export const PairingCodeStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('expired'), Type.Literal('revoked')],
  {
    ref: 'pairing-code-status',
    description: 'The status of the pairing code.',
    examples: ['active'],
  },
)

export type PairingCodeStatus = Static<typeof PairingCodeStatusSchema>

export const EntityPairingCodeSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
      examples: ['terminal-pairing-code'],
      readOnly: true,
    }),
    id: TerminalPairingCodeTokenSchema,
    mode: ModeSchema,
    code: Type.String({
      description:
        'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
      examples: ['20eb5ca1f78b48ae9e2b'],
      readOnly: true,
    }),
    profileId: Type.String({
      description: 'The ID of the profile the terminal is being paired with.',
      examples: ['pfl_jA9bC4DkFj3G'],
    }),
    status: PairingCodeStatusSchema,
    details: Type.Optional(
      Type.Union([
        Type.Object(
          {
            qrCode: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    height: Type.Optional(Type.Number({ examples: [256] })),
                    width: Type.Optional(Type.Number({ examples: [256] })),
                    src: Type.Optional(
                      Type.String({
                        examples: ['data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w...'],
                      }),
                    ),
                  },
                  {
                    description: 'The QR code representation of the pairing code.',
                    readOnly: true,
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Additional pairing code data, present only when requested via the `include` parameter.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    expiresAt: Type.String({
      description:
        'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
      examples: ['2025-12-10T10:15:00+00:00'],
      readOnly: true,
    }),
    revokedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
          examples: ['2025-12-10T10:03:23+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: CreatedAtSchema,
    _links: Type.Object(
      { self: UrlSchema, profile: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-pairing-code' },
)

export type EntityPairingCode = Static<typeof EntityPairingCodeSchema>

export const ResourceSchema = Type.String({
  ref: 'resource',
  description:
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  examples: ['dispute'],
  readOnly: true,
})

export type Resource = Static<typeof ResourceSchema>

export const IdSchema = DisputeTokenSchema

export type Id = Static<typeof IdSchema>

export const UpdatedAtSchema = Type.String({
  ref: 'updatedAt',
  format: 'date-time',
  description: 'The timestamp of the latest accepted update to the dispute.',
  examples: ['2026-01-15T10:30:00Z'],
  readOnly: true,
})

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const ResponseDueBeforeSchema = Type.String({
  ref: 'responseDueBefore',
  format: 'date-time',
  description:
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  examples: ['2024-02-12T12:13:35.0Z'],
  readOnly: true,
})

export type ResponseDueBefore = Static<typeof ResponseDueBeforeSchema>

export const ReasonSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The reason code received from the payment method provider.',
        examples: ['4855'],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of the dispute reason.',
        examples: ['Goods or services not provided or not as described'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'reason', description: 'Details about the dispute reason.', readOnly: true },
)

export type Reason = Static<typeof ReasonSchema>

export const StatusSchema = DisputeStatusSchema

export type Status = Static<typeof StatusSchema>

export const PaymentIdSchema = PaymentTokenSchema

export type PaymentId = Static<typeof PaymentIdSchema>

export const DisputeResolutionTokenSchema = Type.String({
  ref: 'disputeResolutionToken',
  examples: ['dspr_5B8cwPMGnU6qLbRvo7qEZo'],
})

export type DisputeResolutionToken = Static<typeof DisputeResolutionTokenSchema>

export const ResolutionTypeSchema = Type.Literal('loss-accepted', {
  ref: 'resolution-type',
  description: 'The type of resolution applied to the dispute.',
  examples: ['loss-accepted'],
})

export type ResolutionType = Static<typeof ResolutionTypeSchema>

export const ResolutionOutcomeSchema = Type.Union([Type.Literal('WON'), Type.Literal('LOST')], {
  ref: 'resolution-outcome',
  description: 'The canonical outcome of the resolution.',
  examples: ['LOST'],
})

export type ResolutionOutcome = Static<typeof ResolutionOutcomeSchema>

export const ResolutionTypeResponseSchema = Type.Literal('loss-accepted', {
  ref: 'resolution-type-response',
  description: 'The type of resolution applied to the dispute.',
  examples: ['loss-accepted'],
})

export type ResolutionTypeResponse = Static<typeof ResolutionTypeResponseSchema>

export const EntityDisputeResolutionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
      examples: ['dispute-resolution'],
      readOnly: true,
    }),
    id: DisputeResolutionTokenSchema,
    type: ResolutionTypeResponseSchema,
    outcome: Type.Optional(ResolutionOutcomeSchema),
    outcomeDetails: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Additional outcome details from the payment provider or card scheme.',
          examples: ['The dispute was resolved in favor of the merchant.'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: CreatedAtSchema,
  },
  { ref: 'entity-dispute-resolution' },
)

export type EntityDisputeResolution = Static<typeof EntityDisputeResolutionSchema>

export const LinksSchema = Type.Object(
  {
    self: Type.Optional(UrlSchema),
    payment: Type.Optional(UrlSchema),
    defenses: Type.Optional(UrlSchema),
    documentation: Type.Optional(UrlSchema),
  },
  {
    ref: '_links',
    description:
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  },
)

export type Links = Static<typeof LinksSchema>

export const EntityDisputeEmbeddedSchema = Type.Object(
  {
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
    _embedded: Type.Optional(
      Type.Object(
        {
          evidence: Type.Optional(
            Type.Array(
              Type.Object({
                resource: Type.String({
                  description:
                    'Indicates the item is an evidence object. Will always contain the string `evidence`.',
                  examples: ['evidence'],
                  readOnly: true,
                }),
                type: Type.String({ description: 'Evidence item type.', examples: ['file'] }),
                id: Type.String({
                  description: 'The identifier uniquely referring to this evidence item.',
                  examples: ['dspe_abc123'],
                  readOnly: true,
                }),
                fileId: FileTokenSchema,
                description: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'A description supplied by the customer or payment provider.',
                      examples: ['Screenshot of the delivery confirmation'],
                      readOnly: true,
                    }),
                    Type.Null(),
                  ]),
                ),
                _links: Type.Object({
                  download: Type.Object({
                    href: Type.String({
                      examples: [
                        'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
                      ],
                      readOnly: true,
                    }),
                    type: Type.String({ examples: ['application/pdf'], readOnly: true }),
                    expiresAt: Type.String({
                      format: 'date-time',
                      examples: ['2026-01-15T10:40:00Z'],
                      readOnly: true,
                    }),
                  }),
                }),
              }),
              {
                description:
                  'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
              },
            ),
          ),
          resolution: Type.Optional(
            Type.Intersect([
              EntityDisputeResolutionSchema,
              Type.Any({
                description:
                  'The latest resolution. Present only when `embed=resolution` is requested and a resolution exists.',
              }),
            ]),
          ),
        },
        {
          description:
            'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
          readOnly: true,
        },
      ),
    ),
    _links: LinksSchema,
  },
  { ref: 'entity-dispute-embedded' },
)

export type EntityDisputeEmbedded = Static<typeof EntityDisputeEmbeddedSchema>

export const DisputeSortResponseDueBeforeSchema = Type.Union([
  Type.Literal('desc', {
    ref: 'dispute-sort-response-due-before',
    description: 'Sort direction for disputes ordered by response deadline.',
    examples: ['desc'],
  }),
  Type.Null(),
])

export type DisputeSortResponseDueBefore = Static<typeof DisputeSortResponseDueBeforeSchema>

export const DisputeSortUpdatedAtSchema = Type.Union([
  Type.Literal('asc', {
    ref: 'dispute-sort-updated-at',
    description: 'Sort direction for disputes ordered by their latest update.',
    examples: ['asc'],
  }),
  Type.Null(),
])

export type DisputeSortUpdatedAt = Static<typeof DisputeSortUpdatedAtSchema>

export const DisputeEmbedSchema = Type.Union([
  Type.Union([Type.Literal('evidence'), Type.Literal('resolution')], {
    ref: 'dispute-embed',
    description: 'Related resources to include in the dispute response.',
    examples: ['evidence'],
  }),
  Type.Null(),
])

export type DisputeEmbed = Static<typeof DisputeEmbedSchema>

export const DisputeDefenseTokenSchema = Type.String({
  ref: 'disputeDefenseToken',
  examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'],
})

export type DisputeDefenseToken = Static<typeof DisputeDefenseTokenSchema>

export const DefenseSubmitterSchema = Type.Union(
  [Type.Literal('customer'), Type.Literal('payment-method'), Type.Literal('me')],
  {
    ref: 'defense-submitter',
    description: 'Indicates who submitted the dispute defense.',
    examples: ['me'],
  },
)

export type DefenseSubmitter = Static<typeof DefenseSubmitterSchema>

export const DefenseStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('submitted'), Type.Literal('completed')],
  {
    ref: 'defense-status',
    description: 'The processing state of the defense submission.',
    examples: ['pending'],
  },
)

export type DefenseStatus = Static<typeof DefenseStatusSchema>

export const EvidenceTypeSchema = Type.Union(
  [
    Type.Literal('shipping-proof'),
    Type.Literal('customer-communication'),
    Type.Literal('refund-proof'),
    Type.Literal('cancellation-policy'),
    Type.Literal('terms-of-service'),
    Type.Literal('receipt'),
    Type.Literal('other'),
  ],
  {
    ref: 'evidence-type',
    description: 'The type of evidence attached to a dispute defense.',
    examples: ['shipping-proof'],
  },
)

export type EvidenceType = Static<typeof EvidenceTypeSchema>

export const EvidenceTypeResponseSchema = Type.Union(
  [
    Type.Literal('shipping-proof'),
    Type.Literal('customer-communication'),
    Type.Literal('refund-proof'),
    Type.Literal('cancellation-policy'),
    Type.Literal('terms-of-service'),
    Type.Literal('receipt'),
    Type.Literal('other'),
  ],
  {
    ref: 'evidence-type-response',
    description: 'The type of evidence attached to a dispute defense.',
    examples: ['shipping-proof'],
  },
)

export type EvidenceTypeResponse = Static<typeof EvidenceTypeResponseSchema>

export const EntityDisputeDefenseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      examples: ['dispute-defense'],
      readOnly: true,
    }),
    id: DisputeDefenseTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    submitter: DefenseSubmitterSchema,
    status: DefenseStatusSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2000,
          description: 'Additional information provided with the defense.',
          examples: ['Customer received the product and used it for several weeks'],
        }),
        Type.Null(),
      ]),
    ),
    evidence: Type.Array(
      Type.Object({
        fileId: Type.Intersect([
          FileTokenSchema,
          Type.Any({ description: 'The ID of the uploaded file.' }),
        ]),
        description: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description: 'Description of the evidence.',
              examples: ['Shipping confirmation'],
            }),
            Type.Null(),
          ]),
        ),
        type: EvidenceTypeResponseSchema,
      }),
      {
        maxItems: 50,
        description:
          'Evidence files attached to the defense. A defense can contain up to 50 items.',
        examples: [
          [
            {
              fileId: 'file_1A2B3C4D5E',
              description: 'Shipping confirmation',
              type: 'shipping-proof',
            },
          ],
        ],
      },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), documentation: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-dispute-defense' },
)

export type EntityDisputeDefense = Static<typeof EntityDisputeDefenseSchema>

export const CreateDefenseRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2000,
          description: 'Additional information about the defense.',
          examples: ['Customer received the product and used it before disputing.'],
        }),
        Type.Null(),
      ]),
    ),
    evidence: Type.Array(
      Type.Object({
        fileId: Type.String({
          minLength: 1,
          maxLength: 255,
          description: 'The ID of an uploaded evidence file.',
          examples: ['file_1A2B3C4D5E'],
        }),
        description: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description: 'A short description of the evidence.',
              examples: ['Shipping confirmation'],
            }),
            Type.Null(),
          ]),
        ),
        type: EvidenceTypeSchema,
      }),
      {
        maxItems: 50,
        examples: [
          [
            {
              fileId: 'file_1A2B3C4D5E',
              description: 'Shipping confirmation',
              type: 'shipping-proof',
            },
          ],
        ],
      },
    ),
  },
  { ref: 'create-defense-request' },
)

export type CreateDefenseRequest = Static<typeof CreateDefenseRequestSchema>

export const ConnectRouteTokenSchema = Type.String({
  ref: 'connectRouteToken',
  pattern: '^crt_.+$',
  examples: ['crt_dyARQ3JzCgtPDhU2Pbq3J'],
})

export type ConnectRouteToken = Static<typeof ConnectRouteTokenSchema>

export const EntityRouteSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
        examples: ['route'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ConnectRouteTokenSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the route. This description is shown in the reports.',
        examples: ['Payment for Order #12345'],
      }),
    ),
    destination: Type.Optional(
      Type.Object(
        { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
        { description: 'The destination of the route.' },
      ),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, documentation: UrlSchema, payment: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-route' },
)

export type EntityRoute = Static<typeof EntityRouteSchema>

export const RouteGetResponseSchema = Type.Intersect(
  [
    EntityRouteSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'paymentId',
          'amount',
          'description',
          'destination',
          'createdAt',
          '_links',
        ],
      },
    ),
  ],
  { ref: 'route-get-response' },
)

export type RouteGetResponse = Static<typeof RouteGetResponseSchema>

export const RouteCreateRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    destination: Type.Object(
      { type: RouteDestinationTypeSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of the route.' },
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Description shown in reports.',
        examples: ['Payment for Order #12345'],
      }),
    ),
  },
  {
    ref: 'route-create-request',
    description: 'Payload to create a new delayed route for a payment.',
  },
)

export type RouteCreateRequest = Static<typeof RouteCreateRequestSchema>

export const RouteCreateResponseSchema = Type.Intersect(
  [
    EntityRouteSchema,
    Type.Object(
      {},
      { required: ['resource', 'id', 'paymentId', 'amount', 'destination', 'createdAt', '_links'] },
    ),
  ],
  { ref: 'route-create-response' },
)

export type RouteCreateResponse = Static<typeof RouteCreateResponseSchema>

export const EntityCustomerSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
        examples: ['customer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CustomerTokenSchema),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The full name of the customer.', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          examples: ['example@email.com'],
        }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          dashboard: UrlSchema,
          payments: Type.Optional(UrlNullableSchema),
          mandates: Type.Optional(UrlNullableSchema),
          subscriptions: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-customer' },
)

export type EntityCustomer = Static<typeof EntityCustomerSchema>

export const EntityCustomerResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
        examples: ['customer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CustomerTokenSchema),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The full name of the customer.', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          examples: ['example@email.com'],
        }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          dashboard: UrlSchema,
          payments: Type.Optional(UrlNullableSchema),
          mandates: Type.Optional(UrlNullableSchema),
          subscriptions: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-customer-response' },
)

export type EntityCustomerResponse = Static<typeof EntityCustomerResponseSchema>

export const CustomerResponseSchema = Type.Intersect(
  [
    EntityCustomerResponseSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'mode',
          'name',
          'email',
          'locale',
          'metadata',
          'createdAt',
          '_links',
        ],
      },
    ),
  ],
  { ref: 'customer-response' },
)

export type CustomerResponse = Static<typeof CustomerResponseSchema>

export const MandateScopesSchema = Type.Union(
  [Type.Literal('customer-present'), Type.Literal('customer-not-present')],
  {
    ref: 'mandate-scopes',
    description:
      'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
    examples: ['customer-present'],
  },
)

export type MandateScopes = Static<typeof MandateScopesSchema>

export const MandateMethodSchema = Type.Union(
  [Type.Literal('creditcard'), Type.Literal('directdebit'), Type.Literal('paypal')],
  {
    ref: 'mandate-method',
    description:
      'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
    examples: ['directdebit'],
  },
)

export type MandateMethod = Static<typeof MandateMethodSchema>

export const MandateDetailsCardLabelSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('American Express'),
      Type.Literal('Carta Si'),
      Type.Literal('Carte Bleue'),
      Type.Literal('Cartes Bancaires'),
      Type.Literal('Dankort'),
      Type.Literal('Diners Club'),
      Type.Literal('Discover'),
      Type.Literal('JCB'),
      Type.Literal('Laser'),
      Type.Literal('Maestro'),
      Type.Literal('Mastercard'),
      Type.Literal('Unionpay'),
      Type.Literal('Visa'),
    ],
    {
      ref: 'mandate-details-card-label',
      description:
        "The card's label. Available for card mandates, if the card label could be detected.",
      examples: ['Visa'],
    },
  ),
  Type.Null(),
])

export type MandateDetailsCardLabel = Static<typeof MandateDetailsCardLabelSchema>

export const MandateStatusSchema = Type.Union(
  [Type.Literal('valid'), Type.Literal('pending'), Type.Literal('invalid')],
  {
    ref: 'mandate-status',
    description:
      'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
    examples: ['valid'],
  },
)

export type MandateStatus = Static<typeof MandateStatusSchema>

export const EntityMandateSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
        examples: ['mandate'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(MandateTokenSchema),
    mode: Type.Optional(ModeSchema),
    method: Type.Optional(MandateMethodSchema),
    consumerName: Type.Optional(
      Type.String({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
          examples: ['NL55INGB0000000000'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerBic: Type.Optional(
      Type.Union([
        Type.String({
          description: "The BIC of the customer's bank.",
          examples: ['BANKBIC'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerEmail: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's email address. Required for PayPal mandates.",
          examples: ['example@email.com'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(
      Type.Object(
        {
          consumerName: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          consumerAccount: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['NL55INGB0000000000'],
              }),
              Type.Null(),
            ]),
          ),
          consumerBic: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
                examples: ['BANKBIC'],
              }),
              Type.Null(),
            ]),
          ),
          cardHolder: Type.Optional(
            Type.Union([
              Type.String({
                description: "The card holder's name. Available for card mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          cardNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The last four digits of the card number. Available for card mandates.',
                examples: [3240],
              }),
              Type.Null(),
            ]),
          ),
          cardExpiryDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
                examples: ['2025-01-01'],
              }),
              Type.Null(),
            ]),
          ),
          cardLabel: Type.Optional(MandateDetailsCardLabelSchema),
          cardFingerprint: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
                examples: ['d3290e932k02f'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { readOnly: true },
      ),
    ),
    signatureDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
          examples: ['2025-01-01'],
        }),
        Type.Null(),
      ]),
    ),
    mandateReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
          examples: ['ID-1023892'],
        }),
        Type.Null(),
      ]),
    ),
    paypalBillingAgreementId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
          examples: ['B-12A34567B8901234CD'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    payPalVaultId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
          examples: ['8kk8451t'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    scopes: Type.Optional(
      Type.Union([
        Type.Array(MandateScopesSchema, {
          description:
            'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(MandateStatusSchema),
    customerId: Type.Optional(CustomerTokenSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, customer: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-mandate' },
)

export type EntityMandate = Static<typeof EntityMandateSchema>

export const MandateMethodResponseSchema = Type.Union(
  [Type.Literal('creditcard'), Type.Literal('directdebit'), Type.Literal('paypal')],
  {
    ref: 'mandate-method-response',
    description:
      'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
    examples: ['directdebit'],
  },
)

export type MandateMethodResponse = Static<typeof MandateMethodResponseSchema>

export const MandateDetailsCardLabelResponseSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('American Express'),
      Type.Literal('Carta Si'),
      Type.Literal('Carte Bleue'),
      Type.Literal('Cartes Bancaires'),
      Type.Literal('Dankort'),
      Type.Literal('Diners Club'),
      Type.Literal('Discover'),
      Type.Literal('JCB'),
      Type.Literal('Laser'),
      Type.Literal('Maestro'),
      Type.Literal('Mastercard'),
      Type.Literal('Unionpay'),
      Type.Literal('Visa'),
    ],
    {
      ref: 'mandate-details-card-label-response',
      description:
        "The card's label. Available for card mandates, if the card label could be detected.",
      examples: ['Visa'],
    },
  ),
  Type.Null(),
])

export type MandateDetailsCardLabelResponse = Static<typeof MandateDetailsCardLabelResponseSchema>

export const MandateScopesResponseSchema = Type.Union(
  [Type.Literal('customer-present'), Type.Literal('customer-not-present')],
  {
    ref: 'mandate-scopes-response',
    description:
      'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
    examples: ['customer-present'],
  },
)

export type MandateScopesResponse = Static<typeof MandateScopesResponseSchema>

export const MandateStatusResponseSchema = Type.Union(
  [Type.Literal('valid'), Type.Literal('pending'), Type.Literal('invalid')],
  {
    ref: 'mandate-status-response',
    description:
      'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
    examples: ['valid'],
  },
)

export type MandateStatusResponse = Static<typeof MandateStatusResponseSchema>

export const EntityMandateResponseSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
        examples: ['mandate'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(MandateTokenSchema),
    mode: Type.Optional(ModeSchema),
    method: Type.Optional(MandateMethodResponseSchema),
    consumerName: Type.Optional(
      Type.String({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
          examples: ['NL55INGB0000000000'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerBic: Type.Optional(
      Type.Union([
        Type.String({
          description: "The BIC of the customer's bank.",
          examples: ['BANKBIC'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerEmail: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's email address. Required for PayPal mandates.",
          examples: ['example@email.com'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(
      Type.Object(
        {
          consumerName: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          consumerAccount: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['NL55INGB0000000000'],
              }),
              Type.Null(),
            ]),
          ),
          consumerBic: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
                examples: ['BANKBIC'],
              }),
              Type.Null(),
            ]),
          ),
          cardHolder: Type.Optional(
            Type.Union([
              Type.String({
                description: "The card holder's name. Available for card mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          cardNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The last four digits of the card number. Available for card mandates.',
                examples: [3240],
              }),
              Type.Null(),
            ]),
          ),
          cardExpiryDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
                examples: ['2025-01-01'],
              }),
              Type.Null(),
            ]),
          ),
          cardLabel: Type.Optional(MandateDetailsCardLabelResponseSchema),
          cardFingerprint: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
                examples: ['d3290e932k02f'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { readOnly: true },
      ),
    ),
    signatureDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
          examples: ['2025-01-01'],
        }),
        Type.Null(),
      ]),
    ),
    mandateReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
          examples: ['ID-1023892'],
        }),
        Type.Null(),
      ]),
    ),
    paypalBillingAgreementId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
          examples: ['B-12A34567B8901234CD'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    payPalVaultId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
          examples: ['8kk8451t'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    scopes: Type.Optional(
      Type.Union([
        Type.Array(MandateScopesResponseSchema, {
          description:
            'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(MandateStatusResponseSchema),
    customerId: Type.Optional(CustomerTokenSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, customer: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'entity-mandate-response' },
)

export type EntityMandateResponse = Static<typeof EntityMandateResponseSchema>

export const MandateResponseSchema = Type.Intersect(
  [
    EntityMandateResponseSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'mandate-response' },
)

export type MandateResponse = Static<typeof MandateResponseSchema>

export const MandateRequestSchema = Type.Intersect(
  [EntityMandateSchema, Type.Object({}, { required: ['method', 'consumerName'] })],
  { ref: 'mandate-request' },
)

export type MandateRequest = Static<typeof MandateRequestSchema>

export const SubscriptionStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('canceled'),
    Type.Literal('suspended'),
    Type.Literal('completed'),
  ],
  {
    ref: 'subscription-status',
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    examples: ['active'],
  },
)

export type SubscriptionStatus = Static<typeof SubscriptionStatusSchema>

export const SubscriptionMethodSchema = Type.Union([
  Type.Union([Type.Literal('creditcard'), Type.Literal('directdebit'), Type.Literal('paypal')], {
    ref: 'subscription-method',
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
    examples: ['paypal'],
  }),
  Type.Null(),
])

export type SubscriptionMethod = Static<typeof SubscriptionMethodSchema>

export const SubscriptionStatusResponseSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('active'),
    Type.Literal('canceled'),
    Type.Literal('suspended'),
    Type.Literal('completed'),
  ],
  {
    ref: 'subscription-status-response',
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    examples: ['active'],
  },
)

export type SubscriptionStatusResponse = Static<typeof SubscriptionStatusResponseSchema>

export const SubscriptionMethodResponseSchema = Type.Union([
  Type.Union([Type.Literal('creditcard'), Type.Literal('directdebit'), Type.Literal('paypal')], {
    ref: 'subscription-method-response',
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
    examples: ['paypal'],
  }),
  Type.Null(),
])

export type SubscriptionMethodResponse = Static<typeof SubscriptionMethodResponseSchema>

export const EntitySubscriptionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      examples: ['subscription'],
      readOnly: true,
    }),
    id: SubscriptionTokenSchema,
    mode: ModeSchema,
    status: SubscriptionStatusResponseSchema,
    amount: AmountSchema,
    times: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    timesRemaining: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of payments left for the subscription.',
          examples: [5],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.String({
      pattern: '^\\d+ (days?|weeks?|months?)$',
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['2 days'],
    }),
    startDate: Type.String({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    }),
    nextPaymentDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
          examples: ['2025-01-01'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        examples: ['Subscription of streaming channel'],
      }),
    ),
    method: Type.Optional(SubscriptionMethodResponseSchema),
    applicationFee: Type.Optional(
      Type.Object(
        { amount: AmountSchema, description: Type.String({ examples: ['Platform fee'] }) },
        {
          description:
            'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
          examples: ['https://example.com/webhook'],
        }),
        Type.Null(),
      ]),
    ),
    customerId: CustomerTokenSchema,
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    createdAt: CreatedAtSchema,
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
          examples: ['2025-01-01T13:10:19+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(ProfileTokenSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Object(
      {
        self: UrlSchema,
        customer: UrlSchema,
        mandate: Type.Optional(UrlNullableSchema),
        profile: UrlSchema,
        payments: Type.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'entity-subscription' },
)

export type EntitySubscription = Static<typeof EntitySubscriptionSchema>

export const SubscriptionResponseSchema = Type.Intersect(
  [
    EntitySubscriptionSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'subscription-response' },
)

export type SubscriptionResponse = Static<typeof SubscriptionResponseSchema>

export const SubscriptionRequestSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
        examples: ['subscription'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(SubscriptionTokenSchema),
    mode: Type.Optional(ModeSchema),
    status: Type.Optional(SubscriptionStatusSchema),
    amount: Type.Optional(AmountSchema),
    times: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    timesRemaining: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of payments left for the subscription.',
          examples: [5],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.Optional(
      Type.String({
        pattern: '^\\d+ (days?|weeks?|months?)$',
        description:
          'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
        examples: ['2 days'],
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description: 'The start date of the subscription in `YYYY-MM-DD` format.',
        examples: ['2025-01-01'],
      }),
    ),
    nextPaymentDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
          examples: ['2025-01-01'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        examples: ['Subscription of streaming channel'],
      }),
    ),
    method: Type.Optional(SubscriptionMethodSchema),
    applicationFee: Type.Optional(
      Type.Object(
        { amount: AmountSchema, description: Type.String({ examples: ['Platform fee'] }) },
        {
          description:
            'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
          examples: ['https://example.com/webhook'],
        }),
        Type.Null(),
      ]),
    ),
    customerId: Type.Optional(CustomerTokenSchema),
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    createdAt: Type.Optional(CreatedAtSchema),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
          examples: ['2025-01-01T13:10:19+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(ProfileTokenSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          customer: UrlSchema,
          mandate: Type.Optional(UrlNullableSchema),
          profile: UrlSchema,
          payments: Type.Optional(UrlNullableSchema),
          documentation: UrlSchema,
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'subscription-request' },
)

export type SubscriptionRequest = Static<typeof SubscriptionRequestSchema>

export const SalesInvoiceStatusSchema = Type.Union(
  [Type.Literal('draft'), Type.Literal('issued'), Type.Literal('paid')],
  {
    ref: 'sales-invoice-status',
    description:
      'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
    examples: ['draft'],
  },
)

export type SalesInvoiceStatus = Static<typeof SalesInvoiceStatusSchema>

export const SalesInvoiceRequestSchema = Type.Intersect(
  [
    EntitySalesInvoiceSchema,
    Type.Object({}, { required: ['status', 'recipientIdentifier', 'recipient', 'lines'] }),
    Type.Object({
      status: Type.Optional(SalesInvoiceStatusSchema),
      paymentDetails: Type.Optional(SalesInvoicePaymentDetailsSchema),
    }),
  ],
  { ref: 'sales-invoice-request' },
)

export type SalesInvoiceRequest = Static<typeof SalesInvoiceRequestSchema>

export const DeleteValuesSalesInvoiceSchema = Type.Object(
  { testmode: Type.Optional(TestmodeSchema) },
  { ref: 'delete-values-sales-invoice' },
)

export type DeleteValuesSalesInvoice = Static<typeof DeleteValuesSalesInvoiceSchema>

export const SalesInvoiceStatusUpdateSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('issued'),
    Type.Literal('paid'),
    Type.Literal('cancelled'),
    Type.Literal('payment-reversed'),
  ],
  {
    ref: 'sales-invoice-status-update',
    description:
      'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
    examples: ['draft'],
  },
)

export type SalesInvoiceStatusUpdate = Static<typeof SalesInvoiceStatusUpdateSchema>

export const UpdateValuesSalesInvoiceSchema = Type.Object(
  {
    testmode: Type.Optional(TestmodeSchema),
    status: Type.Optional(SalesInvoiceStatusUpdateSchema),
    memo: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
          examples: ['An updated memo!'],
        }),
        Type.Null(),
      ]),
    ),
    paymentTerm: Type.Optional(SalesInvoicePaymentTermSchema),
    paymentDetails: Type.Optional(SalesInvoicePaymentDetailsSchema),
    emailDetails: Type.Optional(SalesInvoiceEmailDetailsSchema),
    recipientIdentifier: Type.Optional(
      Type.String({
        description:
          "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
        examples: ['customer-xyz-0123'],
      }),
    ),
    recipient: Type.Optional(SalesInvoiceRecipientSchema),
    lines: Type.Optional(
      Type.Union([
        Type.Array(SalesInvoiceLineItemSchema, {
          description:
            'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
        }),
        Type.Null(),
      ]),
    ),
    discount: Type.Optional(SalesInvoiceDiscountSchema),
    isEInvoice: Type.Optional(
      Type.Boolean({
        description:
          "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
        examples: [false],
      }),
    ),
  },
  { ref: 'update-values-sales-invoice' },
)

export type UpdateValuesSalesInvoice = Static<typeof UpdateValuesSalesInvoiceSchema>

export const AccountCurrencySchema = Type.Literal('EUR', {
  ref: 'account-currency',
  description:
    "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
  examples: ['EUR'],
})

export type AccountCurrency = Static<typeof AccountCurrencySchema>

export const TransactionTypeSchema = Type.Union(
  [
    Type.Literal('card-payment'),
    Type.Literal('bank-transfer'),
    Type.Literal('psp-transfer'),
    Type.Literal('internal-transfer'),
    Type.Literal('ideal-payment'),
    Type.Literal('fee'),
    Type.Literal('correction'),
    Type.Literal('direct-debit'),
    Type.Literal('direct-debit-refund'),
    Type.Literal('rewards-payout'),
  ],
  {
    ref: 'transaction-type',
    description:
      'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
    examples: ['bank-transfer'],
    readOnly: true,
  },
)

export type TransactionType = Static<typeof TransactionTypeSchema>

export const CounterpartySchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({
        description: 'The account identifier (e.g. IBAN) of the counterparty.',
        examples: ['NL02ABNA0123456789'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the counterparty.', examples: ['Beneficiary Name'] }),
    ),
  },
  {
    ref: 'counterparty',
    description:
      'The counterparty involved in the transaction, including their name and account identifier.',
  },
)

export type Counterparty = Static<typeof CounterpartySchema>

export const AfterBalanceSchema = Type.Object(
  { total: AmountSchema },
  {
    ref: 'after-balance',
    description: 'The balance of the business account after this transaction was processed.',
  },
)

export type AfterBalance = Static<typeof AfterBalanceSchema>

export const EntityTransactionSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
        examples: ['business-account-transaction'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(BusinessAccountTransactionTokenSchema),
    businessAccountId: Type.Optional(BusinessAccountTokenSchema),
    creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
    type: Type.Optional(TransactionTypeSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A short description of the transaction.',
          examples: ['Payment for services'],
        }),
        Type.Null(),
      ]),
    ),
    counterparty: Type.Optional(CounterpartySchema),
    afterBalance: Type.Optional(AfterBalanceSchema),
    processedAt: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time when the transaction was processed, in ISO 8601 format.',
          examples: ['2025-02-26T08:00:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mode: Type.Optional(ModeSchema),
    createdAt: Type.Optional(CreatedAtSchema),
  },
  { ref: 'entity-transaction' },
)

export type EntityTransaction = Static<typeof EntityTransactionSchema>

export const TransactionResponseSchema = Type.Intersect(
  [
    EntityTransactionSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'businessAccountId',
          'mode',
          'creditDebitIndicator',
          'type',
          'amount',
          'createdAt',
        ],
      },
    ),
  ],
  { ref: 'transaction-response' },
)

export type TransactionResponse = Static<typeof TransactionResponseSchema>

export const TransferRequestSchema = Type.Intersect(
  [
    EntityTransferSchema,
    Type.Object({}, { required: ['debtorIban', 'creditor', 'amount', 'transferScheme'] }),
  ],
  { ref: 'transfer-request' },
)

export type TransferRequest = Static<typeof TransferRequestSchema>

export const AccountNumberFormatSchema = Type.Literal('iban', {
  ref: 'account-number-format',
  description: 'The format of the account number.',
  examples: ['iban'],
})

export type AccountNumberFormat = Static<typeof AccountNumberFormatSchema>

export const CreditorBankAccountSchema = Type.Object(
  {
    accountHolderName: Type.String({
      description: 'The full name of the creditor account holder to verify against bank records.',
      examples: ['Jan Jansen'],
    }),
    format: AccountNumberFormatSchema,
    accountNumber: Type.String({
      description: 'The bank account details of the creditor.',
      examples: ['NL02ABNA0123456789'],
    }),
  },
  {
    ref: 'creditor-bank-account',
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  },
)

export type CreditorBankAccount = Static<typeof CreditorBankAccountSchema>

export const VerificationOfPayeeRequestSchema = Type.Object(
  { creditorBankAccount: CreditorBankAccountSchema, testmode: Type.Optional(TestmodeCreateSchema) },
  {
    ref: 'verification-of-payee-request',
    description:
      'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
  },
)

export type VerificationOfPayeeRequest = Static<typeof VerificationOfPayeeRequestSchema>

export const VerificationResultSchema = Type.Union(
  [
    Type.Literal('match'),
    Type.Literal('no-match'),
    Type.Literal('close-match'),
    Type.Literal('not-available'),
  ],
  {
    ref: 'verification-result',
    description: 'The result of the Verification of Payee check.',
    examples: ['matched'],
    readOnly: true,
  },
)

export type VerificationResult = Static<typeof VerificationResultSchema>

export const AccountNumberFormatResponseSchema = Type.Literal('iban', {
  ref: 'account-number-format-response',
  description: 'The format of the account number.',
  examples: ['iban'],
})

export type AccountNumberFormatResponse = Static<typeof AccountNumberFormatResponseSchema>

export const CreditorBankAccountResponseSchema = Type.Object(
  {
    accountHolderName: Type.String({
      description: 'The full name of the creditor account holder to verify against bank records.',
      examples: ['Jan Jansen'],
    }),
    format: AccountNumberFormatResponseSchema,
    accountNumber: Type.String({
      description: 'The bank account details of the creditor.',
      examples: ['NL02ABNA0123456789'],
    }),
  },
  {
    ref: 'creditor-bank-account-response',
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  },
)

export type CreditorBankAccountResponse = Static<typeof CreditorBankAccountResponseSchema>

export const VerificationOfPayeeResponseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
      examples: ['business-account-payee-verification'],
      readOnly: true,
    }),
    mode: ModeSchema,
    creditorBankAccount: CreditorBankAccountResponseSchema,
    verificationResult: Type.Object({
      outcome: VerificationResultSchema,
      accountHolderName: Type.Optional(
        Type.String({
          description: 'The corrected name if the verification result is `close_match`.',
          examples: ['Jan Jansen'],
          readOnly: true,
        }),
      ),
    }),
    createdAt: CreatedAtSchema,
  },
  {
    ref: 'verification-of-payee-response',
    description:
      "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
  },
)

export type VerificationOfPayeeResponse = Static<typeof VerificationOfPayeeResponseSchema>

export const CreateDraftTransferRequestSchema = Type.Intersect(
  [
    EntityDraftTransferSchema,
    Type.Object({}, { required: ['debtorIban', 'creditor', 'amount', 'description'] }),
  ],
  { ref: 'create-draft-transfer-request' },
)

export type CreateDraftTransferRequest = Static<typeof CreateDraftTransferRequestSchema>

export const PayoutRequestSchema = Type.Intersect(
  [EntityPayoutSchema, Type.Object({}, { required: ['balanceId'] })],
  { ref: 'payout-request' },
)

export type PayoutRequest = Static<typeof PayoutRequestSchema>

export const ListEntityBalanceSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      examples: ['balance'],
      readOnly: true,
    }),
    id: BalanceTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    currency: CurrenciesSchema,
    description: Type.String({
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      examples: ['Balance description'],
      readOnly: true,
    }),
    status: BalanceStatusSchema,
    transferFrequency: Type.Optional(BalanceTransferFrequencySchema),
    transferThreshold: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    transferReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The transfer reference set to be included in all the transfers for this balance.',
          examples: ['RF12-3456-7890-1234'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    transferDestination: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.Optional(BalanceTransferDestinationTypeSchema),
            bankAccount: Type.Optional(
              Type.String({
                description:
                  'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
                examples: [123456],
              }),
            ),
            beneficiaryName: Type.Optional(
              Type.String({
                description:
                  'The full name of the beneficiary the balance amount is to be transferred to.',
                examples: ['John Doe'],
              }),
            ),
          },
          {
            description:
              'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    availableAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        }),
      ],
      { readOnly: true },
    ),
    pendingAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        }),
      ],
      { readOnly: true },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-balance' },
)

export type ListEntityBalance = Static<typeof ListEntityBalanceSchema>

export const ListEntityPaymentSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
        examples: ['payment'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(PaymentTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
        examples: ['Chess Board'],
      }),
    ),
    amount: Type.Optional(AmountSchema),
    amountRefunded: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountRemaining: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountCaptured: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    amountChargedBack: Type.Optional(
      Type.Intersect(
        [
          AmountSchema,
          Type.Any({
            description:
              'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          }),
        ],
        { readOnly: true },
      ),
    ),
    redirectUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
          examples: ['https://example.org/redirect'],
        }),
        Type.Null(),
      ]),
    ),
    cancelUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
          examples: ['https://example.org/cancel'],
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
          examples: ['https://example.org/webhooks'],
        }),
        Type.Null(),
      ]),
    ),
    lines: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Intersect([
            PaymentLineItemResponseSchema,
            Type.Object({ recurring: Type.Optional(RecurringLineItemSchema) }),
          ]),
          {
            description:
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    billingAddress: Type.Optional(
      Type.Intersect(
        [
          PaymentAddressSchema,
          Type.Object({
            organizationName: Type.Optional(
              Type.Any({
                description:
                  'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              }),
            ),
          }),
        ],
        {
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
        },
      ),
    ),
    shippingAddress: Type.Optional(PaymentAddressSchema),
    locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
    countryCode: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 2,
          maxLength: 2,
          description:
            "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
          examples: ['BE'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    method: Type.Optional(Type.Any()),
    issuer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
          examples: ['ideal_INGBNL2A'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    restrictPaymentMethodsToCountry: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
          examples: ['NL'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(MetadataSchema),
    captureMode: Type.Optional(CaptureModeResponseSchema),
    captureDelay: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^\\d+ (hours?|days?)$',
          description:
            "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
          examples: ['8 hours'],
        }),
        Type.Null(),
      ]),
    ),
    captureBefore: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    applicationFee: Type.Optional(
      Type.Union([
        Type.Object(
          {
            amount: AmountSchema,
            description: Type.String({
              maxLength: 255,
              description:
                'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
              examples: ['Platform fee'],
            }),
          },
          {
            description:
              "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
          },
        ),
        Type.Null(),
      ]),
    ),
    routing: Type.Optional(
      Type.Union([
        Type.Array(EntityPaymentRouteResponseSchema, {
          description:
            "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
        }),
        Type.Null(),
      ]),
    ),
    sequenceType: Type.Optional(SequenceTypeResponseSchema),
    subscriptionId: Type.Optional(Type.Union([SubscriptionTokenSchema, Type.Null()])),
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    customerId: Type.Optional(Type.Union([CustomerTokenSchema, Type.Null()])),
    profileId: Type.Optional(ProfileTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    orderId: Type.Optional(Type.Union([OrderTokenSchema, Type.Null()])),
    status: Type.Optional(PaymentStatusSchema),
    statusReason: Type.Optional(StatusReasonSchema),
    isCancelable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
          examples: [true],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(PaymentDetailsSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    authorizedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    failedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
          examples: ['2025-01-01'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    storeCredentials: Type.Optional(
      Type.Boolean({
        description:
          'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
        examples: [true],
        writeOnly: true,
      }),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          checkout: Type.Optional(UrlSchema),
          mobileAppCheckout: Type.Optional(UrlSchema),
          changePaymentState: Type.Optional(UrlNullableSchema),
          dashboard: UrlSchema,
          refunds: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          captures: Type.Optional(UrlSchema),
          settlement: Type.Optional(UrlSchema),
          customer: Type.Optional(UrlSchema),
          mandate: Type.Optional(UrlSchema),
          subscription: Type.Optional(UrlSchema),
          order: Type.Optional(UrlSchema),
          terminal: Type.Optional(UrlSchema),
          status: Type.Optional(UrlSchema),
          payOnline: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-payment' },
)

export type ListEntityPayment = Static<typeof ListEntityPaymentSchema>

export const ListPaymentResponseSchema = Type.Intersect(
  [ListEntityPaymentSchema, Type.Object({ method: Type.Optional(MethodResponseSchema) })],
  { ref: 'list-payment-response' },
)

export type ListPaymentResponse = Static<typeof ListPaymentResponseSchema>

export const ListSettlementPaymentResponseSchema = Type.Intersect(
  [
    ListPaymentResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementPaymentStatusSchema),
      settlementAmount: Type.Optional(
        Type.Intersect(
          [
            AmountSchema,
            Type.Any({
              description:
                'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
            }),
          ],
          { readOnly: true },
        ),
      ),
    }),
  ],
  { ref: 'list-settlement-payment-response' },
)

export type ListSettlementPaymentResponse = Static<typeof ListSettlementPaymentResponseSchema>

export const ListEntityCaptureSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
        examples: ['capture'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CaptureTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the capture.',
        examples: ['Capture for cart #12345'],
      }),
    ),
    amount: Type.Optional(AmountNullableSchema),
    status: Type.Optional(CaptureStatusResponseSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    shipmentId: Type.Optional(Type.Union([ShipmentTokenSchema, Type.Null()])),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          payment: UrlSchema,
          settlement: Type.Optional(UrlNullableSchema),
          shipment: Type.Optional(UrlNullableSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-capture' },
)

export type ListEntityCapture = Static<typeof ListEntityCaptureSchema>

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export type ListCaptureResponse = Static<typeof ListCaptureResponseSchema>

export const ListSettlementCaptureResponseSchema = Type.Intersect(
  [
    ListCaptureResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementCaptureStatusSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'list-settlement-capture-response' },
)

export type ListSettlementCaptureResponse = Static<typeof ListSettlementCaptureResponseSchema>

export const ListEntityRefundSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
        examples: ['refund'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(RefundTokenSchema),
    mode: Type.Optional(ModeSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The description of the refund that may be shown to your customer, depending on the payment method used.',
          examples: ['Refunding a Chess Board'],
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(AmountSchema),
    metadata: Type.Optional(MetadataSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    status: Type.Optional(RefundStatusResponseSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    externalReference: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(RefundExternalReferenceTypeResponseSchema),
          id: Type.Optional(
            Type.String({
              description: 'Unique reference from the payment provider',
              examples: [123456789012345],
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    reverseRouting: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
          examples: [false],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    routingReversals: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            amount: Type.Optional(AmountSchema),
            source: Type.Optional(
              Type.Object(
                {
                  type: Type.Optional(RefundRoutingReversalsSourceTypeResponseSchema),
                  organizationId: Type.Optional(OrganizationTokenSchema),
                },
                { description: 'Where the funds will be pulled back from.' },
              ),
            ),
          }),
          {
            description:
              '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
          },
        ),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, payment: UrlSchema, settlement: Type.Optional(UrlNullableSchema) },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-refund' },
)

export type ListEntityRefund = Static<typeof ListEntityRefundSchema>

export const ListRefundResponseSchema = ListEntityRefundSchema

export type ListRefundResponse = Static<typeof ListRefundResponseSchema>

export const ListSettlementRefundResponseSchema = Type.Intersect(
  [
    ListRefundResponseSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      status: Type.Optional(SettlementRefundStatusSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'list-settlement-refund-response' },
)

export type ListSettlementRefundResponse = Static<typeof ListSettlementRefundResponseSchema>

export const ListEntityChargebackSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      examples: ['chargeback'],
      readOnly: true,
    }),
    id: ChargebackTokenSchema,
    amount: AmountSchema,
    reason: Type.Optional(
      Type.Union([
        Type.Object(
          {
            code: Type.String({
              description: 'Technical code provided by the bank.',
              examples: ['AC01'],
            }),
            description: Type.String({
              description: 'A more detailed human-friendly description.',
              examples: ['Account identifier incorrect (i.e. invalid IBAN)'],
            }),
          },
          {
            description:
              'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
            readOnly: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    paymentId: PaymentTokenSchema,
    settlementId: Type.Optional(Type.Union([SettlementTokenSchema, Type.Null()])),
    createdAt: CreatedAtSchema,
    reversedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
          examples: ['2024-03-21T09:13:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: UrlSchema, payment: UrlSchema, settlement: Type.Optional(UrlNullableSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-chargeback' },
)

export type ListEntityChargeback = Static<typeof ListEntityChargebackSchema>

export const ListSettlementChargebackResponseSchema = Type.Intersect(
  [
    ListEntityChargebackSchema,
    Type.Object({
      mode: Type.Optional(SettlementModeSchema),
      settlementAmount: Type.Optional(AmountNullableSchema),
    }),
  ],
  { ref: 'list-settlement-chargeback-response' },
)

export type ListSettlementChargebackResponse = Static<typeof ListSettlementChargebackResponseSchema>

export const ListEntityInvoiceSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      examples: ['invoice'],
      readOnly: true,
    }),
    id: InvoiceTokenSchema,
    reference: Type.String({
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      examples: ['2024.10000'],
      readOnly: true,
    }),
    vatNumber: Type.Union([
      Type.String({
        description: 'The VAT number to which the invoice was issued to, if applicable.',
        examples: ['NL123456789B01'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    status: InvoiceStatusSchema,
    netAmount: Type.Intersect(
      [AmountSchema, Type.Any({ description: 'Total amount of the invoice, excluding VAT.' })],
      { readOnly: true },
    ),
    vatAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description:
            'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        }),
      ],
      { readOnly: true },
    ),
    grossAmount: Type.Intersect(
      [AmountSchema, Type.Any({ description: 'Total amount of the invoice, including VAT.' })],
      { readOnly: true },
    ),
    lines: Type.Array(
      Type.Object({
        period: Type.String({
          description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
          examples: ['2024-01'],
        }),
        description: Type.String({
          description: 'Description of the product.',
          examples: ['Product #1'],
        }),
        count: Type.Integer({
          description: 'Number of products invoiced. For example, the number of payments.',
          examples: [3],
        }),
        vatPercentage: Type.Integer({
          description: 'VAT percentage rate that applies to this product.',
          examples: [21],
        }),
        amount: AmountSchema,
      }),
      { description: 'The collection of products which make up the invoice.', readOnly: true },
    ),
    issuedAt: Type.String({
      description: 'The invoice date in `YYYY-MM-DD` format.',
      examples: ['2024-01-15'],
      readOnly: true,
    }),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
          examples: ['2024-01-20'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
          examples: ['2024-01-30'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema), pdf: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-invoice' },
)

export type ListEntityInvoice = Static<typeof ListEntityInvoiceSchema>

export const ListEntityPermissionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      examples: ['permission'],
      readOnly: true,
    }),
    id: PermissionTokenSchema,
    description: Type.String({
      description: 'A short description of what kind of access the permission enables.',
      examples: ['View your payments'],
      readOnly: true,
    }),
    granted: Type.Boolean({
      description: 'Whether this permission is granted to the app by the organization.',
      examples: [true],
      readOnly: true,
    }),
    _links: Type.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-permission' },
)

export type ListEntityPermission = Static<typeof ListEntityPermissionSchema>

export const ListEntityProfileSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
        examples: ['profile'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
        examples: ['pfl_QkEhN94Ba'],
        readOnly: true,
      }),
    ),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.String({
        description:
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        examples: ['My website name'],
      }),
    ),
    website: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
        examples: ['https://example.com'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        examples: ['test@mollie.com'],
      }),
    ),
    phone: Type.Optional(
      Type.String({
        description: "The phone number associated with the profile's trade name or brand.",
        examples: ['+31208202070'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 500,
        description: "The products or services offered by the profile's website or application.",
        examples: ['My website description'],
      }),
    ),
    countriesOfActivity: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        examples: [['NL', 'GB']],
      }),
    ),
    businessCategory: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
          examples: ['OTHER_MERCHANDISE'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(ProfileStatusResponseSchema),
    review: Type.Optional(
      Type.Object(
        { status: Type.Optional(ProfileReviewStatusResponseSchema) },
        {
          description:
            'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
          examples: [{ status: 'pending' }],
          readOnly: true,
        },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          dashboard: Type.Optional(UrlSchema),
          chargebacks: Type.Optional(UrlSchema),
          methods: Type.Optional(UrlSchema),
          payments: Type.Optional(UrlSchema),
          refunds: Type.Optional(UrlSchema),
          checkoutPreviewUrl: Type.Optional(UrlSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          examples: [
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
        },
      ),
    ),
  },
  { ref: 'list-entity-profile' },
)

export type ListEntityProfile = Static<typeof ListEntityProfileSchema>

export const ListProfileResponseSchema = Type.Intersect(
  [
    ListEntityProfileSchema,
    Type.Object({
      businessCategory: Type.Union([BusinessCategorySchema, Type.Null()]),
      resource: Type.Unknown(),
      id: Type.Unknown(),
      mode: Type.Unknown(),
      name: Type.Unknown(),
      website: Type.Unknown(),
      email: Type.Unknown(),
      phone: Type.Unknown(),
      status: Type.Unknown(),
      createdAt: Type.Unknown(),
      _links: Type.Unknown(),
    }),
  ],
  { ref: 'list-profile-response' },
)

export type ListProfileResponse = Static<typeof ListProfileResponseSchema>

export const ListEntityClientSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      examples: ['client'],
      readOnly: true,
    }),
    id: OrganizationTokenSchema,
    commission: Type.Optional(
      Type.Union([
        Type.Object(
          {
            count: Type.Optional(
              Type.Integer({ description: 'The commission count.', examples: [10] }),
            ),
          },
          { description: 'The commission object.' },
        ),
        Type.Null(),
      ]),
    ),
    organizationCreatedAt: Type.Optional(
      Type.String({
        description:
          'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        examples: ['2023-01-15T13:45:30+00:00'],
        readOnly: true,
      }),
    ),
    _links: Type.Object(
      {
        self: UrlSchema,
        organization: Type.Optional(UrlSchema),
        onboarding: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-client' },
)

export type ListEntityClient = Static<typeof ListEntityClientSchema>

export const ListEntityWebhookSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      examples: ['webhook'],
      readOnly: true,
    }),
    id: Type.String({
      description: 'The identifier uniquely referring to this subscription.',
      examples: ['hook_tNP6fpF9fLJpFWziRcgiH'],
      readOnly: true,
    }),
    url: Type.String({
      description: "The subscription's events destination.",
      examples: ['https://example.com/webhook-endpoint'],
    }),
    profileId: Type.Union([
      Type.String({
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        examples: ['pfl_YyoaNFjtHc'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      description: "The subscription's date time of creation.",
      examples: ['2023-03-15T10:00:00+00:00'],
      readOnly: true,
    }),
    name: Type.String({
      description: "The subscription's name.",
      examples: ['Profile Updates Webhook'],
    }),
    eventTypes: Type.Array(WebhookEventTypesResponseSchema, {
      description: 'The events types that are subscribed.',
      examples: [['profile.create', 'profile.blocked']],
    }),
    status: WebhookStatusSchema,
    mode: ModeSchema,
    _links: Type.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-webhook' },
)

export type ListEntityWebhook = Static<typeof ListEntityWebhookSchema>

export const ListEntityUnmatchedCreditTransferSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      examples: ['unmatched-credit-transfer'],
      readOnly: true,
    }),
    id: UnmatchedCreditTransferTokenSchema,
    profileId: ProfileTokenSchema,
    amount: AmountSchema,
    source: Type.Object(
      {
        format: Type.String({
          description: 'The format of the source account. Currently always `iban`.',
          examples: ['iban'],
        }),
        accountHolderName: Type.String({
          description: 'The name of the account holder who sent the unmatched credit transfer.',
          examples: ['Jan Jansen'],
        }),
        iban: Type.String({
          description: "The IBAN of the sender's bank account.",
          examples: ['NL91ABNA0417164300'],
        }),
        bic: Type.String({ description: "The BIC of the sender's bank.", examples: ['ABNANL2A'] }),
      },
      { description: 'Details about the sender of the credit transfer.', readOnly: true },
    ),
    remittanceInformation: Type.Object(
      {
        unstructured: Type.Optional(
          Type.String({
            description:
              'Unstructured remittance information, such as a free-text payment description.',
            examples: [''],
          }),
        ),
        references: Type.Optional(
          Type.Object(
            {
              creditorReference: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The creditor reference.',
                    examples: ['RF33678094651239'],
                  }),
                  Type.Null(),
                ]),
              ),
              endToEndId: Type.Optional(
                Type.String({
                  description: 'The end-to-end identifier.',
                  examples: ['NOTPROVIDED'],
                }),
              ),
            },
            { description: 'Structured references provided with the unmatched credit transfer.' },
          ),
        ),
      },
      {
        description: 'Remittance information provided with the unmatched credit transfer.',
        readOnly: true,
      },
    ),
    status: UnmatchedCreditTransferStatusSchema,
    createdAt: CreatedAtSchema,
    expiresAt: Type.String({
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-03-22T09:13:37+00:00'],
      readOnly: true,
    }),
    paymentIds: Type.Optional(
      Type.Array(PaymentTokenSchema, {
        description:
          'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
        readOnly: true,
      }),
    ),
    _links: Type.Object(
      {
        self: Type.Optional(
          Type.Object(
            {
              href: Type.Optional(
                Type.String({
                  examples: [
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                  ],
                }),
              ),
              type: Type.Optional(Type.String({ examples: ['application/hal+json'] })),
            },
            { description: 'The URL to this unmatched credit transfer.' },
          ),
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  },
  { ref: 'list-entity-unmatched-credit-transfer' },
)

export type ListEntityUnmatchedCreditTransfer = Static<
  typeof ListEntityUnmatchedCreditTransferSchema
>

export const ListEntityMethodSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      examples: ['method'],
      readOnly: true,
    }),
    id: MethodIdSchema,
    description: Type.String({
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      examples: ['iDeal'],
      readOnly: true,
    }),
    minimumAmount: Type.Intersect(
      [
        AmountSchema,
        Type.Any({
          description: 'The minimum payment amount required to use this payment method.',
        }),
      ],
      { readOnly: true },
    ),
    maximumAmount: AmountNullableSchema,
    image: Type.Object(
      {
        size1x: Type.String({
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
          examples: ['https://...'],
        }),
        size2x: Type.String({
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
          examples: ['https://...'],
        }),
        svg: Type.String({
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          examples: ['https://...'],
        }),
      },
      { description: 'URLs of images representing the payment method.', readOnly: true },
    ),
    status: MethodStatusSchema,
    issuers: Type.Optional(
      Type.Array(
        Type.Object(
          {
            resource: Type.String({ examples: ['issuer'] }),
            id: Type.String({ examples: ['ideal_ABNANL2A'] }),
            name: Type.String({
              description: 'The full name of the issuer.',
              examples: ['ING Bank'],
            }),
            image: Type.Object(
              {
                size1x: Type.Optional(
                  Type.String({
                    description: 'The URL pointing to an icon of 32 by 24 pixels.',
                    examples: ['https://...'],
                  }),
                ),
                size2x: Type.Optional(
                  Type.String({
                    description: 'The URL pointing to an icon of 64 by 48 pixels.',
                    examples: ['https://...'],
                  }),
                ),
                svg: Type.Optional(
                  Type.String({
                    description:
                      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                    examples: ['https://...'],
                  }),
                ),
              },
              {
                description:
                  'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
              },
            ),
          },
          { readOnly: true },
        ),
        {
          description:
            "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
        },
      ),
    ),
    _links: Type.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-method' },
)

export type ListEntityMethod = Static<typeof ListEntityMethodSchema>

export const ListEntityMethodAllSchema = Type.Intersect(
  [
    ListEntityMethodSchema,
    Type.Object({
      pricing: Type.Optional(
        Type.Array(
          Type.Object({
            description: Type.String({
              description:
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              examples: ['The Netherlands'],
            }),
            fixed: AmountSchema,
            variable: Type.String({
              description: 'The variable price charged per payment, as a percentage string.',
              examples: [0],
            }),
            feeRegion: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
                  examples: ['other'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'list-entity-method-all' },
)

export type ListEntityMethodAll = Static<typeof ListEntityMethodAllSchema>

export const ListEntityTerminalSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      examples: ['terminal'],
      readOnly: true,
    }),
    id: TerminalTokenSchema,
    mode: ModeSchema,
    description: Type.String({
      maxLength: 255,
      description:
        'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
      examples: ['Main Terminal'],
    }),
    status: TerminalStatusSchema,
    brand: TerminalBrandSchema,
    model: TerminalModelSchema,
    serialNumber: Type.Union([
      Type.String({
        description:
          'The serial number of the terminal. The serial number is provided at terminal creation time.',
        examples: ['1234567890'],
      }),
      Type.Null(),
    ]),
    currency: Type.String({
      description:
        'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
      examples: ['EUR'],
    }),
    profileId: ProfileTokenSchema,
    createdAt: CreatedAtSchema,
    updatedAt: Type.String({
      description:
        "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2025-03-20T09:13:37+00:00'],
    }),
    _links: Type.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-terminal' },
)

export type ListEntityTerminal = Static<typeof ListEntityTerminalSchema>

export const ListEntityDisputeSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      examples: ['dispute'],
      readOnly: true,
    }),
    id: DisputeTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp of the latest accepted update to the dispute.',
      examples: ['2026-01-15T10:30:00Z'],
      readOnly: true,
    }),
    responseDueBefore: Type.String({
      format: 'date-time',
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
    reason: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description: 'The reason code received from the payment method provider.',
            examples: ['4855'],
            readOnly: true,
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'A human-readable description of the dispute reason.',
            examples: ['Goods or services not provided or not as described'],
            readOnly: true,
          }),
        ),
      },
      { description: 'Details about the dispute reason.', readOnly: true },
    ),
    status: DisputeStatusSchema,
    amount: AmountSchema,
    paymentId: PaymentTokenSchema,
    _links: Type.Object(
      {
        self: Type.Optional(UrlSchema),
        payment: Type.Optional(UrlSchema),
        defenses: Type.Optional(UrlSchema),
      },
      {
        description:
          'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-dispute' },
)

export type ListEntityDispute = Static<typeof ListEntityDisputeSchema>

export const ListEntityDisputeDefenseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      examples: ['dispute-defense'],
      readOnly: true,
    }),
    id: DisputeDefenseTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    submitter: DefenseSubmitterSchema,
    status: DefenseStatusSchema,
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2000,
          description: 'Additional information provided with the defense.',
          examples: ['Customer received the product and used it for several weeks'],
        }),
        Type.Null(),
      ]),
    ),
    evidence: Type.Array(
      Type.Object({
        fileId: Type.Intersect([
          FileTokenSchema,
          Type.Any({ description: 'The ID of the uploaded file.' }),
        ]),
        description: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 255,
              description: 'Description of the evidence.',
              examples: ['Shipping confirmation'],
            }),
            Type.Null(),
          ]),
        ),
        type: EvidenceTypeResponseSchema,
      }),
      {
        maxItems: 50,
        description:
          'Evidence files attached to the defense. A defense can contain up to 50 items.',
        examples: [
          [
            {
              fileId: 'file_1A2B3C4D5E',
              description: 'Shipping confirmation',
              type: 'shipping-proof',
            },
          ],
        ],
      },
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-dispute-defense' },
)

export type ListEntityDisputeDefense = Static<typeof ListEntityDisputeDefenseSchema>

export const ListEntityFileSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      examples: ['file'],
      readOnly: true,
    }),
    id: FileTokenSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
    expiresAt: Type.String({
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      examples: ['2024-02-12T12:13:35.0Z'],
      readOnly: true,
    }),
    filename: Type.String({
      description: 'The original filename.',
      examples: ['shipping-receipt.pdf'],
      readOnly: true,
    }),
    sizeInBytes: Type.Integer({
      description: 'File size in bytes.',
      examples: [8429],
      readOnly: true,
    }),
    purpose: FilePurposeResponseSchema,
    profileId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.',
        examples: ['pfl_5B8cwPMGnU'],
        readOnly: true,
      }),
    ),
    status: FileStatusSchema,
    statusReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
          examples: ['The file has been accepted as valid evidence.'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Object(
      { self: Type.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-file' },
)

export type ListEntityFile = Static<typeof ListEntityFileSchema>

export const ListEntityRouteSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
        examples: ['route'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(ConnectRouteTokenSchema),
    paymentId: Type.Optional(PaymentTokenSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'The description of the route. This description is shown in the reports.',
        examples: ['Payment for Order #12345'],
      }),
    ),
    destination: Type.Optional(
      Type.Object(
        { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
        { description: 'The destination of the route.' },
      ),
    ),
    testmode: Type.Optional(TestmodeCreateSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, payment: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-route' },
)

export type ListEntityRoute = Static<typeof ListEntityRouteSchema>

export const ListRouteGetResponseSchema = Type.Intersect(
  [
    ListEntityRouteSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'paymentId',
          'amount',
          'description',
          'destination',
          'createdAt',
          '_links',
        ],
      },
    ),
  ],
  { ref: 'list-route-get-response' },
)

export type ListRouteGetResponse = Static<typeof ListRouteGetResponseSchema>

export const ListEntityCustomerSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
        examples: ['customer'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(CustomerTokenSchema),
    mode: Type.Optional(ModeSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The full name of the customer.', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          examples: ['example@email.com'],
        }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(Type.Union([LocaleResponseSchema, Type.Null()])),
    metadata: Type.Optional(MetadataSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        {
          self: UrlSchema,
          dashboard: UrlSchema,
          payments: Type.Optional(UrlNullableSchema),
          mandates: Type.Optional(UrlNullableSchema),
          subscriptions: Type.Optional(UrlNullableSchema),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-customer' },
)

export type ListEntityCustomer = Static<typeof ListEntityCustomerSchema>

export const ListCustomerResponseSchema = Type.Intersect(
  [
    ListEntityCustomerSchema,
    Type.Object(
      {},
      {
        required: [
          'resource',
          'id',
          'mode',
          'name',
          'email',
          'locale',
          'metadata',
          'createdAt',
          '_links',
        ],
      },
    ),
  ],
  { ref: 'list-customer-response' },
)

export type ListCustomerResponse = Static<typeof ListCustomerResponseSchema>

export const ListEntityMandateSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
        examples: ['mandate'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(MandateTokenSchema),
    mode: Type.Optional(ModeSchema),
    method: Type.Optional(MandateMethodResponseSchema),
    consumerName: Type.Optional(
      Type.String({ description: "The customer's name.", examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
          examples: ['NL55INGB0000000000'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerBic: Type.Optional(
      Type.Union([
        Type.String({
          description: "The BIC of the customer's bank.",
          examples: ['BANKBIC'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    consumerEmail: Type.Optional(
      Type.Union([
        Type.String({
          description: "The customer's email address. Required for PayPal mandates.",
          examples: ['example@email.com'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(
      Type.Object(
        {
          consumerName: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          consumerAccount: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
                examples: ['NL55INGB0000000000'],
              }),
              Type.Null(),
            ]),
          ),
          consumerBic: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
                examples: ['BANKBIC'],
              }),
              Type.Null(),
            ]),
          ),
          cardHolder: Type.Optional(
            Type.Union([
              Type.String({
                description: "The card holder's name. Available for card mandates.",
                examples: ['John Doe'],
              }),
              Type.Null(),
            ]),
          ),
          cardNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The last four digits of the card number. Available for card mandates.',
                examples: [3240],
              }),
              Type.Null(),
            ]),
          ),
          cardExpiryDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
                examples: ['2025-01-01'],
              }),
              Type.Null(),
            ]),
          ),
          cardLabel: Type.Optional(MandateDetailsCardLabelResponseSchema),
          cardFingerprint: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
                examples: ['d3290e932k02f'],
              }),
              Type.Null(),
            ]),
          ),
        },
        { readOnly: true },
      ),
    ),
    signatureDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
          examples: ['2025-01-01'],
        }),
        Type.Null(),
      ]),
    ),
    mandateReference: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
          examples: ['ID-1023892'],
        }),
        Type.Null(),
      ]),
    ),
    paypalBillingAgreementId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
          examples: ['B-12A34567B8901234CD'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    payPalVaultId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
          examples: ['8kk8451t'],
          writeOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    scopes: Type.Optional(
      Type.Union([
        Type.Array(MandateScopesResponseSchema, {
          description:
            'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(MandateStatusResponseSchema),
    customerId: Type.Optional(CustomerTokenSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema, customer: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-mandate' },
)

export type ListEntityMandate = Static<typeof ListEntityMandateSchema>

export const ListMandateResponseSchema = Type.Intersect(
  [
    ListEntityMandateSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'list-mandate-response' },
)

export type ListMandateResponse = Static<typeof ListMandateResponseSchema>

export const ListEntitySubscriptionSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      examples: ['subscription'],
      readOnly: true,
    }),
    id: SubscriptionTokenSchema,
    mode: ModeSchema,
    status: SubscriptionStatusResponseSchema,
    amount: AmountSchema,
    times: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    timesRemaining: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Number of payments left for the subscription.',
          examples: [5],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    interval: Type.String({
      pattern: '^\\d+ (days?|weeks?|months?)$',
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      examples: ['2 days'],
    }),
    startDate: Type.String({
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      examples: ['2025-01-01'],
    }),
    nextPaymentDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
          examples: ['2025-01-01'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        examples: ['Subscription of streaming channel'],
      }),
    ),
    method: Type.Optional(SubscriptionMethodResponseSchema),
    applicationFee: Type.Optional(
      Type.Object(
        { amount: AmountSchema, description: Type.String({ examples: ['Platform fee'] }) },
        {
          description:
            'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
        },
      ),
    ),
    metadata: Type.Optional(MetadataSchema),
    webhookUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
          examples: ['https://example.com/webhook'],
        }),
        Type.Null(),
      ]),
    ),
    customerId: CustomerTokenSchema,
    mandateId: Type.Optional(Type.Union([MandateTokenSchema, Type.Null()])),
    createdAt: CreatedAtSchema,
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
          examples: ['2025-01-01T13:10:19+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(ProfileTokenSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Object(
      {
        self: UrlSchema,
        customer: UrlSchema,
        mandate: Type.Optional(UrlNullableSchema),
        profile: UrlSchema,
        payments: Type.Optional(UrlNullableSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  },
  { ref: 'list-entity-subscription' },
)

export type ListEntitySubscription = Static<typeof ListEntitySubscriptionSchema>

export const ListSubscriptionResponseSchema = Type.Intersect(
  [
    ListEntitySubscriptionSchema,
    Type.Object(
      {},
      {
        required: [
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
        ],
      },
    ),
  ],
  { ref: 'list-subscription-response' },
)

export type ListSubscriptionResponse = Static<typeof ListSubscriptionResponseSchema>

export const ListEntitySalesInvoiceSchema = Type.Object(
  {
    resource: Type.Optional(
      Type.String({
        description:
          'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
        examples: ['sales-invoice'],
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(SalesInvoiceTokenSchema),
    mode: Type.Optional(ModeSchema),
    testmode: Type.Optional(TestmodeCreateSchema),
    invoiceNumber: Type.Optional(
      Type.Union([
        Type.String({
          description: 'When issued, an invoice number will be set for the sales invoice.',
          examples: ['INV-0000001'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    profileId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
          examples: ['pfl_QkEhN94Ba'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(Type.String({ examples: ['draft'] })),
    eInvoiceStatus: Type.Optional(SalesInvoiceEInvoiceStatusSchema),
    vatScheme: Type.Optional(SalesInvoiceVatSchemeResponseSchema),
    vatMode: Type.Optional(SalesInvoiceVatModeResponseSchema),
    memo: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
          examples: ['This is a memo!'],
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
          },
        ),
        Type.Null(),
      ]),
    ),
    paymentTerm: Type.Optional(SalesInvoicePaymentTermResponseSchema),
    paymentDetails: Type.Optional(
      Type.Any({
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
    emailDetails: Type.Optional(SalesInvoiceEmailDetailsSchema),
    customerId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['cst_8wmqcHMN4U'],
      }),
    ),
    mandateId: Type.Optional(
      Type.String({
        description:
          'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
        examples: ['mdt_pWUnw6pkBN'],
      }),
    ),
    recipientIdentifier: Type.Optional(
      Type.String({
        description:
          "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
        examples: ['customer-xyz-0123'],
      }),
    ),
    recipient: Type.Optional(SalesInvoiceRecipientResponseSchema),
    lines: Type.Optional(
      Type.Union([
        Type.Array(SalesInvoiceLineItemResponseSchema, {
          description:
            'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
        }),
        Type.Null(),
      ]),
    ),
    discount: Type.Optional(SalesInvoiceDiscountResponseSchema),
    isEInvoice: Type.Optional(
      Type.Boolean({
        description:
          "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
        examples: [false],
      }),
    ),
    amountDue: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The amount that is left to be paid.' })],
        { readOnly: true },
      ),
    ),
    subtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT before discounts.' })],
        { readOnly: true },
      ),
    ),
    totalAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total amount with VAT.' })], {
        readOnly: true,
      }),
    ),
    totalVatAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The total VAT amount.' })], {
        readOnly: true,
      }),
    ),
    discountedSubtotalAmount: Type.Optional(
      Type.Intersect(
        [AmountSchema, Type.Any({ description: 'The total amount without VAT after discounts.' })],
        { readOnly: true },
      ),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
    issuedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-03T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    paidAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-10-04T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    dueAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
          examples: ['2024-11-01T10:47:38+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    _links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(UrlSchema),
          invoicePayment: Type.Optional(UrlSchema),
          pdfLink: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          next: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
          previous: Type.Optional(Type.Union([UrlSchema, Type.Null()])),
        },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
          writeOnly: false,
        },
      ),
    ),
  },
  { ref: 'list-entity-sales-invoice' },
)

export type ListEntitySalesInvoice = Static<typeof ListEntitySalesInvoiceSchema>

export const ListSalesInvoiceResponseSchema = Type.Intersect(
  [
    ListEntitySalesInvoiceSchema,
    Type.Object({
      status: Type.Optional(SalesInvoiceStatusResponseSchema),
      paymentDetails: Type.Optional(
        Type.Array(SalesInvoicePaymentDetailsResponseSchema, {
          description:
            'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
        }),
      ),
    }),
  ],
  { ref: 'list-sales-invoice-response' },
)

export type ListSalesInvoiceResponse = Static<typeof ListSalesInvoiceResponseSchema>

export const ListBusinessAccountResponseSchema = Type.Intersect(
  [
    EntityBusinessAccountSchema,
    Type.Object({
      _links: Type.Optional(
        Type.Object(
          { self: UrlSchema, documentation: UrlSchema },
          {
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { ref: 'list-business-account-response' },
)

export type ListBusinessAccountResponse = Static<typeof ListBusinessAccountResponseSchema>

export const ListEntityPayoutSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      examples: ['payout'],
      readOnly: true,
    }),
    id: Type.String({
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      examples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
      readOnly: true,
    }),
    balanceId: Type.String({
      description:
        'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
      examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
    }),
    amount: Type.Optional(AmountNullableSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The description that will appear on the bank statement for this payout.',
          examples: ['My payout description'],
        }),
        Type.Null(),
      ]),
    ),
    status: PayoutStatusSchema,
    statusReason: PayoutStatusReasonSchema,
    createdAt: CreatedAtSchema,
    initiatedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
          examples: ['2024-03-20T09:13:40+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    completedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
          examples: ['2024-03-20T14:00:00+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    canceledAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
          examples: [null],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mode: ModeSchema,
    testmode: Type.Optional(TestmodeCreateSchema),
    _links: Type.Optional(
      Type.Object(
        { self: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'list-entity-payout' },
)

export type ListEntityPayout = Static<typeof ListEntityPayoutSchema>

export const BalanceTransferPartyTypeResponseSchema = Type.Literal('organization', {
  ref: 'balance-transfer-party-type-response',
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
  examples: ['organization'],
})

export type BalanceTransferPartyTypeResponse = Static<typeof BalanceTransferPartyTypeResponseSchema>

export const EntityBalanceTransferPartyResponseSchema = Type.Object(
  {
    type: BalanceTransferPartyTypeResponseSchema,
    id: OrganizationTokenSchema,
    description: Type.String({
      maxLength: 255,
      description:
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
      examples: ['Invoice fee'],
    }),
  },
  {
    ref: 'entity-balance-transfer-party-response',
    description: 'A party involved in the balance transfer, either the sender or the receiver.',
  },
)

export type EntityBalanceTransferPartyResponse = Static<
  typeof EntityBalanceTransferPartyResponseSchema
>

export const BalanceTransferStatusReasonResponseSchema = Type.Union(
  [
    Type.Literal('request_created'),
    Type.Literal('success'),
    Type.Literal('source_not_allowed'),
    Type.Literal('destination_not_allowed'),
    Type.Literal('insufficient_funds'),
    Type.Literal('invalid_source_balance'),
    Type.Literal('invalid_destination_balance'),
    Type.Literal('transfer_request_expired'),
    Type.Literal('transfer_limit_reached'),
  ],
  {
    ref: 'balance-transfer-status-reason-response',
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    examples: ['insufficient_funds'],
  },
)

export type BalanceTransferStatusReasonResponse = Static<
  typeof BalanceTransferStatusReasonResponseSchema
>

export const BalanceTransferCategoryResponseSchema = Type.Union(
  [
    Type.Literal('invoice_collection'),
    Type.Literal('purchase'),
    Type.Literal('chargeback'),
    Type.Literal('refund'),
    Type.Literal('service_penalty'),
    Type.Literal('discount_compensation'),
    Type.Literal('manual_correction'),
    Type.Literal('other_fee'),
  ],
  {
    ref: 'balance-transfer-category-response',
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    examples: ['invoice_collection'],
  },
)

export type BalanceTransferCategoryResponse = Static<typeof BalanceTransferCategoryResponseSchema>

export const EntityBalanceTransferResponseSchema = Type.Object(
  {
    resource: Type.String({
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      examples: ['connect-balance-transfer'],
      readOnly: true,
    }),
    id: ConnectBalanceTransferTokenSchema,
    amount: AmountSchema,
    source: EntityBalanceTransferPartyResponseSchema,
    destination: EntityBalanceTransferPartyResponseSchema,
    description: Type.String({
      maxLength: 255,
      description: 'The transfer description for initiating party.',
      examples: ['Invoice fee'],
    }),
    status: BalanceTransferStatusSchema,
    statusReason: Type.Object(
      {
        code: BalanceTransferStatusReasonResponseSchema,
        message: Type.String({
          description: 'A description of the status reason, localized according to the transfer.',
          examples: ['Insufficient funds in the source balance.'],
        }),
      },
      {
        description: 'The reason for the current status of the transfer, if applicable.',
        readOnly: true,
      },
    ),
    category: Type.Optional(BalanceTransferCategoryResponseSchema),
    metadata: Type.Optional(
      Type.Any({
        description:
          'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
        examples: [{ order_id: 12345, customer_id: 9876 }],
      }),
    ),
    createdAt: CreatedAtSchema,
    executedAt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
          examples: ['2024-03-20T09:28:37+00:00'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    testmode: Type.Optional(OauthTestmodeCreateSchema),
    mode: ModeSchema,
  },
  { ref: 'entity-balance-transfer-response' },
)

export type EntityBalanceTransferResponse = Static<typeof EntityBalanceTransferResponseSchema>

export const ListFromParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const ListLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 250,
          () => 'must be <= 250',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      Type.Null(),
    ]),
  ),
)
export const OauthTestmodeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ParentBalanceIdParamsSchema = resolver(toStandardSchemaV1(BalanceTokenSchema))
export const ParentReportIdParamsSchema = resolver(toStandardSchemaV1(ReportTokenSchema))
export const ParentSettlementIdParamsSchema = resolver(toStandardSchemaV1(SettlementTokenSchema))
export const ListSortParamsSchema = resolver(toStandardSchemaV1(SortingSchema))
export const ProfileIdParamsSchema = resolver(toStandardSchemaV1(ProfileTokenSchema))
export const EmbedParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const TestmodeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ParentInvoiceIdParamsSchema = resolver(toStandardSchemaV1(InvoiceTokenSchema))
export const ParentPermissionIdParamsSchema = resolver(toStandardSchemaV1(PermissionTokenSchema))
export const ParentOrganizationIdParamsSchema = resolver(
  toStandardSchemaV1(OrganizationTokenSchema),
)
export const ParentProfileIdParamsSchema = resolver(toStandardSchemaV1(ProfileTokenSchema))
export const ParentWebhookIdParamsSchema = resolver(toStandardSchemaV1(WebhookTokenSchema))
export const ParentWebhookEventIdParamsSchema = resolver(
  toStandardSchemaV1(WebhookEventTokenSchema),
)
export const ParentConnectBalanceTransferIdParamsSchema = resolver(
  toStandardSchemaV1(ConnectBalanceTransferTokenSchema),
)
export const IncludeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const ParentPaymentIdParamsSchema = resolver(toStandardSchemaV1(PaymentTokenSchema))
export const ParentUnmatchedCreditTransferIdParamsSchema = resolver(
  toStandardSchemaV1(UnmatchedCreditTransferTokenSchema),
)
export const ParentSessionIdParamsSchema = resolver(toStandardSchemaV1(SessionTokenSchema))
export const LocaleParamsSchema = resolver(toStandardSchemaV1(LocaleSchema))
export const ParentMethodIdParamsSchema = resolver(toStandardSchemaV1(MethodIdSchema))
export const ParentProfileAndMeIdParamsSchema = resolver(toStandardSchemaV1(ProfileTokenSchema))
export const ParentMethodWithIssuerIdParamsSchema = resolver(
  toStandardSchemaV1(MethodIdWithIssuerSchema),
)
export const ParentIssuerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ minLength: 1, examples: ['edenred-france-sports'] })),
)
export const ParentRefundIdParamsSchema = resolver(toStandardSchemaV1(RefundTokenSchema))
export const ParentChargebackIdParamsSchema = resolver(toStandardSchemaV1(ChargebackTokenSchema))
export const ParentCaptureIdParamsSchema = resolver(toStandardSchemaV1(CaptureTokenSchema))
export const ParentPaymentLinkIdParamsSchema = resolver(toStandardSchemaV1(PaymentLinkTokenSchema))
export const ParentTerminalIdParamsSchema = resolver(toStandardSchemaV1(TerminalTokenSchema))
export const ParentTerminalPairingCodeIdParamsSchema = resolver(
  toStandardSchemaV1(TerminalPairingCodeTokenSchema),
)
export const ParentDisputeIdParamsSchema = resolver(toStandardSchemaV1(DisputeTokenSchema))
export const RouteIdParamsSchema = resolver(toStandardSchemaV1(ConnectRouteTokenSchema))
export const ParentCustomerIdParamsSchema = resolver(toStandardSchemaV1(CustomerTokenSchema))
export const ParentMandateIdParamsSchema = resolver(toStandardSchemaV1(MandateTokenSchema))
export const ParentSubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(SubscriptionTokenSchema),
)
export const ParentSalesInvoiceIdParamsSchema = resolver(
  toStandardSchemaV1(SalesInvoiceTokenSchema),
)
export const ParentBusinessAccountIdParamsSchema = resolver(
  toStandardSchemaV1(BusinessAccountTokenSchema),
)
export const ParentBusinessAccountTransactionIdParamsSchema = resolver(
  toStandardSchemaV1(BusinessAccountTransactionTokenSchema),
)
export const ParentBusinessAccountsTransferIdParamsSchema = resolver(
  toStandardSchemaV1(BusinessAccountTransferTokenSchema),
)
export const ParentDraftTransferIdParamsSchema = resolver(
  toStandardSchemaV1(DraftTransferTokenSchema),
)
export const BalanceIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.String({ pattern: '^bal_.+', examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
      Type.Null(),
    ]),
  ),
)
export const ParentPayoutIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
)
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] })),
)
export const XClientSignatureParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
)
export const XClientSignedAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
)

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequestSchema)) } },
}

export const _429RateLimitResponse = {
  description: 'Rate Limit has been reached.',
  content: {
    'application/hal+json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
