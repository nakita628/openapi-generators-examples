import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OauthGrantTypeSchema = v.pipe(
  v.picklist(['authorization_code', 'refresh_token']),
  v.metadata({ examples: ['authorization_code'] }),
)

export type OauthGrantType = v.InferOutput<typeof OauthGrantTypeSchema>

export const OauthTokenTypeHintSchema = v.pipe(
  v.picklist(['access_token', 'refresh_token']),
  v.metadata({ examples: ['access_token'] }),
)

export type OauthTokenTypeHint = v.InferOutput<typeof OauthTokenTypeHintSchema>

export const ListCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
  v.description(
    'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
  ),
  v.metadata({ examples: [5] }),
)

export type ListCount = v.InferOutput<typeof ListCountSchema>

export const BalanceTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^bal_.+$/)),
  v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
)

export type BalanceToken = v.InferOutput<typeof BalanceTokenSchema>

export const ModeSchema = v.pipe(
  v.picklist(['live', 'test']),
  v.description('Whether this entity was created in live mode or in test mode.'),
  v.metadata({ examples: ['live'], readOnly: true }),
)

export type Mode = v.InferOutput<typeof ModeSchema>

export const CreatedAtSchema = v.pipe(
  v.string(),
  v.description(
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  ),
  v.metadata({ examples: ['2024-03-20T09:13:37+00:00'], readOnly: true }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CurrenciesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['EUR'] }),
)

export type Currencies = v.InferOutput<typeof CurrenciesSchema>

export const BalanceStatusSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.description('The status of the balance.'),
  v.metadata({ examples: ['active'] }),
)

export type BalanceStatus = v.InferOutput<typeof BalanceStatusSchema>

export const BalanceTransferFrequencySchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
  ),
  v.metadata({ examples: ['daily'] }),
)

export type BalanceTransferFrequency = v.InferOutput<typeof BalanceTransferFrequencySchema>

export const AmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('A three-character ISO 4217 currency code.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('A string containing an exact monetary amount in the given currency.'),
      v.metadata({ examples: ['10.00'] }),
    ),
  }),
  v.description(
    'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  ),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const BalanceTransferDestinationTypeSchema = v.pipe(
  v.literal('bank-account'),
  v.description(
    'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
  ),
  v.metadata({ examples: ['bank-account'] }),
)

export type BalanceTransferDestinationType = v.InferOutput<
  typeof BalanceTransferDestinationTypeSchema
>

export const UrlSchema = v.pipe(
  v.object({
    href: v.pipe(
      v.string(),
      v.description('The actual URL string.'),
      v.metadata({ examples: ['https://...'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The content type of the page or endpoint the URL points to.'),
      v.metadata({ examples: ['application/hal+json'] }),
    ),
  }),
  v.description(
    'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  ),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const EntityBalanceSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
    ),
    v.metadata({ examples: ['balance'], readOnly: true }),
  ),
  id: v.pipe(
    BalanceTokenSchema,
    v.description('The identifier uniquely referring to this balance.'),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: v.pipe(
    CurrenciesSchema,
    v.description("The balance's ISO 4217 currency code."),
    v.metadata({ readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'The description or name of the balance. Can be used to denote the purpose of the balance.',
    ),
    v.metadata({ examples: ['Balance description'], readOnly: true }),
  ),
  status: v.pipe(BalanceStatusSchema, v.metadata({ readOnly: true })),
  transferFrequency: v.optional(
    v.pipe(BalanceTransferFrequencySchema, v.metadata({ readOnly: true })),
  ),
  transferThreshold: v.optional(
    v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
  ),
  transferReference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The transfer reference set to be included in all the transfers for this balance.',
      ),
      v.metadata({ examples: ['RF12-3456-7890-1234'], readOnly: true }),
    ),
  ),
  transferDestination: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            type: BalanceTransferDestinationTypeSchema,
            bankAccount: v.pipe(
              v.string(),
              v.description(
                'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
              ),
              v.metadata({ examples: [123456] }),
            ),
            beneficiaryName: v.pipe(
              v.string(),
              v.description(
                'The full name of the beneficiary the balance amount is to be transferred to.',
              ),
              v.metadata({ examples: ['John Doe'] }),
            ),
          }),
        ),
      ),
      v.description(
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  availableAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  pendingAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityBalance = v.InferOutput<typeof EntityBalanceSchema>

export const UrlNullableSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        href: v.pipe(
          v.string(),
          v.description('The actual URL string.'),
          v.metadata({ examples: ['https://...'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The content type of the page or endpoint the URL points to.'),
          v.metadata({ examples: ['application/hal+json'] }),
        ),
      }),
    ),
  ),
  v.description(
    'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  ),
)

export type UrlNullable = v.InferOutput<typeof UrlNullableSchema>

export const ListLinksSchema = v.pipe(
  v.object({
    self: v.pipe(UrlSchema, v.description('The URL to the current set of items.')),
    previous: v.pipe(UrlNullableSchema, v.description('The previous set of items, if available.')),
    next: v.pipe(UrlNullableSchema, v.description('The next set of items, if available.')),
    documentation: UrlSchema,
  }),
  v.description(
    'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
  ),
)

export type ListLinks = v.InferOutput<typeof ListLinksSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(400), v.maxValue(599)),
      v.description(
        'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
      ),
      v.metadata({ examples: [404] }),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    detail: v.pipe(
      v.string(),
      v.description('A detailed human-readable description of the error that occurred.'),
      v.metadata({ examples: ['The resource does not exist'] }),
    ),
    field: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
        ),
        v.metadata({ examples: ['description'] }),
      ),
    ),
    _links: v.object({
      documentation: v.pipe(
        v.object({
          href: v.pipe(v.string(), v.metadata({ examples: ['https://docs.mollie.com/errors'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['text/html'] })),
        }),
        v.description('The URL to the generic Mollie API error handling guide.'),
      ),
    }),
  }),
  v.description('An error response object.'),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const BalanceReportGroupingSchema = v.pipe(
  v.picklist(['status-balances', 'transaction-categories']),
  v.metadata({ examples: ['status-balances'] }),
)

export type BalanceReportGrouping = v.InferOutput<typeof BalanceReportGroupingSchema>

export const PaymentMethodSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('The payment method, if applicable'),
  v.metadata({ examples: ['creditcard'] }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const BalanceCardIssuerSchema = v.pipe(
  v.picklist(['amex', 'maestro', 'carte-bancaire', 'other']),
  v.metadata({ examples: ['amex'] }),
)

export type BalanceCardIssuer = v.InferOutput<typeof BalanceCardIssuerSchema>

export const BalanceCardAudienceSchema = v.pipe(
  v.picklist(['corporate', 'other']),
  v.metadata({ examples: ['other'] }),
)

export type BalanceCardAudience = v.InferOutput<typeof BalanceCardAudienceSchema>

export const BalanceCardRegionSchema = v.pipe(
  v.picklist(['intra-eea', 'intra-eu', 'domestic', 'other']),
  v.metadata({ examples: ['domestic'] }),
)

export type BalanceCardRegion = v.InferOutput<typeof BalanceCardRegionSchema>

export const BalanceFeeTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['payment-fee'] }),
)

export type BalanceFeeType = v.InferOutput<typeof BalanceFeeTypeSchema>

export const BalancePrepaymentPartTypeSchema = v.pipe(
  v.picklist(['fee', 'fee-reimbursement', 'fee-discount', 'fee-vat', 'fee-rounding-compensation']),
  v.metadata({ examples: ['fee'] }),
)

export type BalancePrepaymentPartType = v.InferOutput<typeof BalancePrepaymentPartTypeSchema>

export const BalanceTransactionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['payment'] }),
)

export type BalanceTransactionType = v.InferOutput<typeof BalanceTransactionTypeSchema>

export const SubTotalsSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of transactions of this type'),
      v.metadata({ examples: [50] }),
    ),
    method: v.pipe(PaymentMethodSchema, v.description('Payment type of the transactions')),
    cardIssuer: v.pipe(
      v.nullable(BalanceCardIssuerSchema),
      v.description(
        'In case of payments transactions with card, the card issuer will be available',
      ),
    ),
    cardAudience: v.pipe(
      v.nullable(BalanceCardAudienceSchema),
      v.description(
        'In case of payments trnsactions with card, the card audience will be available.',
      ),
    ),
    cardRegion: v.pipe(
      v.nullable(BalanceCardRegionSchema),
      v.description(
        'In case of payments transactions with card, the card region will be available.',
      ),
    ),
    feeType: v.pipe(
      v.nullable(BalanceFeeTypeSchema),
      v.description('Present when the transaction represents a fee.'),
    ),
    prepaymentPartType: v.pipe(
      v.nullable(BalancePrepaymentPartTypeSchema),
      v.description(
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
      ),
    ),
    transactionType: v.pipe(
      v.nullable(BalanceTransactionTypeSchema),
      v.description('Represents the transaction type'),
    ),
  }),
)

export type SubTotals = v.InferOutput<typeof SubTotalsSchema>

export const SubTotals2Schema = v.partial(
  v.object({
    'sub-totals': v.nullable(v.array(SubTotalsSchema)),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of transactions of this type'),
      v.metadata({ examples: [50] }),
    ),
    method: v.pipe(PaymentMethodSchema, v.description('Payment type of the transactions')),
    cardIssuer: v.pipe(
      v.nullable(BalanceCardIssuerSchema),
      v.description(
        'In case of payments transactions with card, the card issuer will be available',
      ),
    ),
    cardAudience: v.pipe(
      v.nullable(BalanceCardAudienceSchema),
      v.description(
        'In case of payments trnsactions with card, the card audience will be available.',
      ),
    ),
    cardRegion: v.pipe(
      v.nullable(BalanceCardRegionSchema),
      v.description(
        'In case of payments transactions with card, the card region will be available.',
      ),
    ),
    feeType: v.pipe(
      v.nullable(BalanceFeeTypeSchema),
      v.description('Present when the transaction represents a fee.'),
    ),
    prepaymentPartType: v.pipe(
      v.nullable(BalancePrepaymentPartTypeSchema),
      v.description(
        'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
      ),
    ),
    transactionType: v.pipe(
      v.nullable(BalanceTransactionTypeSchema),
      v.description('Represents the transaction type'),
    ),
  }),
)

export type SubTotals2 = v.InferOutput<typeof SubTotals2Schema>

export const SubGroupSchema = v.partial(
  v.object({ amount: AmountSchema, subtotals: v.nullable(v.array(SubTotals2Schema)) }),
)

export type SubGroup = v.InferOutput<typeof SubGroupSchema>

export const EntityBalanceReportSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
    ),
    v.metadata({ examples: ['balance-report'], readOnly: true }),
  ),
  balanceId: v.pipe(
    BalanceTokenSchema,
    v.description('The ID of the balance this report is generated for.'),
  ),
  timeZone: v.pipe(
    v.string(),
    v.description(
      'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
    ),
    v.metadata({ examples: ['Europe/Amsterdam'] }),
  ),
  from: v.pipe(
    v.string(),
    v.description(
      "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
    ),
    v.metadata({ examples: ['2025-03-31'] }),
  ),
  until: v.pipe(
    v.string(),
    v.description(
      "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
    ),
    v.metadata({ examples: ['2025-03-31'] }),
  ),
  grouping: BalanceReportGroupingSchema,
  totals: v.pipe(
    v.partial(
      v.object({
        pendingBalance: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                open: SubGroupSchema,
                close: SubGroupSchema,
                pending: SubGroupSchema,
                movedToAvailable: SubGroupSchema,
              }),
            ),
          ),
          v.description('The pending balance. Only available if grouping is `status-balances`.'),
        ),
        availableBalance: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                open: SubGroupSchema,
                movedFromPending: SubGroupSchema,
                immediatelyAvailable: SubGroupSchema,
                close: SubGroupSchema,
              }),
            ),
          ),
          v.description('The available balance. Only available if grouping is `status-balances`.'),
        ),
        open: v.pipe(
          v.partial(v.object({ pending: SubGroupSchema, available: SubGroupSchema })),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        close: v.pipe(
          v.partial(v.object({ pending: SubGroupSchema, available: SubGroupSchema })),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        payments: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        refunds: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        chargebacks: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        capital: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        transfers: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        'fee-prepayments': v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        corrections: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
        topups: v.pipe(
          v.partial(
            v.object({
              pending: SubGroupSchema,
              movedToAvailable: SubGroupSchema,
              immediatelyAvailable: SubGroupSchema,
            }),
          ),
          v.description('Only available on `transaction-categories` grouping.'),
        ),
      }),
    ),
    v.description(
      "Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a\ntypical grouping looks like.\n\nIf grouping `status-balances` is chosen, the main grouping is as follows:\n\n* `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and `close` sub-group\n* `availableBalance` containing an `open`, `movedFromPending`, `immediatelyAvailable`, and `close` sub-group\n\nIf grouping `transaction-categories` is chosen, the main grouping is as follows:\n\n* `open` and `close` groups, each containing a `pending` and `available` sub-group\n* Transaction type groups such as `payments`, `refunds`, `chargebacks`, `capital`, `transfers`, `fee-prepayments`, `corrections`, `topups`\neach containing a `pending`, `movedToAvailable`, and\n`immediatelyAvailable` sub-group\n\nEach sub-group typically has:\n\n* An `amount` object containing the group's total amount\n* A `count` integer if relevant (for example, counting the number of refunds)\n* A `subtotals` array containing more sub-group objects if applicable",
    ),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityBalanceReport = v.InferOutput<typeof EntityBalanceReportSchema>

export const BalanceTransactionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^baltr_.+$/)),
  v.metadata({ examples: ['baltr_QM24QwzUWR4ev4Xfgyt29d'] }),
)

export type BalanceTransactionToken = v.InferOutput<typeof BalanceTransactionTokenSchema>

export const AmountNullableSchema = v.pipe(
  v.nullable(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('A three-character ISO 4217 currency code.'),
        v.metadata({ examples: ['EUR'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string containing an exact monetary amount in the given currency.'),
        v.metadata({ examples: ['10.00'] }),
      ),
    }),
  ),
  v.description(
    'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  ),
)

export type AmountNullable = v.InferOutput<typeof AmountNullableSchema>

export const PaymentTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^tr_.+$/)),
  v.metadata({ examples: ['tr_5B8cwPMGnU'] }),
)

export type PaymentToken = v.InferOutput<typeof PaymentTokenSchema>

export const CaptureTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^cpt_.+$/)),
  v.metadata({ examples: ['cpt_vytxeTZskVKR7C7WgdSP3d'] }),
)

export type CaptureToken = v.InferOutput<typeof CaptureTokenSchema>

export const RefundTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^re_.+$/)),
  v.metadata({ examples: ['re_5B8cwPMGnU'] }),
)

export type RefundToken = v.InferOutput<typeof RefundTokenSchema>

export const ChargebackTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^chb_.+$/)),
  v.metadata({ examples: ['chb_xFzwUN4ci8HAmSGUACS4J'] }),
)

export type ChargebackToken = v.InferOutput<typeof ChargebackTokenSchema>

export const TransferTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^trf_.+$/)),
  v.metadata({ examples: ['trf_nyjwa2'] }),
)

export type TransferToken = v.InferOutput<typeof TransferTokenSchema>

export const SettlementTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^stl_.+$/)),
  v.metadata({ examples: ['stl_5B8cwPMGnU'] }),
)

export type SettlementToken = v.InferOutput<typeof SettlementTokenSchema>

export const InvoiceTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^inv_.+$/)),
  v.metadata({ examples: ['inv_aHbjjdrUdm'] }),
)

export type InvoiceToken = v.InferOutput<typeof InvoiceTokenSchema>

export const OrganizationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^org_.+$/)),
  v.metadata({ examples: ['org_1234567'] }),
)

export type OrganizationToken = v.InferOutput<typeof OrganizationTokenSchema>

export const EntityBalanceTransactionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
    ),
    v.metadata({ examples: ['balance-transaction'], readOnly: true }),
  ),
  id: v.pipe(
    BalanceTransactionTokenSchema,
    v.description('The identifier uniquely referring to this balance transaction.'),
    v.metadata({ readOnly: true }),
  ),
  type: v.pipe(
    BalanceTransactionTypeSchema,
    v.description(
      'The type of transaction, for example `payment` or `refund`. Values include the below examples, although this list\nis not definitive.\n\n* Regular payment processing: `payment` `capture` `unauthorized-direct-debit` `failed-payment`\n* Refunds and chargebacks: `refund` `returned-refund` `chargeback` `chargeback-reversal`\n* Settlements: `outgoing-transfer` `canceled-outgoing-transfer` `returned-transfer`\n* Invoicing: `invoice-compensation` `balance-correction`\n* Mollie Connect: `application-fee` `split-payment` `platform-payment-refund` `platform-payment-chargeback`',
    ),
  ),
  resultAmount: v.pipe(
    AmountSchema,
    v.description(
      'The final amount that was moved to or from the balance. If the transaction moves funds away from the balance, for\nexample when it concerns a refund, the amount will be negative.',
    ),
  ),
  initialAmount: v.pipe(
    AmountSchema,
    v.description(
      'The amount that was to be moved to or from the balance, excluding deductions. If the transaction moves funds away\nfrom the balance, for example when it concerns a refund, the amount will be negative.',
    ),
  ),
  deductions: v.optional(
    v.pipe(
      AmountNullableSchema,
      v.description(
        'The total amount of deductions withheld from the movement. For example, if we charge a €0.29 fee on a €10 payment,\nthe deductions amount will be `{"currency":"EUR", "value":"-0.29"}`.\n\nWhen moving funds to a balance, we always round the deduction to a \'real\' amount. Any differences between these\nreal-time rounded amounts and the final invoice will be compensated when the invoice is generated.',
      ),
    ),
  ),
  deductionDetails: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            fees: v.pipe(
              AmountNullableSchema,
              v.description('The amount deducted for all transaction fees.'),
            ),
            commissions: v.pipe(
              AmountNullableSchema,
              v.description('The amount deducted for commissions (e.g Application fees).'),
            ),
            repayments: v.pipe(
              AmountNullableSchema,
              v.description('The amount deducted for Mollie Capital repayments.'),
            ),
            reservations: v.pipe(
              AmountNullableSchema,
              v.description('The amount deducted for rolling reservations.'),
            ),
          }),
        ),
      ),
      v.description(
        'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
      ),
    ),
  ),
  context: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            paymentId: PaymentTokenSchema,
            paymentDescription: v.pipe(
              v.string(),
              v.metadata({ examples: ['Payment Description'] }),
            ),
            captureId: CaptureTokenSchema,
            captureDescription: v.pipe(
              v.string(),
              v.metadata({ examples: ['Capture Description'] }),
            ),
            refundId: RefundTokenSchema,
            refundDescription: v.pipe(v.string(), v.metadata({ examples: ['Refund Description'] })),
            chargebackId: ChargebackTokenSchema,
            chargebackDescription: v.pipe(
              v.string(),
              v.metadata({ examples: ['Chargeback Description'] }),
            ),
            transferId: TransferTokenSchema,
            settlementId: SettlementTokenSchema,
            invoiceId: InvoiceTokenSchema,
            payingOwner: OrganizationTokenSchema,
            paymentOwner: OrganizationTokenSchema,
            organizationId: OrganizationTokenSchema,
            feeType: v.pipe(v.string(), v.metadata({ examples: ['feeType'] })),
            feeId: v.pipe(v.string(), v.metadata({ examples: ['feeId'] })),
          }),
        ),
      ),
      v.description(
        'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
      ),
    ),
  ),
  createdAt: CreatedAtSchema,
})

export type EntityBalanceTransaction = v.InferOutput<typeof EntityBalanceTransactionSchema>

export const ReportTypeSchema = v.pipe(
  v.literal('transaction-margin'),
  v.description(
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  ),
  v.metadata({ examples: ['transaction-margin'] }),
)

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const CreateReportRequestSchema = v.pipe(
  v.object({
    reportType: ReportTypeSchema,
    fromDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
      ),
      v.metadata({ examples: ['2026-08-01'] }),
    ),
    untilDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
      ),
      v.metadata({ examples: ['2026-08-31'] }),
    ),
  }),
  v.description('Generate a transaction margin report for your organization over a date range.'),
)

export type CreateReportRequest = v.InferOutput<typeof CreateReportRequestSchema>

export const ReportTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^rpt_.+$/)),
  v.metadata({ examples: ['rpt_XRAG3v9EUyCDcX99pJ2Vc'] }),
)

export type ReportToken = v.InferOutput<typeof ReportTokenSchema>

export const ReportStatusSchema = v.pipe(
  v.picklist(['pending', 'completed', 'failed']),
  v.description("The report's current status."),
  v.metadata({ examples: ['completed'], readOnly: true }),
)

export type ReportStatus = v.InferOutput<typeof ReportStatusSchema>

export const ReportTypeResponseSchema = v.pipe(
  v.literal('transaction-margin'),
  v.description(
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
  ),
  v.metadata({ examples: ['transaction-margin'] }),
)

export type ReportTypeResponse = v.InferOutput<typeof ReportTypeResponseSchema>

export const CreateReportResponseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
    ),
    v.metadata({ examples: ['report'], readOnly: true }),
  ),
  id: v.pipe(
    v.intersect([
      ReportTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  reportType: ReportTypeResponseSchema,
  fromDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The start date of the report period. Only present for date-range report types.',
      ),
      v.metadata({ examples: ['2026-08-01'], readOnly: true }),
    ),
  ),
  untilDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The end date of the report period. Only present for date-range report types.'),
      v.metadata({ examples: ['2026-08-31'], readOnly: true }),
    ),
  ),
  status: v.pipe(ReportStatusSchema, v.metadata({ readOnly: true })),
  createdAt: CreatedAtSchema,
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type CreateReportResponse = v.InferOutput<typeof CreateReportResponseSchema>

export const ReportStatusReasonCodeSchema = v.pipe(
  v.picklist(['generation-failed', 'validation-failed', 'empty-report']),
  v.description('A machine-readable code for the failure reason.'),
  v.metadata({ examples: ['generation-failed'], readOnly: true }),
)

export type ReportStatusReasonCode = v.InferOutput<typeof ReportStatusReasonCodeSchema>

export const ReportStatusReasonSchema = v.pipe(
  v.object({
    code: ReportStatusReasonCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable explanation of why the report failed.'),
      v.metadata({
        examples: [
          'An error occurred while generating the report. Please try again or contact support if the issue persists.',
        ],
      }),
    ),
  }),
  v.description('Present when `status` is `failed`. Explains what went wrong.'),
  v.metadata({ readOnly: true }),
)

export type ReportStatusReason = v.InferOutput<typeof ReportStatusReasonSchema>

export const EntityReportSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
    ),
    v.metadata({ examples: ['report'], readOnly: true }),
  ),
  id: v.pipe(
    v.intersect([
      ReportTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  reportType: ReportTypeResponseSchema,
  fromDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The start date of the report period. Only present for date-range report types.',
      ),
      v.metadata({ examples: ['2026-08-01'], readOnly: true }),
    ),
  ),
  untilDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The end date of the report period. Only present for date-range report types.'),
      v.metadata({ examples: ['2026-08-31'], readOnly: true }),
    ),
  ),
  status: v.pipe(ReportStatusSchema, v.metadata({ readOnly: true })),
  statusReason: v.optional(ReportStatusReasonSchema),
  createdAt: CreatedAtSchema,
  completedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      ),
      v.metadata({ examples: ['2026-09-01T09:01:12+00:00'], readOnly: true }),
    ),
  ),
  failedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
      ),
      v.metadata({ examples: ['2026-09-01T09:03:00+00:00'], readOnly: true }),
    ),
  ),
  downloadExpiresAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      ),
      v.metadata({ examples: ['2026-09-01T09:16:12+00:00'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      download: v.optional(
        v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'A time-limited, pre-signed download link for the report file. Only present when `status` is\n`completed`.',
            ),
          ),
        ]),
      ),
      documentation: UrlSchema,
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityReport = v.InferOutput<typeof EntityReportSchema>

export const SettlementStatusSchema = v.pipe(
  v.picklist(['open', 'pending', 'processing', 'processing-at-bank', 'paidout', 'failed']),
  v.description('The status of the settlement.'),
  v.metadata({ examples: ['paidout'] }),
)

export type SettlementStatus = v.InferOutput<typeof SettlementStatusSchema>

export const SettlementMethodSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
  ),
  v.metadata({ examples: ['creditcard'] }),
)

export type SettlementMethod = v.InferOutput<typeof SettlementMethodSchema>

export const EntitySettlementBaseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
    ),
    v.metadata({ examples: ['settlement'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The identifier uniquely referring to this settlement.'),
    v.metadata({ examples: ['stl_5B8cwPMGnU'], readOnly: true }),
  ),
  createdAt: v.optional(CreatedAtSchema),
  reference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
      ),
      v.metadata({ examples: ['07049691.2406.01'], readOnly: true }),
    ),
  ),
  settledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
      ),
      v.metadata({ examples: ['2025-03-31T12:54:39+00:00'], readOnly: true }),
    ),
  ),
  status: v.pipe(SettlementStatusSchema, v.metadata({ readOnly: true })),
  amount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(v.any(), v.description('The total amount of the settlement.')),
    ]),
    v.metadata({ readOnly: true }),
  ),
  balanceId: v.pipe(
    BalanceTokenSchema,
    v.description('The balance token that the settlement was settled to.'),
    v.metadata({ readOnly: true }),
  ),
  invoiceId: v.optional(
    v.pipe(
      v.nullable(InvoiceTokenSchema),
      v.description(
        'The ID of the oldest invoice created for all the periods, if the invoice has been created yet.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  periods: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.record(
          v.string(),
          v.partial(
            v.object({
              costs: v.pipe(
                v.array(
                  v.object({
                    description: v.pipe(
                      v.string(),
                      v.description('A description of the cost subtotal'),
                      v.metadata({ examples: ['Credit card - Visa debit consumer domestic'] }),
                    ),
                    method: SettlementMethodSchema,
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of fees'),
                      v.metadata({ examples: [10] }),
                    ),
                    rate: v.pipe(
                      v.object({
                        fixed: AmountNullableSchema,
                        percentage: v.pipe(
                          v.nullable(v.string()),
                          v.metadata({ examples: ['2.5'] }),
                        ),
                      }),
                      v.description(
                        'The service rates, further divided into `fixed` and `percentage` costs.\n\nFor pass-through fees, which are charged by an external party rather than at an agreed Mollie\nrate, both `fixed` and `percentage` are `null`.',
                      ),
                    ),
                    amountNet: v.pipe(
                      AmountSchema,
                      v.description('The net total cost, i.e. excluding VAT'),
                    ),
                    amountVat: v.pipe(AmountNullableSchema, v.description('The applicable VAT')),
                    amountGross: v.pipe(
                      AmountSchema,
                      v.description('The gross total cost, i.e. including VAT'),
                    ),
                  }),
                ),
                v.description(
                  'An array of cost objects, describing the fees withheld for each payment method during this period.',
                ),
              ),
              revenue: v.pipe(
                v.array(
                  v.object({
                    description: v.pipe(
                      v.string(),
                      v.description('A description of the revenue subtotal'),
                      v.metadata({ examples: ['Credit card'] }),
                    ),
                    method: SettlementMethodSchema,
                    count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of payments'),
                      v.metadata({ examples: [10] }),
                    ),
                    amountNet: v.pipe(
                      AmountSchema,
                      v.description('The net total of received funds, i.e. excluding VAT'),
                    ),
                    amountVat: v.pipe(AmountNullableSchema, v.description('The applicable VAT')),
                    amountGross: v.pipe(
                      AmountSchema,
                      v.description('The gross total of received funds, i.e. including VAT'),
                    ),
                  }),
                ),
                v.description(
                  'An array of revenue objects containing the total revenue for each payment method during this period.',
                ),
              ),
              invoiceId: v.pipe(
                v.nullable(InvoiceTokenSchema),
                v.description(
                  'The ID of the invoice created for this period, if the invoice has been created already.',
                ),
              ),
              invoiceReference: v.pipe(
                v.nullable(v.string()),
                v.description('The invoice reference, if the invoice has been created already.'),
                v.metadata({ examples: ['MOLR2021.0001399669'] }),
              ),
            }),
          ),
        ),
      ),
      v.description(
        'For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These\ntransactions are grouped into \'period\' objects — one for each calendar month.\n\nFor example, if a settlement includes funds from 15 April until 4 May, it will include two period objects. One for\nall transactions processed between 15 April and 30 April, and one for all transactions between 1 May and 4 May.\n\nPeriod objects are grouped by year, and then by month. So in the above example, the full `periods` collection will\nlook as follows: `{"2024": {"04": {...}, "05": {...}}}`. The year and month in this documentation are referred as `<year>` and `<month>`.\n\nThe example response should give a good idea of what this looks like in practise.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({}),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntitySettlementBase = v.InferOutput<typeof EntitySettlementBaseSchema>

export const SettlementIdSchema = v.pipe(
  SettlementTokenSchema,
  v.description('The identifier uniquely referring to this settlement.'),
  v.metadata({ readOnly: true }),
)

export type SettlementId = v.InferOutput<typeof SettlementIdSchema>

export const SettlementLinksSchema = v.pipe(
  v.object({
    self: UrlSchema,
    payments: v.optional(
      v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [payments](list-payments) included in this settlement.',
        ),
      ),
    ),
    captures: v.optional(
      v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [captures](list-captures) included in this settlement.',
        ),
      ),
    ),
    refunds: v.optional(
      v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [refunds](list-refunds) deducted from this settlement.',
        ),
      ),
    ),
    chargebacks: v.optional(
      v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [chargebacks](list-chargebacks) deducted from this settlement.',
        ),
      ),
    ),
    invoice: v.optional(
      v.pipe(
        UrlNullableSchema,
        v.description('The API resource URL of the [invoice](list-invoices).'),
      ),
    ),
    documentation: v.optional(UrlSchema),
  }),
  v.description(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
  v.metadata({ readOnly: true }),
)

export type SettlementLinks = v.InferOutput<typeof SettlementLinksSchema>

export const EntitySettlementSchema = v.intersect([
  EntitySettlementBaseSchema,
  v.partial(v.object({ id: SettlementIdSchema, _links: SettlementLinksSchema })),
])

export type EntitySettlement = v.InferOutput<typeof EntitySettlementSchema>

export const OpenSettlementIdSchema = v.pipe(
  v.literal('open'),
  v.metadata({ examples: ['open'], readOnly: true }),
)

export type OpenSettlementId = v.InferOutput<typeof OpenSettlementIdSchema>

export const SettlementConvenienceLinksSchema = v.pipe(
  v.object({ self: UrlSchema, documentation: v.optional(UrlSchema) }),
  v.description(
    "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
  ),
  v.metadata({ readOnly: true }),
)

export type SettlementConvenienceLinks = v.InferOutput<typeof SettlementConvenienceLinksSchema>

export const NextSettlementIdSchema = v.pipe(
  v.literal('next'),
  v.metadata({ examples: ['next'], readOnly: true }),
)

export type NextSettlementId = v.InferOutput<typeof NextSettlementIdSchema>

export const SortingSchema = v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] }))

export type Sorting = v.InferOutput<typeof SortingSchema>

export const ProfileTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^pfl_.+$/)),
  v.description(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  v.metadata({ examples: ['pfl_5B8cwPMGnU'] }),
)

export type ProfileToken = v.InferOutput<typeof ProfileTokenSchema>

export const PaymentLineTypeSchema = v.pipe(
  v.picklist([
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ]),
  v.description(
    'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
  ),
  v.metadata({ examples: ['physical'] }),
)

export type PaymentLineType = v.InferOutput<typeof PaymentLineTypeSchema>

export const LineCategoriesSchema = v.pipe(
  v.picklist(['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume']),
  v.metadata({ examples: ['eco'] }),
)

export type LineCategories = v.InferOutput<typeof LineCategoriesSchema>

export const PaymentLineItemSchema = v.object({
  type: v.optional(PaymentLineTypeSchema),
  description: v.pipe(
    v.string(),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  quantityUnit: v.optional(
    v.pipe(
      v.string(),
      v.description('The unit for the quantity. For example *pcs*, *kg*, or *cm*.'),
      v.metadata({ examples: ['pcs'] }),
    ),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discountAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
      ),
    ),
  ),
  totalAmount: v.pipe(
    AmountSchema,
    v.description(
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
    ),
  ),
  vatRate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      ),
      v.metadata({ examples: ['21.00'] }),
    ),
  ),
  vatAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
      ),
    ),
  ),
  sku: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The SKU, EAN, ISBN or UPC of the product sold.'),
      v.metadata({ examples: ['9780241661628'] }),
    ),
  ),
  categories: v.optional(
    v.pipe(
      v.array(LineCategoriesSchema),
      v.description(
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      ),
      v.metadata({ examples: [['meal', 'eco']] }),
    ),
  ),
  imageUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to an image of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
  productUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to the product page in your web shop of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
})

export type PaymentLineItem = v.InferOutput<typeof PaymentLineItemSchema>

export const RecurringLineItemSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A description of the recurring item. If not present, the main description of the item will be used.',
      ),
      v.metadata({ examples: ['Gym subscription'] }),
    ),
  ),
  interval: v.pipe(
    v.pipe(v.string(), v.regex(/^(\d+) (days?|weeks?|months?)$/)),
    v.description(
      'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
    v.metadata({ examples: ['12 months'] }),
  ),
  amount: v.optional(
    v.pipe(AmountSchema, v.description('Total amount and currency of the recurring item.')),
  ),
  times: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  startDate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
      ),
      v.metadata({ examples: ['2024-12-12'] }),
    ),
  ),
})

export type RecurringLineItem = v.InferOutput<typeof RecurringLineItemSchema>

export const PaymentAddressSchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The title of the person, for example *Mr.* or *Mrs.*.'),
      v.metadata({ examples: ['Mr.'] }),
    ),
    givenName: v.pipe(
      v.string(),
      v.description(
        'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['Piet'] }),
    ),
    familyName: v.pipe(
      v.string(),
      v.description(
        'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['Mondriaan'] }),
    ),
    organizationName: v.pipe(
      v.string(),
      v.description('The name of the organization, in case the addressee is an organization.'),
      v.metadata({ examples: ['Mollie B.V.'] }),
    ),
    streetAndNumber: v.pipe(
      v.string(),
      v.description(
        'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['Keizersgracht 126'] }),
    ),
    streetAdditional: v.pipe(
      v.string(),
      v.description('Any additional addressing details, for example an apartment number.'),
      v.metadata({ examples: ['Apt. 1'] }),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description(
        'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['1234AB'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['piet@example.org'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description(
        'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
      ),
      v.metadata({ examples: [31208202070] }),
    ),
    city: v.pipe(
      v.string(),
      v.description(
        'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['Amsterdam'] }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        'The top-level administrative subdivision of the country. For example: Noord-Holland.',
      ),
      v.metadata({ examples: ['Noord-Holland'] }),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
      ),
      v.metadata({ examples: ['NL'] }),
    ),
  }),
)

export type PaymentAddress = v.InferOutput<typeof PaymentAddressSchema>

export const LocaleSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('Sets the language for customer-facing content and communications.'),
  v.metadata({ examples: ['en_US'] }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const MetadataSchema = v.pipe(
  v.union([v.string(), v.number(), v.partial(v.looseObject({})), v.array(v.string()), v.null()]),
  v.description(
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
  ),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const CaptureModeSchema = v.pipe(
  v.nullable(v.picklist(['automatic', 'manual'])),
  v.description(
    'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
  ),
  v.metadata({ examples: ['manual'] }),
)

export type CaptureMode = v.InferOutput<typeof CaptureModeSchema>

export const RouteTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^rt_.+$/)),
  v.metadata({ examples: ['rt_5B8cwPMGnU'] }),
)

export type RouteToken = v.InferOutput<typeof RouteTokenSchema>

export const RouteDestinationTypeSchema = v.pipe(
  v.literal('organization'),
  v.description(
    'The type of destination. Currently only the destination type `organization` is supported.',
  ),
  v.metadata({ examples: ['organization'] }),
)

export type RouteDestinationType = v.InferOutput<typeof RouteDestinationTypeSchema>

export const EntityPaymentRouteSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
    ),
    v.metadata({ examples: ['route'], readOnly: true }),
  ),
  id: v.pipe(
    RouteTokenSchema,
    v.description(
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
    ),
  ),
  destination: v.pipe(
    v.object({
      type: RouteDestinationTypeSchema,
      organizationId: v.pipe(
        OrganizationTokenSchema,
        v.description(
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
        ),
      ),
    }),
    v.description('The destination of this portion of the payment.'),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description(
      'The date and time when the route was created. The date is given in ISO 8601 format.',
    ),
    v.metadata({ examples: ['2024-12-12T10:00:00+00:00'], readOnly: true }),
  ),
  releaseDate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      ),
      v.metadata({ examples: ['2024-12-12'] }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      payment: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [payment](get-payment) that belong to this route.',
        ),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityPaymentRoute = v.InferOutput<typeof EntityPaymentRouteSchema>

export const SequenceTypeSchema = v.pipe(
  v.picklist(['oneoff', 'first', 'recurring']),
  v.metadata({ examples: ['oneoff'] }),
)

export type SequenceType = v.InferOutput<typeof SequenceTypeSchema>

export const SubscriptionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sub_.+$/)),
  v.metadata({ examples: ['sub_5B8cwPMGnU'] }),
)

export type SubscriptionToken = v.InferOutput<typeof SubscriptionTokenSchema>

export const MandateTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^mdt_.+$/)),
  v.metadata({ examples: ['mdt_5B8cwPMGnU'] }),
)

export type MandateToken = v.InferOutput<typeof MandateTokenSchema>

export const CustomerTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^cst_.+$/)),
  v.metadata({ examples: ['cst_5B8cwPMGnU'] }),
)

export type CustomerToken = v.InferOutput<typeof CustomerTokenSchema>

export const OrderTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ord_.+$/)),
  v.metadata({ examples: ['ord_5B8cwPMGnU'] }),
)

export type OrderToken = v.InferOutput<typeof OrderTokenSchema>

export const PaymentStatusSchema = v.pipe(
  v.picklist(['open', 'pending', 'authorized', 'paid', 'canceled', 'expired', 'failed']),
  v.description(
    "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
  ),
  v.metadata({ examples: ['open'], readOnly: true }),
)

export type PaymentStatus = v.InferOutput<typeof PaymentStatusSchema>

export const StatusReasonCardSchemeSchema = v.picklist([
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

export type StatusReasonCardScheme = v.InferOutput<typeof StatusReasonCardSchemeSchema>

export const StatusReasonMerchantSchema = v.picklist([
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

export type StatusReasonMerchant = v.InferOutput<typeof StatusReasonMerchantSchema>

export const StatusReasonTerminalSchema = v.picklist(['terminal_busy', 'terminal_unreachable'])

export type StatusReasonTerminal = v.InferOutput<typeof StatusReasonTerminalSchema>

export const StatusReasonVoucherSchema = v.picklist([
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

export type StatusReasonVoucher = v.InferOutput<typeof StatusReasonVoucherSchema>

export const StatusReasonCardSchemeResponseSchema = v.picklist([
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

export type StatusReasonCardSchemeResponse = v.InferOutput<
  typeof StatusReasonCardSchemeResponseSchema
>

export const StatusReasonMerchantResponseSchema = v.picklist([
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

export type StatusReasonMerchantResponse = v.InferOutput<typeof StatusReasonMerchantResponseSchema>

export const StatusReasonTerminalResponseSchema = v.picklist([
  'terminal_busy',
  'terminal_unreachable',
])

export type StatusReasonTerminalResponse = v.InferOutput<typeof StatusReasonTerminalResponseSchema>

export const StatusReasonVoucherResponseSchema = v.picklist([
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

export type StatusReasonVoucherResponse = v.InferOutput<typeof StatusReasonVoucherResponseSchema>

export const StatusReasonSchema = v.pipe(
  v.nullable(
    v.object({
      code: v.intersect([
        v.pipe(
          v.string(),
          v.description(
            "A machine-readable code that indicates the reason for the payment's status.",
          ),
          v.metadata({ examples: ['insufficient_funds'] }),
        ),
        v.union([
          StatusReasonCardSchemeResponseSchema,
          StatusReasonMerchantResponseSchema,
          StatusReasonTerminalResponseSchema,
          StatusReasonVoucherResponseSchema,
        ]),
      ]),
      message: v.pipe(
        v.string(),
        v.description(
          'A description of the status reason, localized according to the payment `locale`.',
        ),
        v.metadata({
          examples: [
            'The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.',
          ],
        }),
      ),
    }),
  ),
  v.description(
    'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
  ),
  v.metadata({ readOnly: true }),
)

export type StatusReason = v.InferOutput<typeof StatusReasonSchema>

export const PaymentDetailsCardAuditionSchema = v.pipe(
  v.nullable(v.picklist(['consumer', 'business'])),
  v.description("The card's target audience, if known."),
  v.metadata({ examples: ['consumer'] }),
)

export type PaymentDetailsCardAudition = v.InferOutput<typeof PaymentDetailsCardAuditionSchema>

export const PaymentDetailsCardLabelSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description("The card's label, if known."),
  v.metadata({ examples: ['Mastercard'] }),
)

export type PaymentDetailsCardLabel = v.InferOutput<typeof PaymentDetailsCardLabelSchema>

export const PaymentDetailsCardFundingSchema = v.pipe(
  v.nullable(v.picklist(['debit', 'credit', 'prepaid', 'deferred-debit'])),
  v.description('The card type.'),
  v.metadata({ examples: ['credit'] }),
)

export type PaymentDetailsCardFunding = v.InferOutput<typeof PaymentDetailsCardFundingSchema>

export const PaymentDetailsCardSecuritySchema = v.pipe(
  v.nullable(v.picklist(['normal', '3dsecure'])),
  v.description('The level of security applied during card processing.'),
  v.metadata({ examples: ['normal'] }),
)

export type PaymentDetailsCardSecurity = v.InferOutput<typeof PaymentDetailsCardSecuritySchema>

export const PaymentDetailsFeeRegionSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('The applicable card fee region.'),
  v.metadata({ examples: ['maestro'] }),
)

export type PaymentDetailsFeeRegion = v.InferOutput<typeof PaymentDetailsFeeRegionSchema>

export const PaymentDetailsFailureReasonSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('A failure code to help understand why the payment failed.'),
  v.metadata({ examples: ['card_declined'] }),
)

export type PaymentDetailsFailureReason = v.InferOutput<typeof PaymentDetailsFailureReasonSchema>

export const PaymentDetailsWalletSchema = v.pipe(
  v.nullable(v.picklist(['applepay', 'googlepay'])),
  v.description('The wallet used when creating the payment.'),
  v.metadata({ examples: ['applepay'] }),
)

export type PaymentDetailsWallet = v.InferOutput<typeof PaymentDetailsWalletSchema>

export const PaymentDetailsSellerProtectionSchema = v.pipe(
  v.nullable(v.picklist(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'])),
  v.description(
    "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
  ),
  v.metadata({ examples: ['ELIGIBLE'] }),
)

export type PaymentDetailsSellerProtection = v.InferOutput<
  typeof PaymentDetailsSellerProtectionSchema
>

export const PaymentDetailsCardAuditionResponseSchema = v.pipe(
  v.nullable(v.picklist(['consumer', 'business'])),
  v.description("The card's target audience, if known."),
  v.metadata({ examples: ['consumer'] }),
)

export type PaymentDetailsCardAuditionResponse = v.InferOutput<
  typeof PaymentDetailsCardAuditionResponseSchema
>

export const PaymentDetailsCardLabelResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description("The card's label, if known."),
  v.metadata({ examples: ['Mastercard'] }),
)

export type PaymentDetailsCardLabelResponse = v.InferOutput<
  typeof PaymentDetailsCardLabelResponseSchema
>

export const PaymentDetailsCardFundingResponseSchema = v.pipe(
  v.nullable(v.picklist(['debit', 'credit', 'prepaid', 'deferred-debit'])),
  v.description('The card type.'),
  v.metadata({ examples: ['credit'] }),
)

export type PaymentDetailsCardFundingResponse = v.InferOutput<
  typeof PaymentDetailsCardFundingResponseSchema
>

export const PaymentDetailsCardSecurityResponseSchema = v.pipe(
  v.nullable(v.picklist(['normal', '3dsecure'])),
  v.description('The level of security applied during card processing.'),
  v.metadata({ examples: ['normal'] }),
)

export type PaymentDetailsCardSecurityResponse = v.InferOutput<
  typeof PaymentDetailsCardSecurityResponseSchema
>

export const PaymentDetailsFeeRegionResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('The applicable card fee region.'),
  v.metadata({ examples: ['maestro'] }),
)

export type PaymentDetailsFeeRegionResponse = v.InferOutput<
  typeof PaymentDetailsFeeRegionResponseSchema
>

export const PaymentDetailsFailureReasonResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('A failure code to help understand why the payment failed.'),
  v.metadata({ examples: ['card_declined'] }),
)

export type PaymentDetailsFailureReasonResponse = v.InferOutput<
  typeof PaymentDetailsFailureReasonResponseSchema
>

export const PaymentDetailsWalletResponseSchema = v.pipe(
  v.nullable(v.picklist(['applepay', 'googlepay'])),
  v.description('The wallet used when creating the payment.'),
  v.metadata({ examples: ['applepay'] }),
)

export type PaymentDetailsWalletResponse = v.InferOutput<typeof PaymentDetailsWalletResponseSchema>

export const PaymentDetailsSellerProtectionResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
  ),
  v.metadata({ examples: ['ELIGIBLE'] }),
)

export type PaymentDetailsSellerProtectionResponse = v.InferOutput<
  typeof PaymentDetailsSellerProtectionResponseSchema
>

export const PaymentDetailsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        consumerName: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
          ),
          v.metadata({ examples: ['John Doe'] }),
        ),
        consumerAccount: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
          ),
          v.metadata({ examples: ['NL91ABNA0417164300'] }),
        ),
        consumerBic: v.pipe(
          v.nullable(v.string()),
          v.description("The BIC of the customer's bank account, if applicable."),
          v.metadata({ examples: ['ABNANL2A'] }),
        ),
        shippingAddress: v.pipe(
          v.nullable(v.partial(v.looseObject({}))),
          v.description(
            'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
          ),
        ),
        cardNumber: v.pipe(
          v.nullable(v.string()),
          v.description("The customer's masked card number."),
          v.metadata({ examples: ['************1234'] }),
        ),
        bankName: v.pipe(
          v.string(),
          v.description(
            'The name of the bank that the customer will need to make the bank transfer payment towards.',
          ),
          v.metadata({ examples: ['Mollie Bank'] }),
        ),
        bankAccount: v.pipe(
          v.string(),
          v.description(
            'The bank account number the customer will need to make the bank transfer payment towards.',
          ),
          v.metadata({ examples: ['NL91ABNA0417164300'] }),
        ),
        bankBic: v.pipe(
          v.string(),
          v.description(
            'The BIC of the bank the customer will need to make the bank transfer payment towards.',
          ),
          v.metadata({ examples: ['ABNANL2A'] }),
        ),
        transferReference: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        bizumReference: v.pipe(
          v.nullable(v.string()),
          v.description('Bizum payment reference of the transaction.'),
          v.metadata({ examples: ['2901tq2ure1d'] }),
        ),
        cardFingerprint: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A unique fingerprint for this specific card. Can be used to identify returning customers.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        cardHolder: v.pipe(
          v.nullable(v.string()),
          v.description("The customer's name as shown on their card."),
          v.metadata({ examples: ['John Doe'] }),
        ),
        cardAudience: PaymentDetailsCardAuditionResponseSchema,
        cardLabel: PaymentDetailsCardLabelResponseSchema,
        cardCountryCode: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
          ),
          v.metadata({ examples: ['NL'] }),
        ),
        cardExpiryDate: v.pipe(
          v.nullable(v.string()),
          v.description('The expiry date (`MM/YY`) of the card as displayed on the card.'),
          v.metadata({ examples: ['12/25'] }),
        ),
        cardFunding: PaymentDetailsCardFundingResponseSchema,
        cardSecurity: v.pipe(
          v.nullable(PaymentDetailsCardSecurityResponseSchema),
          v.description(
            'The level of security applied during card processing.\n\nPossible values: `normal` `3dsecure`',
          ),
        ),
        feeRegion: PaymentDetailsFeeRegionResponseSchema,
        cardMaskedNumber: v.pipe(
          v.nullable(v.string()),
          v.description('The first6 and last4 digits of the card number.'),
          v.metadata({ examples: ['...'] }),
        ),
        card3dsEci: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        cardBin: v.pipe(
          v.nullable(v.string()),
          v.description('The first6 digit of the card bank identification number.'),
          v.metadata({ examples: ['...'] }),
        ),
        cardIssuer: v.pipe(
          v.nullable(v.string()),
          v.description('The issuer of the Card.'),
          v.metadata({ examples: ['...'] }),
        ),
        failureReason: v.pipe(
          PaymentDetailsFailureReasonResponseSchema,
          v.description('A failure code to help understand why the payment failed.'),
        ),
        failureMessage: v.pipe(
          v.nullable(v.string()),
          v.description(
            "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
          ),
          v.metadata({ examples: ['Your card was declined.'] }),
        ),
        wallet: v.pipe(
          PaymentDetailsWalletResponseSchema,
          v.description('The wallet used when creating the payment.'),
        ),
        multibancoReference: v.pipe(
          v.nullable(v.string()),
          v.description('Multibanco payment reference of the transaction.'),
          v.metadata({ examples: [123456789] }),
        ),
        multibancoEntity: v.pipe(
          v.nullable(v.string()),
          v.description('Multibanco entity reference of the transaction.'),
          v.metadata({ examples: [98765] }),
        ),
        paypalReference: v.pipe(
          v.nullable(v.string()),
          v.description("PayPal's reference for the payment."),
          v.metadata({ examples: ['...'] }),
        ),
        paypalPayerId: v.pipe(
          v.nullable(v.string()),
          v.description("ID of the customer's PayPal account."),
          v.metadata({ examples: ['...'] }),
        ),
        sellerProtection: v.pipe(
          PaymentDetailsSellerProtectionResponseSchema,
          v.description(
            "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, if the information is made available by PayPal.\n\nClassic values: `Eligible` `Ineligible` `Partially Eligible - INR Only`\n`Partially Eligible - Unauth Only` `PartiallyEligible` `None` `Active`\n`Fraud Control - Unauth Premium Eligible`\n\nCurrent values: `ELIGIBLE` `PARTIALLY_ELIGIBLE` `NOT_ELIGIBLE`\n\n_Note:_ Classic values are legacy and may still appear in older payments.",
          ),
        ),
        paypalFee: v.pipe(
          AmountNullableSchema,
          v.description(
            'An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if\nPayPal will not charge a fee for this transaction.',
          ),
        ),
        customerReference: v.pipe(
          v.string(),
          v.description(
            'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        terminalId: v.pipe(
          v.string(),
          v.description('The ID of the terminal device where the payment took place on.'),
          v.metadata({ examples: ['term_12345'] }),
        ),
        maskedNumber: v.pipe(
          v.nullable(v.string()),
          v.description("The first 6 digits & last 4 digits of the customer's masked card number."),
          v.metadata({ examples: ['...'] }),
        ),
        creditorIdentifier: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        dueDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
          ),
          v.metadata({ examples: ['2025-01-01'] }),
        ),
        signatureDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description(
            'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
          ),
          v.metadata({ examples: ['2024-03-20'] }),
        ),
        bankReasonCode: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        bankReason: v.pipe(
          v.nullable(v.string()),
          v.description('A human-friendly description of the failure reason.'),
          v.metadata({ examples: ['...'] }),
        ),
        endToEndIdentifier: v.pipe(
          v.nullable(v.string()),
          v.description('The end-to-end identifier you provided in the batch file.'),
          v.metadata({ examples: ['...'] }),
        ),
        mandateReference: v.pipe(
          v.nullable(v.string()),
          v.description('The mandate reference you provided in the batch file.'),
          v.metadata({ examples: ['...'] }),
        ),
        batchReference: v.pipe(
          v.nullable(v.string()),
          v.description('The batch reference you provided in the batch file.'),
          v.metadata({ examples: ['...'] }),
        ),
        fileReference: v.pipe(
          v.nullable(v.string()),
          v.description('The file reference you provided in the batch file.'),
          v.metadata({ examples: ['...'] }),
        ),
        qrCode: v.pipe(
          v.partial(
            v.object({
              height: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The height of the QR code image in pixels.'),
                v.metadata({ examples: [300] }),
              ),
              width: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The width of the QR code image in pixels.'),
                v.metadata({ examples: [300] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('The URL to the QR code image.'),
                v.metadata({ examples: ['https://www.mollie.com/images/qr-code.png'] }),
              ),
            }),
          ),
          v.description(
            '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
          ),
        ),
        voucherNumber: v.pipe(
          v.string(),
          v.description(
            'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
          ),
          v.metadata({ examples: ['...'] }),
        ),
        giftcards: v.pipe(
          v.array(v.partial(v.looseObject({}))),
          v.description(
            'An array of detail objects for each gift card that was used on this payment, if any.',
          ),
        ),
        issuer: v.pipe(
          v.string(),
          v.description('For payments with vouchers: the brand name of the first voucher applied.'),
          v.metadata({ examples: ['...'] }),
        ),
        vouchers: v.pipe(
          v.array(v.partial(v.looseObject({}))),
          v.description(
            'An array of detail objects for each voucher that was used on this payment, if any.',
          ),
        ),
        remainderAmount: v.pipe(
          AmountSchema,
          v.description(
            'An amount object for the amount that remained after all gift cards or vouchers were applied.',
          ),
        ),
        remainderMethod: v.pipe(
          v.string(),
          v.description(
            'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
          ),
          v.metadata({ examples: ['creditcard'] }),
        ),
        remainderDetails: v.pipe(
          v.partial(v.looseObject({})),
          v.description(
            '**Optional include.** The full payment method details of the remainder payment.',
          ),
        ),
      }),
    ),
  ),
  v.description(
    "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
  ),
  v.metadata({ readOnly: true }),
)

export type PaymentDetails = v.InferOutput<typeof PaymentDetailsSchema>

export const TestmodeCreateSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description(
    'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  ),
  v.metadata({ examples: [false], writeOnly: true }),
)

export type TestmodeCreate = v.InferOutput<typeof TestmodeCreateSchema>

export const EntityPaymentSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      ),
      v.metadata({ examples: ['payment'], readOnly: true }),
    ),
    id: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      ),
      v.metadata({ examples: ['Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
      ),
    ),
    amountRefunded: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountRemaining: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountCaptured: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountChargedBack: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    redirectUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      ),
      v.metadata({ examples: ['https://example.org/redirect'] }),
    ),
    cancelUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      ),
      v.metadata({ examples: ['https://example.org/cancel'] }),
    ),
    webhookUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      ),
      v.metadata({ examples: ['https://example.org/webhooks'] }),
    ),
    lines: v.pipe(
      v.nullable(
        v.array(
          v.intersect([
            PaymentLineItemSchema,
            v.partial(
              v.object({
                recurring: v.pipe(
                  RecurringLineItemSchema,
                  v.description(
                    'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
                  ),
                ),
              }),
            ),
          ]),
        ),
      ),
      v.description(
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
      ),
    ),
    billingAddress: v.pipe(
      v.intersect([
        PaymentAddressSchema,
        v.partial(
          v.object({
            organizationName: v.pipe(
              v.any(),
              v.description(
                'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              ),
            ),
          }),
        ),
      ]),
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
    ),
    locale: v.pipe(
      v.nullable(LocaleSchema),
      v.description(
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
      ),
    ),
    countryCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(2))),
      v.description(
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      ),
      v.metadata({ examples: ['BE'], readOnly: true }),
    ),
    method: v.any(),
    issuer: v.pipe(
      v.nullable(v.string()),
      v.description(
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      ),
      v.metadata({ examples: ['ideal_INGBNL2A'], writeOnly: true }),
    ),
    restrictPaymentMethodsToCountry: v.pipe(
      v.nullable(v.string()),
      v.description(
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      ),
      v.metadata({ examples: ['NL'] }),
    ),
    metadata: MetadataSchema,
    captureMode: CaptureModeSchema,
    captureDelay: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+ (hours?|days?)$/))),
      v.description(
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      ),
      v.metadata({ examples: ['8 hours'] }),
    ),
    captureBefore: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    applicationFee: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            AmountSchema,
            v.description(
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
            ),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
            v.metadata({ examples: ['Platform fee'] }),
          ),
        }),
      ),
      v.description(
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
      ),
    ),
    routing: v.pipe(
      v.nullable(v.array(EntityPaymentRouteSchema)),
      v.description(
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      ),
    ),
    sequenceType: v.pipe(
      SequenceTypeSchema,
      v.description(
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
      ),
    ),
    subscriptionId: v.pipe(
      v.nullable(SubscriptionTokenSchema),
      v.description(
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mandateId: v.pipe(
      v.nullable(MandateTokenSchema),
      v.description(
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
      ),
    ),
    customerId: v.pipe(
      v.nullable(CustomerTokenSchema),
      v.description(
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
      ),
    ),
    profileId: v.pipe(
      ProfileTokenSchema,
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      ),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      ),
      v.metadata({ readOnly: true }),
    ),
    orderId: v.pipe(
      v.nullable(OrderTokenSchema),
      v.description(
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(PaymentStatusSchema, v.metadata({ readOnly: true })),
    statusReason: StatusReasonSchema,
    isCancelable: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    details: PaymentDetailsSchema,
    createdAt: CreatedAtSchema,
    authorizedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    canceledAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiredAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    failedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    dueDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      ),
      v.metadata({ examples: ['2025-01-01'], writeOnly: true }),
    ),
    storeCredentials: v.pipe(
      v.boolean(),
      v.description(
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      ),
      v.metadata({ examples: [true], writeOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        checkout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
            ),
          ),
        ),
        mobileAppCheckout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
            ),
          ),
        ),
        changePaymentState: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
            ),
          ),
        ),
        dashboard: v.pipe(
          UrlSchema,
          v.description('Direct link to the payment in the Mollie Dashboard.'),
        ),
        refunds: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
            ),
          ),
        ),
        chargebacks: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
            ),
          ),
        ),
        captures: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
            ),
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
            ),
          ),
        ),
        customer: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [customer](get-customer).')),
        ),
        mandate: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [mandate](get-mandate).')),
        ),
        subscription: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The API resource URL of the [subscription](get-subscription).'),
          ),
        ),
        order: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
            ),
          ),
        ),
        terminal: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
            ),
          ),
        ),
        documentation: v.optional(UrlSchema),
        status: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
            ),
          ),
        ),
        payOnline: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityPayment = v.InferOutput<typeof EntityPaymentSchema>

export const MethodSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.metadata({ examples: ['ideal'] }),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const PaymentLineTypeResponseSchema = v.pipe(
  v.picklist([
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ]),
  v.description(
    'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
  ),
  v.metadata({ examples: ['physical'] }),
)

export type PaymentLineTypeResponse = v.InferOutput<typeof PaymentLineTypeResponseSchema>

export const LineCategoriesResponseSchema = v.pipe(
  v.picklist(['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume']),
  v.metadata({ examples: ['eco'] }),
)

export type LineCategoriesResponse = v.InferOutput<typeof LineCategoriesResponseSchema>

export const PaymentLineItemResponseSchema = v.object({
  type: v.optional(PaymentLineTypeResponseSchema),
  description: v.pipe(
    v.string(),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  quantityUnit: v.optional(
    v.pipe(
      v.string(),
      v.description('The unit for the quantity. For example *pcs*, *kg*, or *cm*.'),
      v.metadata({ examples: ['pcs'] }),
    ),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discountAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
      ),
    ),
  ),
  totalAmount: v.pipe(
    AmountSchema,
    v.description(
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
    ),
  ),
  vatRate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      ),
      v.metadata({ examples: ['21.00'] }),
    ),
  ),
  vatAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
      ),
    ),
  ),
  sku: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The SKU, EAN, ISBN or UPC of the product sold.'),
      v.metadata({ examples: ['9780241661628'] }),
    ),
  ),
  categories: v.optional(
    v.pipe(
      v.array(LineCategoriesResponseSchema),
      v.description(
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
      ),
      v.metadata({ examples: [['meal', 'eco']] }),
    ),
  ),
  imageUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to an image of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
  productUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to the product page in your web shop of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
})

export type PaymentLineItemResponse = v.InferOutput<typeof PaymentLineItemResponseSchema>

export const LocaleResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description('Sets the language for customer-facing content and communications.'),
  v.metadata({ examples: ['en_US'] }),
)

export type LocaleResponse = v.InferOutput<typeof LocaleResponseSchema>

export const CaptureModeResponseSchema = v.pipe(
  v.nullable(v.picklist(['automatic', 'manual'])),
  v.description(
    'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
  ),
  v.metadata({ examples: ['manual'] }),
)

export type CaptureModeResponse = v.InferOutput<typeof CaptureModeResponseSchema>

export const RouteDestinationTypeResponseSchema = v.pipe(
  v.literal('organization'),
  v.description(
    'The type of destination. Currently only the destination type `organization` is supported.',
  ),
  v.metadata({ examples: ['organization'] }),
)

export type RouteDestinationTypeResponse = v.InferOutput<typeof RouteDestinationTypeResponseSchema>

export const EntityPaymentRouteResponseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
    ),
    v.metadata({ examples: ['route'], readOnly: true }),
  ),
  id: v.pipe(
    RouteTokenSchema,
    v.description(
      'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
    ),
  ),
  destination: v.pipe(
    v.object({
      type: RouteDestinationTypeResponseSchema,
      organizationId: v.pipe(
        OrganizationTokenSchema,
        v.description(
          'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
        ),
      ),
    }),
    v.description('The destination of this portion of the payment.'),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description(
      'The date and time when the route was created. The date is given in ISO 8601 format.',
    ),
    v.metadata({ examples: ['2024-12-12T10:00:00+00:00'], readOnly: true }),
  ),
  releaseDate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      ),
      v.metadata({ examples: ['2024-12-12'] }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      payment: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [payment](get-payment) that belong to this route.',
        ),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityPaymentRouteResponse = v.InferOutput<typeof EntityPaymentRouteResponseSchema>

export const SequenceTypeResponseSchema = v.pipe(
  v.picklist(['oneoff', 'first', 'recurring']),
  v.metadata({ examples: ['oneoff'] }),
)

export type SequenceTypeResponse = v.InferOutput<typeof SequenceTypeResponseSchema>

export const EntityPaymentResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      ),
      v.metadata({ examples: ['payment'], readOnly: true }),
    ),
    id: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      ),
      v.metadata({ examples: ['Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
      ),
    ),
    amountRefunded: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountRemaining: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountCaptured: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountChargedBack: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    redirectUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      ),
      v.metadata({ examples: ['https://example.org/redirect'] }),
    ),
    cancelUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      ),
      v.metadata({ examples: ['https://example.org/cancel'] }),
    ),
    webhookUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      ),
      v.metadata({ examples: ['https://example.org/webhooks'] }),
    ),
    lines: v.pipe(
      v.nullable(
        v.array(
          v.intersect([
            PaymentLineItemResponseSchema,
            v.partial(
              v.object({
                recurring: v.pipe(
                  RecurringLineItemSchema,
                  v.description(
                    'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
                  ),
                ),
              }),
            ),
          ]),
        ),
      ),
      v.description(
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
      ),
    ),
    billingAddress: v.pipe(
      v.intersect([
        PaymentAddressSchema,
        v.partial(
          v.object({
            organizationName: v.pipe(
              v.any(),
              v.description(
                'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              ),
            ),
          }),
        ),
      ]),
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
    ),
    locale: v.pipe(
      v.nullable(LocaleResponseSchema),
      v.description(
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
      ),
    ),
    countryCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(2))),
      v.description(
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      ),
      v.metadata({ examples: ['BE'], readOnly: true }),
    ),
    method: v.any(),
    issuer: v.pipe(
      v.nullable(v.string()),
      v.description(
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      ),
      v.metadata({ examples: ['ideal_INGBNL2A'], writeOnly: true }),
    ),
    restrictPaymentMethodsToCountry: v.pipe(
      v.nullable(v.string()),
      v.description(
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      ),
      v.metadata({ examples: ['NL'] }),
    ),
    metadata: MetadataSchema,
    captureMode: CaptureModeResponseSchema,
    captureDelay: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+ (hours?|days?)$/))),
      v.description(
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      ),
      v.metadata({ examples: ['8 hours'] }),
    ),
    captureBefore: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    applicationFee: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            AmountSchema,
            v.description(
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
            ),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
            v.metadata({ examples: ['Platform fee'] }),
          ),
        }),
      ),
      v.description(
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
      ),
    ),
    routing: v.pipe(
      v.nullable(v.array(EntityPaymentRouteResponseSchema)),
      v.description(
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      ),
    ),
    sequenceType: v.pipe(
      SequenceTypeResponseSchema,
      v.description(
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
      ),
    ),
    subscriptionId: v.pipe(
      v.nullable(SubscriptionTokenSchema),
      v.description(
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mandateId: v.pipe(
      v.nullable(MandateTokenSchema),
      v.description(
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
      ),
    ),
    customerId: v.pipe(
      v.nullable(CustomerTokenSchema),
      v.description(
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
      ),
    ),
    profileId: v.pipe(
      ProfileTokenSchema,
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      ),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      ),
      v.metadata({ readOnly: true }),
    ),
    orderId: v.pipe(
      v.nullable(OrderTokenSchema),
      v.description(
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(PaymentStatusSchema, v.metadata({ readOnly: true })),
    statusReason: StatusReasonSchema,
    isCancelable: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    details: PaymentDetailsSchema,
    createdAt: CreatedAtSchema,
    authorizedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    canceledAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiredAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    failedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    dueDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      ),
      v.metadata({ examples: ['2025-01-01'], writeOnly: true }),
    ),
    storeCredentials: v.pipe(
      v.boolean(),
      v.description(
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      ),
      v.metadata({ examples: [true], writeOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        checkout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
            ),
          ),
        ),
        mobileAppCheckout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
            ),
          ),
        ),
        changePaymentState: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
            ),
          ),
        ),
        dashboard: v.pipe(
          UrlSchema,
          v.description('Direct link to the payment in the Mollie Dashboard.'),
        ),
        refunds: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
            ),
          ),
        ),
        chargebacks: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
            ),
          ),
        ),
        captures: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
            ),
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
            ),
          ),
        ),
        customer: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [customer](get-customer).')),
        ),
        mandate: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [mandate](get-mandate).')),
        ),
        subscription: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The API resource URL of the [subscription](get-subscription).'),
          ),
        ),
        order: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
            ),
          ),
        ),
        terminal: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
            ),
          ),
        ),
        documentation: v.optional(UrlSchema),
        status: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
            ),
          ),
        ),
        payOnline: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityPaymentResponse = v.InferOutput<typeof EntityPaymentResponseSchema>

export const MethodResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.metadata({ examples: ['ideal'] }),
)

export type MethodResponse = v.InferOutput<typeof MethodResponseSchema>

export const PaymentResponseSchema = v.intersect([
  EntityPaymentResponseSchema,
  v.partial(
    v.object({
      method: v.pipe(
        MethodResponseSchema,
        v.description(
          'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
        ),
      ),
    }),
  ),
])

export type PaymentResponse = v.InferOutput<typeof PaymentResponseSchema>

export const SettlementModeSchema = v.pipe(
  v.literal('live'),
  v.description(
    'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
  ),
  v.metadata({ examples: ['live'], readOnly: true }),
)

export type SettlementMode = v.InferOutput<typeof SettlementModeSchema>

export const SettlementPaymentStatusSchema = v.pipe(
  v.literal('paid'),
  v.description("The payment's status. Settlement payments always have a status of `paid`."),
  v.metadata({ examples: ['paid'], readOnly: true }),
)

export type SettlementPaymentStatus = v.InferOutput<typeof SettlementPaymentStatusSchema>

export const SettlementPaymentResponseSchema = v.intersect([
  PaymentResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementPaymentStatusSchema,
      settlementAmount: v.pipe(
        v.intersect([
          AmountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
            ),
          ),
        ]),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SettlementPaymentResponse = v.InferOutput<typeof SettlementPaymentResponseSchema>

export const CaptureStatusSchema = v.pipe(
  v.picklist(['pending', 'succeeded', 'failed']),
  v.description("The capture's status."),
  v.metadata({ examples: ['succeeded'] }),
)

export type CaptureStatus = v.InferOutput<typeof CaptureStatusSchema>

export const ShipmentTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^shp_.+$/)),
  v.metadata({ examples: ['shp_5x4xQJDWGNcY3tKGL7X5J'] }),
)

export type ShipmentToken = v.InferOutput<typeof ShipmentTokenSchema>

export const EntityCaptureSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      ),
      v.metadata({ examples: ['capture'], readOnly: true }),
    ),
    id: v.pipe(
      CaptureTokenSchema,
      v.description(
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The description of the capture.'),
      v.metadata({ examples: ['Capture for cart #12345'] }),
    ),
    amount: v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
      ),
    ),
    status: v.pipe(CaptureStatusSchema, v.metadata({ readOnly: true })),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    shipmentId: v.pipe(
      v.nullable(ShipmentTokenSchema),
      v.description(
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this capture belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
            ),
          ),
        ),
        shipment: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityCapture = v.InferOutput<typeof EntityCaptureSchema>

export const CaptureStatusResponseSchema = v.pipe(
  v.picklist(['pending', 'succeeded', 'failed']),
  v.description("The capture's status."),
  v.metadata({ examples: ['succeeded'] }),
)

export type CaptureStatusResponse = v.InferOutput<typeof CaptureStatusResponseSchema>

export const EntityCaptureResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      ),
      v.metadata({ examples: ['capture'], readOnly: true }),
    ),
    id: v.pipe(
      CaptureTokenSchema,
      v.description(
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The description of the capture.'),
      v.metadata({ examples: ['Capture for cart #12345'] }),
    ),
    amount: v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
      ),
    ),
    status: v.pipe(CaptureStatusResponseSchema, v.metadata({ readOnly: true })),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    shipmentId: v.pipe(
      v.nullable(ShipmentTokenSchema),
      v.description(
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this capture belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
            ),
          ),
        ),
        shipment: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityCaptureResponse = v.InferOutput<typeof EntityCaptureResponseSchema>

export const CaptureResponseSchema = EntityCaptureResponseSchema

export type CaptureResponse = v.InferOutput<typeof CaptureResponseSchema>

export const SettlementCaptureStatusSchema = v.pipe(
  v.literal('succeeded'),
  v.description("The capture's status. Settlement captures always have a status of `succeeded`."),
  v.metadata({ examples: ['succeeded'], readOnly: true }),
)

export type SettlementCaptureStatus = v.InferOutput<typeof SettlementCaptureStatusSchema>

export const SettlementCaptureResponseSchema = v.intersect([
  CaptureResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementCaptureStatusSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount settled to your account for this capture, converted to the currency your account is settled in.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SettlementCaptureResponse = v.InferOutput<typeof SettlementCaptureResponseSchema>

export const RefundStatusSchema = v.pipe(
  v.picklist(['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled']),
  v.metadata({ examples: ['queued'] }),
)

export type RefundStatus = v.InferOutput<typeof RefundStatusSchema>

export const RefundExternalReferenceTypeSchema = v.pipe(
  v.literal('acquirer-reference'),
  v.description('Specifies the reference type'),
  v.metadata({ examples: ['acquirer-reference'] }),
)

export type RefundExternalReferenceType = v.InferOutput<typeof RefundExternalReferenceTypeSchema>

export const RefundRoutingReversalsSourceTypeSchema = v.pipe(
  v.literal('organization'),
  v.description('The type of source. Currently only the source type `organization` is supported.'),
  v.metadata({ examples: ['organization'] }),
)

export type RefundRoutingReversalsSourceType = v.InferOutput<
  typeof RefundRoutingReversalsSourceTypeSchema
>

export const EntityRefundSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      ),
      v.metadata({ examples: ['refund'], readOnly: true }),
    ),
    id: v.pipe(
      RefundTokenSchema,
      v.description(
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      ),
      v.metadata({ examples: ['Refunding a Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
      ),
    ),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(RefundStatusSchema, v.metadata({ readOnly: true })),
    createdAt: CreatedAtSchema,
    externalReference: v.pipe(
      v.partial(
        v.object({
          type: RefundExternalReferenceTypeSchema,
          id: v.pipe(
            v.string(),
            v.description('Unique reference from the payment provider'),
            v.metadata({ examples: [123456789012345] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    reverseRouting: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      ),
      v.metadata({ examples: [false], writeOnly: true }),
    ),
    routingReversals: v.pipe(
      v.nullable(
        v.array(
          v.partial(
            v.object({
              amount: v.pipe(AmountSchema, v.description('The amount that will be pulled back.')),
              source: v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      RefundRoutingReversalsSourceTypeSchema,
                      v.metadata({ writeOnly: true }),
                    ),
                    organizationId: v.pipe(
                      OrganizationTokenSchema,
                      v.description(
                        'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                      ),
                    ),
                  }),
                ),
                v.description('Where the funds will be pulled back from.'),
              ),
            }),
          ),
        ),
      ),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
      ),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this refund belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityRefund = v.InferOutput<typeof EntityRefundSchema>

export const RefundStatusResponseSchema = v.pipe(
  v.picklist(['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled']),
  v.metadata({ examples: ['queued'] }),
)

export type RefundStatusResponse = v.InferOutput<typeof RefundStatusResponseSchema>

export const RefundExternalReferenceTypeResponseSchema = v.pipe(
  v.literal('acquirer-reference'),
  v.description('Specifies the reference type'),
  v.metadata({ examples: ['acquirer-reference'] }),
)

export type RefundExternalReferenceTypeResponse = v.InferOutput<
  typeof RefundExternalReferenceTypeResponseSchema
>

export const RefundRoutingReversalsSourceTypeResponseSchema = v.pipe(
  v.literal('organization'),
  v.description('The type of source. Currently only the source type `organization` is supported.'),
  v.metadata({ examples: ['organization'] }),
)

export type RefundRoutingReversalsSourceTypeResponse = v.InferOutput<
  typeof RefundRoutingReversalsSourceTypeResponseSchema
>

export const EntityRefundResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      ),
      v.metadata({ examples: ['refund'], readOnly: true }),
    ),
    id: v.pipe(
      RefundTokenSchema,
      v.description(
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      ),
      v.metadata({ examples: ['Refunding a Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
      ),
    ),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(RefundStatusResponseSchema, v.metadata({ readOnly: true })),
    createdAt: CreatedAtSchema,
    externalReference: v.pipe(
      v.partial(
        v.object({
          type: RefundExternalReferenceTypeResponseSchema,
          id: v.pipe(
            v.string(),
            v.description('Unique reference from the payment provider'),
            v.metadata({ examples: [123456789012345] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    reverseRouting: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      ),
      v.metadata({ examples: [false], writeOnly: true }),
    ),
    routingReversals: v.pipe(
      v.nullable(
        v.array(
          v.partial(
            v.object({
              amount: v.pipe(AmountSchema, v.description('The amount that will be pulled back.')),
              source: v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      RefundRoutingReversalsSourceTypeResponseSchema,
                      v.metadata({ writeOnly: true }),
                    ),
                    organizationId: v.pipe(
                      OrganizationTokenSchema,
                      v.description(
                        'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                      ),
                    ),
                  }),
                ),
                v.description('Where the funds will be pulled back from.'),
              ),
            }),
          ),
        ),
      ),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
      ),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this refund belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityRefundResponse = v.InferOutput<typeof EntityRefundResponseSchema>

export const RefundResponseSchema = EntityRefundResponseSchema

export type RefundResponse = v.InferOutput<typeof RefundResponseSchema>

export const SettlementRefundStatusSchema = v.pipe(
  v.picklist(['refunded', 'failed']),
  v.description(
    "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
  ),
  v.metadata({ examples: ['refunded'], readOnly: true }),
)

export type SettlementRefundStatus = v.InferOutput<typeof SettlementRefundStatusSchema>

export const SettlementRefundResponseSchema = v.intersect([
  RefundResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementRefundStatusSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SettlementRefundResponse = v.InferOutput<typeof SettlementRefundResponseSchema>

export const EntityChargebackSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
    ),
    v.metadata({ examples: ['chargeback'], readOnly: true }),
  ),
  id: v.pipe(
    ChargebackTokenSchema,
    v.description('The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.'),
    v.metadata({ readOnly: true }),
  ),
  amount: v.pipe(AmountSchema, v.description('The amount charged back by the customer.')),
  reason: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          code: v.pipe(
            v.string(),
            v.description('Technical code provided by the bank.'),
            v.metadata({ examples: ['AC01'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('A more detailed human-friendly description.'),
            v.metadata({ examples: ['Account identifier incorrect (i.e. invalid IBAN)'] }),
          ),
        }),
      ),
      v.description(
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  paymentId: v.pipe(
    PaymentTokenSchema,
    v.description(
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    ),
    v.metadata({ readOnly: true }),
  ),
  settlementId: v.optional(
    v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdAt: CreatedAtSchema,
  reversedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
      v.metadata({ examples: ['2024-03-21T09:13:37+00:00'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      payment: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
        ),
      ),
      settlement: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
          ),
        ),
      ),
      documentation: UrlSchema,
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityChargeback = v.InferOutput<typeof EntityChargebackSchema>

export const SettlementChargebackResponseSchema = v.intersect([
  EntityChargebackSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type SettlementChargebackResponse = v.InferOutput<typeof SettlementChargebackResponseSchema>

export const InvoiceStatusSchema = v.pipe(
  v.picklist(['open', 'paid', 'overdue']),
  v.description('Status of the invoice.'),
  v.metadata({ examples: ['open'] }),
)

export type InvoiceStatus = v.InferOutput<typeof InvoiceStatusSchema>

export const EntityInvoiceSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
    ),
    v.metadata({ examples: ['invoice'], readOnly: true }),
  ),
  id: v.pipe(InvoiceTokenSchema, v.metadata({ readOnly: true })),
  reference: v.pipe(
    v.string(),
    v.description('The reference number of the invoice. An example value would be: `2024.10000`.'),
    v.metadata({ examples: ['2024.10000'], readOnly: true }),
  ),
  vatNumber: v.pipe(
    v.nullable(v.string()),
    v.description('The VAT number to which the invoice was issued to, if applicable.'),
    v.metadata({ examples: ['NL123456789B01'], readOnly: true }),
  ),
  status: v.pipe(InvoiceStatusSchema, v.metadata({ readOnly: true })),
  netAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(v.any(), v.description('Total amount of the invoice, excluding VAT.')),
    ]),
    v.metadata({ readOnly: true }),
  ),
  vatAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  grossAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(v.any(), v.description('Total amount of the invoice, including VAT.')),
    ]),
    v.metadata({ readOnly: true }),
  ),
  lines: v.pipe(
    v.array(
      v.object({
        period: v.pipe(
          v.string(),
          v.description(
            'The administrative period in `YYYY-MM` on which the line should be booked.',
          ),
          v.metadata({ examples: ['2024-01'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the product.'),
          v.metadata({ examples: ['Product #1'] }),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of products invoiced. For example, the number of payments.'),
          v.metadata({ examples: [3] }),
        ),
        vatPercentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('VAT percentage rate that applies to this product.'),
          v.metadata({ examples: [21] }),
        ),
        amount: v.pipe(AmountSchema, v.description('Line item amount excluding VAT.')),
      }),
    ),
    v.description('The collection of products which make up the invoice.'),
    v.metadata({ readOnly: true }),
  ),
  issuedAt: v.pipe(
    v.string(),
    v.description('The invoice date in `YYYY-MM-DD` format.'),
    v.metadata({ examples: ['2024-01-15'], readOnly: true }),
  ),
  paidAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      ),
      v.metadata({ examples: ['2024-01-20'], readOnly: true }),
    ),
  ),
  dueAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2024-01-30'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(
      v.object({
        self: v.pipe(UrlSchema, v.description('URL to the current invoice resource.')),
        pdf: v.pipe(UrlSchema, v.description('URL to a downloadable PDF of the invoice.')),
        documentation: v.pipe(UrlSchema, v.description('URL to the API documentation.')),
      }),
    ),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityInvoice = v.InferOutput<typeof EntityInvoiceSchema>

export const PermissionTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ examples: ['payments.read'] }),
)

export type PermissionToken = v.InferOutput<typeof PermissionTokenSchema>

export const EntityPermissionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
    ),
    v.metadata({ examples: ['permission'], readOnly: true }),
  ),
  id: v.pipe(
    PermissionTokenSchema,
    v.description(
      'The identifier uniquely referring to this permission. Example: `payments.read`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description('A short description of what kind of access the permission enables.'),
    v.metadata({ examples: ['View your payments'], readOnly: true }),
  ),
  granted: v.pipe(
    v.boolean(),
    v.description('Whether this permission is granted to the app by the organization.'),
    v.metadata({ examples: [true], readOnly: true }),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityPermission = v.InferOutput<typeof EntityPermissionSchema>

export const AddressSchema = v.object({
  streetAndNumber: v.pipe(
    v.string(),
    v.description('A street and street number.'),
    v.metadata({ examples: ['Keizersgracht 126'] }),
  ),
  postalCode: v.pipe(
    v.string(),
    v.description(
      'A postal code. This field may be required if the provided country has a postal code system.',
    ),
    v.metadata({ examples: ['1015 CW'] }),
  ),
  city: v.pipe(v.string(), v.metadata({ examples: ['Amsterdam'] })),
  country: v.pipe(
    v.string(),
    v.description(
      'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
    v.metadata({ examples: ['NL'] }),
  ),
})

export type Address = v.InferOutput<typeof AddressSchema>

export const OrganizationVatRegulationSchema = v.pipe(
  v.nullable(v.picklist(['dutch', 'british', 'shifted'])),
  v.description(
    'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
  ),
  v.metadata({ examples: ['dutch'] }),
)

export type OrganizationVatRegulation = v.InferOutput<typeof OrganizationVatRegulationSchema>

export const EntityOrganizationSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
    ),
    v.metadata({ examples: ['organization'], readOnly: true }),
  ),
  id: v.pipe(OrganizationTokenSchema, v.metadata({ readOnly: true })),
  name: v.pipe(
    v.string(),
    v.description('The name of the organization.'),
    v.metadata({ examples: ['My Online Store'], readOnly: true }),
  ),
  email: v.pipe(
    v.string(),
    v.description(
      'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    ),
    v.metadata({ examples: ['example@mail.com'], readOnly: true }),
  ),
  locale: v.pipe(
    LocaleResponseSchema,
    v.description('The preferred locale of the merchant, as set in their Mollie dashboard.'),
    v.metadata({ readOnly: true }),
  ),
  address: v.optional(v.pipe(AddressSchema, v.description('The address of the organization.'))),
  registrationNumber: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The registration number of the organization at their local chamber of commerce.',
      ),
      v.metadata({ examples: ['12345678'] }),
    ),
  ),
  vatNumber: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
      ),
      v.metadata({ examples: ['NL123456789B01'] }),
    ),
  ),
  vatRegulation: v.optional(OrganizationVatRegulationSchema),
  _links: v.pipe(
    v.partial(
      v.object({
        self: UrlSchema,
        dashboard: v.pipe(
          UrlSchema,
          v.description("Direct link to the organization's Mollie dashboard."),
        ),
        documentation: UrlSchema,
      }),
    ),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityOrganization = v.InferOutput<typeof EntityOrganizationSchema>

export const ProfileStatusSchema = v.pipe(
  v.picklist(['unverified', 'verified', 'blocked']),
  v.description(
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  ),
  v.metadata({ examples: ['unverified'] }),
)

export type ProfileStatus = v.InferOutput<typeof ProfileStatusSchema>

export const ProfileReviewStatusSchema = v.pipe(
  v.picklist(['pending', 'rejected']),
  v.description('The status of the requested changes.'),
  v.metadata({ examples: ['pending'] }),
)

export type ProfileReviewStatus = v.InferOutput<typeof ProfileReviewStatusSchema>

export const EntityProfileSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      ),
      v.metadata({ examples: ['profile'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'], readOnly: true }),
    ),
    mode: v.pipe(ModeSchema, v.metadata({ examples: ['live'] })),
    name: v.pipe(
      v.string(),
      v.description(
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      ),
      v.metadata({ examples: ['My website name'] }),
    ),
    website: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      ),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      ),
      v.metadata({ examples: ['test@mollie.com'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The phone number associated with the profile's trade name or brand."),
      v.metadata({ examples: ['+31208202070'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(500)),
      v.description("The products or services offered by the profile's website or application."),
      v.metadata({ examples: ['My website description'] }),
    ),
    countriesOfActivity: v.pipe(
      v.array(v.string()),
      v.description(
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      ),
      v.metadata({ examples: [['NL', 'GB']] }),
    ),
    businessCategory: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      ),
      v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
    ),
    status: v.pipe(ProfileStatusSchema, v.metadata({ readOnly: true })),
    review: v.pipe(
      v.partial(v.object({ status: ProfileReviewStatusSchema })),
      v.description(
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      ),
      v.metadata({ examples: [{ status: 'pending' }], readOnly: true }),
    ),
    createdAt: v.pipe(CreatedAtSchema, v.metadata({ examples: ['2022-01-19T12:30:22+00:00'] })),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          dashboard: v.pipe(
            UrlSchema,
            v.description('Link to the profile in the Mollie dashboard.'),
          ),
          chargebacks: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the chargebacks that belong to this profile.'),
          ),
          methods: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the methods that are enabled for this profile.'),
          ),
          payments: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the payments that belong to this profile.'),
          ),
          refunds: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the refunds that belong to this profile.'),
          ),
          checkoutPreviewUrl: v.pipe(
            UrlSchema,
            v.description(
              'The hosted checkout preview URL. You need to be logged in to access this page.',
            ),
          ),
          documentation: UrlSchema,
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({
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
      }),
    ),
  }),
)

export type EntityProfile = v.InferOutput<typeof EntityProfileSchema>

export const BusinessCategorySchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  ),
  v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
)

export type BusinessCategory = v.InferOutput<typeof BusinessCategorySchema>

export const ProfileStatusResponseSchema = v.pipe(
  v.picklist(['unverified', 'verified', 'blocked']),
  v.description(
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  ),
  v.metadata({ examples: ['unverified'] }),
)

export type ProfileStatusResponse = v.InferOutput<typeof ProfileStatusResponseSchema>

export const ProfileReviewStatusResponseSchema = v.pipe(
  v.picklist(['pending', 'rejected']),
  v.description('The status of the requested changes.'),
  v.metadata({ examples: ['pending'] }),
)

export type ProfileReviewStatusResponse = v.InferOutput<typeof ProfileReviewStatusResponseSchema>

export const EntityProfileResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      ),
      v.metadata({ examples: ['profile'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'], readOnly: true }),
    ),
    mode: v.pipe(ModeSchema, v.metadata({ examples: ['live'] })),
    name: v.pipe(
      v.string(),
      v.description(
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      ),
      v.metadata({ examples: ['My website name'] }),
    ),
    website: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      ),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      ),
      v.metadata({ examples: ['test@mollie.com'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The phone number associated with the profile's trade name or brand."),
      v.metadata({ examples: ['+31208202070'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(500)),
      v.description("The products or services offered by the profile's website or application."),
      v.metadata({ examples: ['My website description'] }),
    ),
    countriesOfActivity: v.pipe(
      v.array(v.string()),
      v.description(
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      ),
      v.metadata({ examples: [['NL', 'GB']] }),
    ),
    businessCategory: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      ),
      v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
    ),
    status: v.pipe(ProfileStatusResponseSchema, v.metadata({ readOnly: true })),
    review: v.pipe(
      v.partial(v.object({ status: ProfileReviewStatusResponseSchema })),
      v.description(
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      ),
      v.metadata({ examples: [{ status: 'pending' }], readOnly: true }),
    ),
    createdAt: v.pipe(CreatedAtSchema, v.metadata({ examples: ['2022-01-19T12:30:22+00:00'] })),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          dashboard: v.pipe(
            UrlSchema,
            v.description('Link to the profile in the Mollie dashboard.'),
          ),
          chargebacks: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the chargebacks that belong to this profile.'),
          ),
          methods: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the methods that are enabled for this profile.'),
          ),
          payments: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the payments that belong to this profile.'),
          ),
          refunds: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the refunds that belong to this profile.'),
          ),
          checkoutPreviewUrl: v.pipe(
            UrlSchema,
            v.description(
              'The hosted checkout preview URL. You need to be logged in to access this page.',
            ),
          ),
          documentation: UrlSchema,
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({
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
      }),
    ),
  }),
)

export type EntityProfileResponse = v.InferOutput<typeof EntityProfileResponseSchema>

export const ProfileResponseSchema = v.intersect([
  EntityProfileResponseSchema,
  v.pipe(
    v.looseObject({ businessCategory: v.nullable(BusinessCategorySchema) }),
    v.check((input) =>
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
  ),
])

export type ProfileResponse = v.InferOutput<typeof ProfileResponseSchema>

export const ProfileRequestSchema = v.intersect([
  EntityProfileSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['name', 'website', 'email', 'phone'].every((key) => key in input)),
  ),
])

export type ProfileRequest = v.InferOutput<typeof ProfileRequestSchema>

export const OnboardingStatusSchema = v.pipe(
  v.picklist(['needs-data', 'in-review', 'completed']),
  v.description("The current status of the organization's onboarding process."),
  v.metadata({ examples: ['completed'] }),
)

export type OnboardingStatus = v.InferOutput<typeof OnboardingStatusSchema>

export const EntityOnboardingStatusSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
    ),
    v.metadata({ examples: ['onboarding'], readOnly: true }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the organization.'),
    v.metadata({ examples: ['My webshop'], readOnly: true }),
  ),
  status: v.pipe(OnboardingStatusSchema, v.metadata({ readOnly: true })),
  canReceivePayments: v.pipe(
    v.boolean(),
    v.description('Whether the organization can receive payments.'),
    v.metadata({ examples: [true], readOnly: true }),
  ),
  canReceiveSettlements: v.pipe(
    v.boolean(),
    v.description(
      'Whether the organization can receive settlements to their external bank account.',
    ),
    v.metadata({ examples: [true], readOnly: true }),
  ),
  signedUpAt: v.pipe(
    v.string(),
    v.description(
      'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2023-01-15T13:45:30+00:00'], readOnly: true }),
  ),
  _links: v.pipe(
    v.partial(
      v.object({
        self: UrlSchema,
        dashboard: v.pipe(
          UrlSchema,
          v.description(
            'Direct link to the onboarding process in the Mollie dashboard. The merchant can be redirected to this page to\ncomplete their onboarding.',
          ),
        ),
        organization: v.pipe(UrlSchema, v.description('The API resource URL of the organization.')),
        documentation: UrlSchema,
      }),
    ),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityOnboardingStatus = v.InferOutput<typeof EntityOnboardingStatusSchema>

export const OnboardingVatRegulationSchema = v.pipe(
  v.nullable(v.picklist(['dutch', 'british', 'shifted'])),
  v.description(
    'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
  ),
  v.metadata({ examples: ['dutch'] }),
)

export type OnboardingVatRegulation = v.InferOutput<typeof OnboardingVatRegulationSchema>

export const CapabilityStatusSchema = v.pipe(
  v.picklist(['unrequested', 'enabled', 'disabled', 'pending']),
  v.metadata({ examples: ['pending'] }),
)

export type CapabilityStatus = v.InferOutput<typeof CapabilityStatusSchema>

export const CapabilityStatusReasonSchema = v.pipe(
  v.nullable(v.picklist(['requirement-past-due', 'onboarding-information-needed'])),
  v.metadata({ examples: ['requirement-past-due'] }),
)

export type CapabilityStatusReason = v.InferOutput<typeof CapabilityStatusReasonSchema>

export const CapabilityRequirementStatusSchema = v.pipe(
  v.picklist(['currently-due', 'past-due', 'requested']),
  v.description(
    'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
  ),
  v.metadata({ examples: ['past-due'] }),
)

export type CapabilityRequirementStatus = v.InferOutput<typeof CapabilityRequirementStatusSchema>

export const EntityCapabilityRequirementSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description(
      'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
    ),
    v.metadata({ examples: ['needs-data'] }),
  ),
  status: CapabilityRequirementStatusSchema,
  dueDate: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
    ),
    v.metadata({ examples: ['2024-01-01T12:00:00+00:00'] }),
  ),
  _links: v.partial(
    v.object({
      dashboard: v.pipe(
        UrlSchema,
        v.description(
          'If known, a deep link to the Mollie dashboard of the client, where the requirement can be fulfilled.\nFor example, where necessary documents are to be uploaded.',
        ),
      ),
    }),
  ),
})

export type EntityCapabilityRequirement = v.InferOutput<typeof EntityCapabilityRequirementSchema>

export const EntityCapabilitySchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description('Always the word `capability` for this resource type.'),
    v.metadata({ examples: ['capability'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('A unique name for this capability like `payments` / `settlements`.'),
    v.metadata({ examples: ['payments'] }),
  ),
  status: CapabilityStatusSchema,
  statusReason: CapabilityStatusReasonSchema,
  requirements: v.array(EntityCapabilityRequirementSchema),
})

export type EntityCapability = v.InferOutput<typeof EntityCapabilitySchema>

export const EntityClientSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
    ),
    v.metadata({ examples: ['client'], readOnly: true }),
  ),
  id: v.pipe(
    OrganizationTokenSchema,
    v.description('The identifier uniquely referring to this client. Example: `org_12345678`.'),
    v.metadata({ readOnly: true }),
  ),
  commission: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The commission count.'),
              v.metadata({ examples: [10] }),
            ),
          }),
        ),
      ),
      v.description('The commission object.'),
    ),
  ),
  organizationCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2023-01-15T13:45:30+00:00'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      organization: v.optional(
        v.pipe(UrlSchema, v.description("The API resource URL of the client's organization.")),
      ),
      onboarding: v.optional(
        v.pipe(UrlSchema, v.description("The API resource URL of the client's onboarding status.")),
      ),
      documentation: v.optional(UrlSchema),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityClient = v.InferOutput<typeof EntityClientSchema>

export const EntityClientLinkSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      ),
      v.metadata({ examples: ['client-link'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      ),
      v.metadata({ examples: ['cl_vZCnNQsV2UtfXxYifWKWH'], readOnly: true }),
    ),
    owner: v.pipe(
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          ),
          v.metadata({ examples: ['john@example.org'] }),
        ),
        givenName: v.pipe(
          v.string(),
          v.description('The given name (first name) of your customer.'),
          v.metadata({ examples: ['John'] }),
        ),
        familyName: v.pipe(
          v.string(),
          v.description('The family name (surname) of your customer.'),
          v.metadata({ examples: ['Doe'] }),
        ),
        locale: v.optional(
          v.pipe(
            v.nullable(LocaleResponseSchema),
            v.description(
              'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
            ),
          ),
        ),
      }),
      v.description('Personal data of your customer.'),
      v.metadata({ writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the organization.'),
      v.metadata({ examples: ['Acme Corporation'], writeOnly: true }),
    ),
    address: v.pipe(
      v.object({
        streetAndNumber: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The street name and house number of the organization.'),
            v.metadata({ examples: ['Main Street 123'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
            ),
            v.metadata({ examples: ['1234AB'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The city of the organization. Required if a street address is provided.',
            ),
            v.metadata({ examples: ['Amsterdam'] }),
          ),
        ),
        country: v.pipe(
          v.string(),
          v.description(
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          ),
          v.metadata({ examples: ['NL'] }),
        ),
      }),
      v.description('Address of the organization.'),
      v.metadata({ writeOnly: true }),
    ),
    registrationNumber: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The registration number of the organization at their local chamber of commerce.',
      ),
      v.metadata({ examples: [12345678], writeOnly: true }),
    ),
    vatNumber: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      ),
      v.metadata({ examples: ['NL123456789B01'], writeOnly: true }),
    ),
    legalEntity: v.pipe(
      v.string(),
      v.description(
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      ),
      v.metadata({ examples: ['nl-bv'], writeOnly: true }),
    ),
    registrationOffice: v.pipe(
      v.string(),
      v.description(
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      ),
      v.metadata({ examples: ['aachen'], writeOnly: true }),
    ),
    incorporationDate: v.pipe(
      v.nullable(v.string()),
      v.description('The incorporation date of the organization (format `YYYY-MM-DD`)'),
      v.metadata({ examples: ['2024-12-24'], writeOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          clientLink: v.pipe(
            UrlSchema,
            v.description(
              'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
            ),
          ),
          documentation: UrlSchema,
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityClientLink = v.InferOutput<typeof EntityClientLinkSchema>

export const ClientLinkRequestSchema = v.intersect([
  EntityClientLinkSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['owner', 'name', 'address'].every((key) => key in input)),
  ),
])

export type ClientLinkRequest = v.InferOutput<typeof ClientLinkRequestSchema>

export const EntityClientLinkResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      ),
      v.metadata({ examples: ['client-link'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      ),
      v.metadata({ examples: ['cl_vZCnNQsV2UtfXxYifWKWH'], readOnly: true }),
    ),
    owner: v.pipe(
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
          ),
          v.metadata({ examples: ['john@example.org'] }),
        ),
        givenName: v.pipe(
          v.string(),
          v.description('The given name (first name) of your customer.'),
          v.metadata({ examples: ['John'] }),
        ),
        familyName: v.pipe(
          v.string(),
          v.description('The family name (surname) of your customer.'),
          v.metadata({ examples: ['Doe'] }),
        ),
        locale: v.optional(
          v.pipe(
            v.nullable(LocaleResponseSchema),
            v.description(
              'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
            ),
          ),
        ),
      }),
      v.description('Personal data of your customer.'),
      v.metadata({ writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the organization.'),
      v.metadata({ examples: ['Acme Corporation'], writeOnly: true }),
    ),
    address: v.pipe(
      v.object({
        streetAndNumber: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The street name and house number of the organization.'),
            v.metadata({ examples: ['Main Street 123'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
            ),
            v.metadata({ examples: ['1234AB'] }),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The city of the organization. Required if a street address is provided.',
            ),
            v.metadata({ examples: ['Amsterdam'] }),
          ),
        ),
        country: v.pipe(
          v.string(),
          v.description(
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
          ),
          v.metadata({ examples: ['NL'] }),
        ),
      }),
      v.description('Address of the organization.'),
      v.metadata({ writeOnly: true }),
    ),
    registrationNumber: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The registration number of the organization at their local chamber of commerce.',
      ),
      v.metadata({ examples: [12345678], writeOnly: true }),
    ),
    vatNumber: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
      ),
      v.metadata({ examples: ['NL123456789B01'], writeOnly: true }),
    ),
    legalEntity: v.pipe(
      v.string(),
      v.description(
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      ),
      v.metadata({ examples: ['nl-bv'], writeOnly: true }),
    ),
    registrationOffice: v.pipe(
      v.string(),
      v.description(
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      ),
      v.metadata({ examples: ['aachen'], writeOnly: true }),
    ),
    incorporationDate: v.pipe(
      v.nullable(v.string()),
      v.description('The incorporation date of the organization (format `YYYY-MM-DD`)'),
      v.metadata({ examples: ['2024-12-24'], writeOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          clientLink: v.pipe(
            UrlSchema,
            v.description(
              'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
            ),
          ),
          documentation: UrlSchema,
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityClientLinkResponse = v.InferOutput<typeof EntityClientLinkResponseSchema>

export const ClientLinkResponseSchema = v.intersect([
  EntityClientLinkResponseSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['resource', 'id', '_links'].every((key) => key in input)),
  ),
])

export type ClientLinkResponse = v.InferOutput<typeof ClientLinkResponseSchema>

export const WebhookEventTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  ),
  v.metadata({ examples: ['payment-link.paid'] }),
)

export type WebhookEventTypes = v.InferOutput<typeof WebhookEventTypesSchema>

export const WebhookStatusSchema = v.pipe(
  v.picklist(['enabled', 'blocked', 'disabled', 'deleted']),
  v.description("The subscription's current status."),
  v.metadata({ examples: ['enabled'] }),
)

export type WebhookStatus = v.InferOutput<typeof WebhookStatusSchema>

export const WebhookEventTypesResponseSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  ),
  v.metadata({ examples: ['payment-link.paid'] }),
)

export type WebhookEventTypesResponse = v.InferOutput<typeof WebhookEventTypesResponseSchema>

export const EntityWebhookSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
    ),
    v.metadata({ examples: ['webhook'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The identifier uniquely referring to this subscription.'),
    v.metadata({ examples: ['hook_tNP6fpF9fLJpFWziRcgiH'], readOnly: true }),
  ),
  url: v.pipe(
    v.string(),
    v.description("The subscription's events destination."),
    v.metadata({ examples: ['https://example.com/webhook-endpoint'] }),
  ),
  profileId: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The identifier uniquely referring to the profile that created the subscription.',
    ),
    v.metadata({ examples: ['pfl_YyoaNFjtHc'], readOnly: true }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description("The subscription's date time of creation."),
    v.metadata({ examples: ['2023-03-15T10:00:00+00:00'], readOnly: true }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The subscription's name."),
    v.metadata({ examples: ['Profile Updates Webhook'] }),
  ),
  eventTypes: v.pipe(
    v.array(WebhookEventTypesResponseSchema),
    v.description('The events types that are subscribed.'),
    v.metadata({ examples: [['profile.create', 'profile.blocked']] }),
  ),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityWebhook = v.InferOutput<typeof EntityWebhookSchema>

export const OauthTestmodeCreateSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
  ),
  v.metadata({ examples: [false], writeOnly: true }),
)

export type OauthTestmodeCreate = v.InferOutput<typeof OauthTestmodeCreateSchema>

export const CreateWebhookSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
    ),
    v.metadata({ examples: ['webhook'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The identifier uniquely referring to this subscription.'),
    v.metadata({ examples: ['hook_tNP6fpF9fLJpFWziRcgiH'], readOnly: true }),
  ),
  url: v.pipe(
    v.string(),
    v.description("The subscription's events destination."),
    v.metadata({ examples: ['https://example.com/webhook-endpoint'] }),
  ),
  profileId: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The identifier uniquely referring to the profile that created the subscription.',
    ),
    v.metadata({ examples: ['pfl_YyoaNFjtHc'], readOnly: true }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description("The subscription's date time of creation."),
    v.metadata({ examples: ['2023-01-01T12:00:00+00:00'], readOnly: true }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The subscription's name."),
    v.metadata({ examples: ['Profile Updates Webhook'] }),
  ),
  eventTypes: v.pipe(
    v.array(WebhookEventTypesResponseSchema),
    v.description('The events types that are subscribed.'),
    v.metadata({ examples: [['sales-invoice.paid, sales-invoice.canceled']] }),
  ),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  webhookSecret: v.pipe(
    v.string(),
    v.description("The subscription's secret."),
    v.metadata({ examples: ['secret'] }),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type CreateWebhook = v.InferOutput<typeof CreateWebhookSchema>

export const WebhookTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^hook_.+$/)),
  v.metadata({ examples: ['hook_1234567890'] }),
)

export type WebhookToken = v.InferOutput<typeof WebhookTokenSchema>

export const OauthTestmodeSchema = v.pipe(
  v.boolean(),
  v.description(
    'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  ),
  v.metadata({ examples: [false], writeOnly: true }),
)

export type OauthTestmode = v.InferOutput<typeof OauthTestmodeSchema>

export const TestmodePatchSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  ),
  v.metadata({ examples: [false], writeOnly: true }),
)

export type TestmodePatch = v.InferOutput<typeof TestmodePatchSchema>

export const WebhookEventTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^event_.+$/)),
  v.metadata({ examples: ['event_1234567890'] }),
)

export type WebhookEventToken = v.InferOutput<typeof WebhookEventTokenSchema>

export const PaymentLinkTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^pl_.+$/)),
  v.metadata({ examples: ['pl_d9fQur83kFdhH8hIhaZfq'] }),
)

export type PaymentLinkToken = v.InferOutput<typeof PaymentLinkTokenSchema>

export const PaymentLinkMethodSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['ideal'] }),
)

export type PaymentLinkMethod = v.InferOutput<typeof PaymentLinkMethodSchema>

export const PaymentLinkMethodsSchema = v.pipe(
  v.nullable(v.array(PaymentLinkMethodSchema)),
  v.description(
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  ),
)

export type PaymentLinkMethods = v.InferOutput<typeof PaymentLinkMethodsSchema>

export const PaymentLinkSequenceTypeSchema = v.pipe(
  v.picklist(['oneoff', 'first']),
  v.metadata({ examples: ['oneoff'] }),
)

export type PaymentLinkSequenceType = v.InferOutput<typeof PaymentLinkSequenceTypeSchema>

export const PaymentLinkMethodResponseSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['ideal'] }),
)

export type PaymentLinkMethodResponse = v.InferOutput<typeof PaymentLinkMethodResponseSchema>

export const PaymentLinkMethodsResponseSchema = v.pipe(
  v.nullable(v.array(PaymentLinkMethodResponseSchema)),
  v.description(
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  ),
)

export type PaymentLinkMethodsResponse = v.InferOutput<typeof PaymentLinkMethodsResponseSchema>

export const PaymentLinkSequenceTypeResponseSchema = v.pipe(
  v.picklist(['oneoff', 'first']),
  v.metadata({ examples: ['oneoff'] }),
)

export type PaymentLinkSequenceTypeResponse = v.InferOutput<
  typeof PaymentLinkSequenceTypeResponseSchema
>

export const EntityPaymentLinkSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
      ),
      v.metadata({ examples: ['payment-link'], readOnly: true }),
    ),
    id: v.pipe(
      PaymentLinkTokenSchema,
      v.description(
        'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
      ),
      v.metadata({ examples: ['Chess Board'] }),
    ),
    amount: v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
      ),
    ),
    minimumAmount: v.pipe(
      AmountNullableSchema,
      v.description(
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
      ),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description(
        'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
      ),
      v.metadata({ examples: [false], readOnly: true }),
    ),
    redirectUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
      ),
      v.metadata({ examples: ['https://webshop.example.org/payment-links/redirect/'] }),
    ),
    webhookUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      ),
      v.metadata({ examples: ['https://webshop.example.org/payment-links/webhook/'] }),
    ),
    lines: v.pipe(
      v.nullable(v.array(PaymentLineItemResponseSchema)),
      v.description(
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
      ),
    ),
    billingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
    ),
    profileId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
    ),
    reusable: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
      ),
      v.metadata({ examples: [false] }),
    ),
    createdAt: CreatedAtSchema,
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description('The date and time the payment link became paid, in ISO 8601 format.'),
      v.metadata({ examples: ['2025-12-24T11:00:16+00:00'], readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
      ),
      v.metadata({ examples: ['2025-12-24T11:00:16+00:00'] }),
    ),
    allowedMethods: PaymentLinkMethodsResponseSchema,
    applicationFee: v.pipe(
      v.object({
        amount: v.pipe(
          AmountSchema,
          v.description(
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          ),
          v.metadata({ examples: ['Platform fee'] }),
        ),
      }),
      v.description(
        "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
      ),
    ),
    sequenceType: v.pipe(
      PaymentLinkSequenceTypeResponseSchema,
      v.description(
        'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
      ),
    ),
    customerId: v.pipe(
      v.nullable(v.string()),
      v.description(
        '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
      ),
      v.metadata({ examples: ['cst_XimFHuaEzd'] }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        paymentLink: v.pipe(
          UrlSchema,
          v.description(
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityPaymentLink = v.InferOutput<typeof EntityPaymentLinkSchema>

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export type PaymentLinkResponse = v.InferOutput<typeof PaymentLinkResponseSchema>

export const PayoutStatusSchema = v.pipe(
  v.picklist(['requested', 'initiated', 'processing-at-bank', 'completed', 'failed', 'canceled']),
  v.description('The status of the payout.'),
  v.metadata({ examples: ['requested'], readOnly: true }),
)

export type PayoutStatus = v.InferOutput<typeof PayoutStatusSchema>

export const PayoutStatusReasonCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description("A machine-readable code describing the reason for the payout's current status."),
  v.metadata({ examples: ['requested'], readOnly: true }),
)

export type PayoutStatusReasonCode = v.InferOutput<typeof PayoutStatusReasonCodeSchema>

export const PayoutStatusReasonSchema = v.pipe(
  v.object({
    code: PayoutStatusReasonCodeSchema,
    message: v.pipe(
      v.string(),
      v.description('A human-readable description of the status reason.'),
      v.metadata({ examples: ['The payout has been requested.'] }),
    ),
  }),
  v.description("The reason for the payout's current status."),
  v.metadata({ readOnly: true }),
)

export type PayoutStatusReason = v.InferOutput<typeof PayoutStatusReasonSchema>

export const EntityPayoutSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    ),
    v.metadata({ examples: ['payout'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    ),
    v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'], readOnly: true }),
  ),
  balanceId: v.pipe(
    v.string(),
    v.description(
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    ),
    v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
  ),
  amount: v.optional(
    v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('The description that will appear on the bank statement for this payout.'),
      v.metadata({ examples: ['My payout description'] }),
    ),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      ),
      v.metadata({ examples: ['2024-03-20T09:13:40+00:00'], readOnly: true }),
    ),
  ),
  completedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      ),
      v.metadata({ examples: ['2024-03-20T14:00:00+00:00'], readOnly: true }),
    ),
  ),
  canceledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      ),
      v.metadata({ examples: [null], readOnly: true }),
    ),
  ),
  mode: ModeSchema,
  testmode: v.optional(TestmodeCreateSchema),
  _links: v.optional(
    v.pipe(
      v.object({
        self: v.pipe(UrlSchema, v.description('The URL to the current resource.')),
        documentation: v.pipe(
          UrlSchema,
          v.description('The URL to the documentation of the current resource.'),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type EntityPayout = v.InferOutput<typeof EntityPayoutSchema>

export const SalesInvoiceTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^invoice_.+$/)),
  v.metadata({ examples: ['invoice_4Y0eZitmBnQ6IDoMqZQKh'] }),
)

export type SalesInvoiceToken = v.InferOutput<typeof SalesInvoiceTokenSchema>

export const SalesInvoiceEInvoiceStatusSchema = v.pipe(
  v.picklist(['issuing', 'issued', 'failed']),
  v.description(
    'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
  ),
  v.metadata({ examples: ['issuing'], readOnly: true }),
)

export type SalesInvoiceEInvoiceStatus = v.InferOutput<typeof SalesInvoiceEInvoiceStatusSchema>

export const SalesInvoiceVatSchemeSchema = v.pipe(
  v.picklist(['standard', 'one-stop-shop']),
  v.description(
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  ),
  v.metadata({ examples: ['standard'] }),
)

export type SalesInvoiceVatScheme = v.InferOutput<typeof SalesInvoiceVatSchemeSchema>

export const SalesInvoiceVatModeSchema = v.pipe(
  v.picklist(['exclusive', 'inclusive']),
  v.description(
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  ),
  v.metadata({ examples: ['exclusive'] }),
)

export type SalesInvoiceVatMode = v.InferOutput<typeof SalesInvoiceVatModeSchema>

export const SalesInvoicePaymentTermSchema = v.pipe(
  v.nullable(
    v.picklist(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days']),
  ),
  v.description('The payment term to be set on the invoice.'),
  v.metadata({ examples: ['30 days'] }),
)

export type SalesInvoicePaymentTerm = v.InferOutput<typeof SalesInvoicePaymentTermSchema>

export const SalesInvoiceEmailDetailsSchema = v.nullable(
  v.object({
    subject: v.pipe(
      v.string(),
      v.description('The subject of the email to be sent.'),
      v.metadata({ examples: ['Your invoice is available'] }),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'The body of the email to be sent. To add newline characters, you can use `\\n`.',
      ),
      v.metadata({ examples: ['Please find your invoice enclosed.'] }),
    ),
  }),
)

export type SalesInvoiceEmailDetails = v.InferOutput<typeof SalesInvoiceEmailDetailsSchema>

export const SalesInvoiceRecipientTypeSchema = v.pipe(
  v.picklist(['consumer', 'business']),
  v.description(
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  ),
  v.metadata({ examples: ['consumer'] }),
)

export type SalesInvoiceRecipientType = v.InferOutput<typeof SalesInvoiceRecipientTypeSchema>

export const SalesInvoiceRecipientLocaleSchema = v.pipe(
  v.picklist(['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE']),
  v.description(
    'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
  ),
  v.metadata({ examples: ['nl_NL'] }),
)

export type SalesInvoiceRecipientLocale = v.InferOutput<typeof SalesInvoiceRecipientLocaleSchema>

export const SalesInvoiceRecipientSchema = v.nullable(
  v.object({
    type: SalesInvoiceRecipientTypeSchema,
    title: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The title of the `consumer` type recipient, for example Mr. or Mrs..'),
        v.metadata({ examples: ['Mrs.'] }),
      ),
    ),
    givenName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        ),
        v.metadata({ examples: ['Jane'] }),
      ),
    ),
    familyName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        ),
        v.metadata({ examples: ['Doe'] }),
      ),
    ),
    organizationName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The trading name of the `business` type recipient.'),
        v.metadata({ examples: ['Organization Corp.'] }),
      ),
    ),
    organizationNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        ),
        v.metadata({ examples: ['12345678'] }),
      ),
    ),
    vatNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        ),
        v.metadata({ examples: ['NL123456789B01'] }),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['example@email.com'] }),
    ),
    phone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The phone number of the recipient.'),
        v.metadata({ examples: ['+0123456789'] }),
      ),
    ),
    streetAndNumber: v.pipe(
      v.string(),
      v.description('A street and street number.'),
      v.metadata({ examples: ['Keizersgracht 126'] }),
    ),
    streetAdditional: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Any additional addressing details, for example an apartment number.'),
        v.metadata({ examples: ['4th floor'] }),
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('A postal code.'),
      v.metadata({ examples: ['5678AB'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description("The recipient's city."),
      v.metadata({ examples: ['Amsterdam'] }),
    ),
    region: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The recipient's region."),
        v.metadata({ examples: ['Noord-Holland'] }),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
      v.metadata({ examples: ['NL'] }),
    ),
    locale: v.pipe(SalesInvoiceRecipientLocaleSchema, v.metadata({ writeOnly: true })),
  }),
)

export type SalesInvoiceRecipient = v.InferOutput<typeof SalesInvoiceRecipientSchema>

export const SalesInvoiceDiscountTypeSchema = v.pipe(
  v.picklist(['amount', 'percentage']),
  v.description('The type of discount.'),
  v.metadata({ examples: ['amount'] }),
)

export type SalesInvoiceDiscountType = v.InferOutput<typeof SalesInvoiceDiscountTypeSchema>

export const SalesInvoiceDiscountSchema = v.nullable(
  v.object({
    type: SalesInvoiceDiscountTypeSchema,
    value: v.pipe(
      v.string(),
      v.description(
        'A string containing an exact monetary amount in the given currency, or the percentage.',
      ),
      v.metadata({ examples: ['10.00'] }),
    ),
  }),
)

export type SalesInvoiceDiscount = v.InferOutput<typeof SalesInvoiceDiscountSchema>

export const SalesInvoiceLineItemSchema = v.object({
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  vatRate: v.pipe(
    v.string(),
    v.description('The vat rate to be applied to this line item.'),
    v.metadata({ examples: ['21.00'] }),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discount: v.optional(
    v.pipe(
      SalesInvoiceDiscountSchema,
      v.description('The discount to be applied to the line item.'),
    ),
  ),
})

export type SalesInvoiceLineItem = v.InferOutput<typeof SalesInvoiceLineItemSchema>

export const EntitySalesInvoiceSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      ),
      v.metadata({ examples: ['sales-invoice'], readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      SalesInvoiceTokenSchema,
      v.description(
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    testmode: TestmodeCreateSchema,
    invoiceNumber: v.pipe(
      v.nullable(v.string()),
      v.description('When issued, an invoice number will be set for the sales invoice.'),
      v.metadata({ examples: ['INV-0000001'], readOnly: true }),
    ),
    profileId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['draft'] })),
    eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema,
    vatScheme: SalesInvoiceVatSchemeSchema,
    vatMode: SalesInvoiceVatModeSchema,
    memo: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      ),
      v.metadata({ examples: ['This is a memo!'] }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description(
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
      ),
    ),
    paymentTerm: SalesInvoicePaymentTermSchema,
    paymentDetails: v.pipe(
      v.any(),
      v.description(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
    ),
    emailDetails: v.pipe(
      SalesInvoiceEmailDetailsSchema,
      v.description(
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
      ),
    ),
    customerId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['cst_8wmqcHMN4U'] }),
    ),
    mandateId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['mdt_pWUnw6pkBN'] }),
    ),
    recipientIdentifier: v.pipe(
      v.string(),
      v.description(
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      ),
      v.metadata({ examples: ['customer-xyz-0123'] }),
    ),
    recipient: SalesInvoiceRecipientSchema,
    lines: v.pipe(
      v.nullable(v.array(SalesInvoiceLineItemSchema)),
      v.description(
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      ),
    ),
    discount: v.pipe(
      SalesInvoiceDiscountSchema,
      v.description(
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
      ),
    ),
    isEInvoice: v.pipe(
      v.boolean(),
      v.description(
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      ),
      v.metadata({ examples: [false] }),
    ),
    amountDue: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The amount that is left to be paid.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    subtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT before discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    totalAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total amount with VAT.'))]),
      v.metadata({ readOnly: true }),
    ),
    totalVatAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total VAT amount.'))]),
      v.metadata({ readOnly: true }),
    ),
    discountedSubtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT after discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    issuedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-03T10:47:38+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-04T10:47:38+00:00'], readOnly: true }),
    ),
    dueAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-11-01T10:47:38+00:00'], readOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          invoicePayment: v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
            ),
          ),
          pdfLink: v.pipe(
            v.nullable(UrlSchema),
            v.description('The URL the invoice is available at, if generated.'),
          ),
          documentation: UrlSchema,
          next: v.nullable(UrlSchema),
          previous: v.nullable(UrlSchema),
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EntitySalesInvoice = v.InferOutput<typeof EntitySalesInvoiceSchema>

export const SalesInvoiceStatusResponseSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The current status of the invoice.'),
  v.metadata({ examples: ['draft'] }),
)

export type SalesInvoiceStatusResponse = v.InferOutput<typeof SalesInvoiceStatusResponseSchema>

export const SalesInvoicePaymentDetailsSourceSchema = v.pipe(
  v.picklist(['manual', 'payment-link', 'payment']),
  v.description('The way through which the invoice is to be set to paid.'),
  v.metadata({ examples: ['payment-link'] }),
)

export type SalesInvoicePaymentDetailsSource = v.InferOutput<
  typeof SalesInvoicePaymentDetailsSourceSchema
>

export const SalesInvoicePaymentDetailsSchema = v.object({
  source: SalesInvoicePaymentDetailsSourceSchema,
  sourceReference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      ),
      v.metadata({ examples: ['pl_d9fQur83kFdhH8hIhaZfq'] }),
    ),
  ),
})

export type SalesInvoicePaymentDetails = v.InferOutput<typeof SalesInvoicePaymentDetailsSchema>

export const SalesInvoiceVatSchemeResponseSchema = v.pipe(
  v.picklist(['standard', 'one-stop-shop']),
  v.description(
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  ),
  v.metadata({ examples: ['standard'] }),
)

export type SalesInvoiceVatSchemeResponse = v.InferOutput<
  typeof SalesInvoiceVatSchemeResponseSchema
>

export const SalesInvoiceVatModeResponseSchema = v.pipe(
  v.picklist(['exclusive', 'inclusive']),
  v.description(
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  ),
  v.metadata({ examples: ['exclusive'] }),
)

export type SalesInvoiceVatModeResponse = v.InferOutput<typeof SalesInvoiceVatModeResponseSchema>

export const SalesInvoicePaymentTermResponseSchema = v.pipe(
  v.nullable(
    v.picklist(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days']),
  ),
  v.description('The payment term to be set on the invoice.'),
  v.metadata({ examples: ['30 days'] }),
)

export type SalesInvoicePaymentTermResponse = v.InferOutput<
  typeof SalesInvoicePaymentTermResponseSchema
>

export const SalesInvoiceRecipientTypeResponseSchema = v.pipe(
  v.picklist(['consumer', 'business']),
  v.description(
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  ),
  v.metadata({ examples: ['consumer'] }),
)

export type SalesInvoiceRecipientTypeResponse = v.InferOutput<
  typeof SalesInvoiceRecipientTypeResponseSchema
>

export const SalesInvoiceRecipientLocaleResponseSchema = v.pipe(
  v.picklist(['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE']),
  v.description(
    'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
  ),
  v.metadata({ examples: ['nl_NL'] }),
)

export type SalesInvoiceRecipientLocaleResponse = v.InferOutput<
  typeof SalesInvoiceRecipientLocaleResponseSchema
>

export const SalesInvoiceRecipientResponseSchema = v.nullable(
  v.object({
    type: SalesInvoiceRecipientTypeResponseSchema,
    title: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The title of the `consumer` type recipient, for example Mr. or Mrs..'),
        v.metadata({ examples: ['Mrs.'] }),
      ),
    ),
    givenName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        ),
        v.metadata({ examples: ['Jane'] }),
      ),
    ),
    familyName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        ),
        v.metadata({ examples: ['Doe'] }),
      ),
    ),
    organizationName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The trading name of the `business` type recipient.'),
        v.metadata({ examples: ['Organization Corp.'] }),
      ),
    ),
    organizationNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        ),
        v.metadata({ examples: ['12345678'] }),
      ),
    ),
    vatNumber: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        ),
        v.metadata({ examples: ['NL123456789B01'] }),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['example@email.com'] }),
    ),
    phone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The phone number of the recipient.'),
        v.metadata({ examples: ['+0123456789'] }),
      ),
    ),
    streetAndNumber: v.pipe(
      v.string(),
      v.description('A street and street number.'),
      v.metadata({ examples: ['Keizersgracht 126'] }),
    ),
    streetAdditional: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Any additional addressing details, for example an apartment number.'),
        v.metadata({ examples: ['4th floor'] }),
      ),
    ),
    postalCode: v.pipe(
      v.string(),
      v.description('A postal code.'),
      v.metadata({ examples: ['5678AB'] }),
    ),
    city: v.pipe(
      v.string(),
      v.description("The recipient's city."),
      v.metadata({ examples: ['Amsterdam'] }),
    ),
    region: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The recipient's region."),
        v.metadata({ examples: ['Noord-Holland'] }),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
      ),
      v.metadata({ examples: ['NL'] }),
    ),
    locale: v.pipe(SalesInvoiceRecipientLocaleResponseSchema, v.metadata({ writeOnly: true })),
  }),
)

export type SalesInvoiceRecipientResponse = v.InferOutput<
  typeof SalesInvoiceRecipientResponseSchema
>

export const SalesInvoiceDiscountTypeResponseSchema = v.pipe(
  v.picklist(['amount', 'percentage']),
  v.description('The type of discount.'),
  v.metadata({ examples: ['amount'] }),
)

export type SalesInvoiceDiscountTypeResponse = v.InferOutput<
  typeof SalesInvoiceDiscountTypeResponseSchema
>

export const SalesInvoiceDiscountResponseSchema = v.nullable(
  v.object({
    type: SalesInvoiceDiscountTypeResponseSchema,
    value: v.pipe(
      v.string(),
      v.description(
        'A string containing an exact monetary amount in the given currency, or the percentage.',
      ),
      v.metadata({ examples: ['10.00'] }),
    ),
  }),
)

export type SalesInvoiceDiscountResponse = v.InferOutput<typeof SalesInvoiceDiscountResponseSchema>

export const SalesInvoiceLineItemResponseSchema = v.object({
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(100)),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  vatRate: v.pipe(
    v.string(),
    v.description('The vat rate to be applied to this line item.'),
    v.metadata({ examples: ['21.00'] }),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discount: v.optional(
    v.pipe(
      SalesInvoiceDiscountResponseSchema,
      v.description('The discount to be applied to the line item.'),
    ),
  ),
})

export type SalesInvoiceLineItemResponse = v.InferOutput<typeof SalesInvoiceLineItemResponseSchema>

export const EntitySalesInvoiceResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      ),
      v.metadata({ examples: ['sales-invoice'], readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      SalesInvoiceTokenSchema,
      v.description(
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    testmode: TestmodeCreateSchema,
    invoiceNumber: v.pipe(
      v.nullable(v.string()),
      v.description('When issued, an invoice number will be set for the sales invoice.'),
      v.metadata({ examples: ['INV-0000001'], readOnly: true }),
    ),
    profileId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['draft'] })),
    eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema,
    vatScheme: SalesInvoiceVatSchemeResponseSchema,
    vatMode: SalesInvoiceVatModeResponseSchema,
    memo: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      ),
      v.metadata({ examples: ['This is a memo!'] }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description(
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
      ),
    ),
    paymentTerm: SalesInvoicePaymentTermResponseSchema,
    paymentDetails: v.pipe(
      v.any(),
      v.description(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
    ),
    emailDetails: v.pipe(
      SalesInvoiceEmailDetailsSchema,
      v.description(
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
      ),
    ),
    customerId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['cst_8wmqcHMN4U'] }),
    ),
    mandateId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['mdt_pWUnw6pkBN'] }),
    ),
    recipientIdentifier: v.pipe(
      v.string(),
      v.description(
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      ),
      v.metadata({ examples: ['customer-xyz-0123'] }),
    ),
    recipient: SalesInvoiceRecipientResponseSchema,
    lines: v.pipe(
      v.nullable(v.array(SalesInvoiceLineItemResponseSchema)),
      v.description(
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      ),
    ),
    discount: v.pipe(
      SalesInvoiceDiscountResponseSchema,
      v.description(
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
      ),
    ),
    isEInvoice: v.pipe(
      v.boolean(),
      v.description(
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      ),
      v.metadata({ examples: [false] }),
    ),
    amountDue: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The amount that is left to be paid.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    subtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT before discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    totalAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total amount with VAT.'))]),
      v.metadata({ readOnly: true }),
    ),
    totalVatAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total VAT amount.'))]),
      v.metadata({ readOnly: true }),
    ),
    discountedSubtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT after discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    issuedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-03T10:47:38+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-04T10:47:38+00:00'], readOnly: true }),
    ),
    dueAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-11-01T10:47:38+00:00'], readOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          invoicePayment: v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
            ),
          ),
          pdfLink: v.pipe(
            v.nullable(UrlSchema),
            v.description('The URL the invoice is available at, if generated.'),
          ),
          documentation: UrlSchema,
          next: v.nullable(UrlSchema),
          previous: v.nullable(UrlSchema),
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EntitySalesInvoiceResponse = v.InferOutput<typeof EntitySalesInvoiceResponseSchema>

export const SalesInvoicePaymentDetailsSourceResponseSchema = v.pipe(
  v.picklist(['manual', 'payment-link', 'payment']),
  v.description('The way through which the invoice is to be set to paid.'),
  v.metadata({ examples: ['payment-link'] }),
)

export type SalesInvoicePaymentDetailsSourceResponse = v.InferOutput<
  typeof SalesInvoicePaymentDetailsSourceResponseSchema
>

export const SalesInvoicePaymentDetailsResponseSchema = v.object({
  source: SalesInvoicePaymentDetailsSourceResponseSchema,
  sourceReference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      ),
      v.metadata({ examples: ['pl_d9fQur83kFdhH8hIhaZfq'] }),
    ),
  ),
})

export type SalesInvoicePaymentDetailsResponse = v.InferOutput<
  typeof SalesInvoicePaymentDetailsResponseSchema
>

export const SalesInvoiceResponseSchema = v.intersect([
  EntitySalesInvoiceResponseSchema,
  v.partial(
    v.object({
      status: SalesInvoiceStatusResponseSchema,
      paymentDetails: v.pipe(
        v.array(SalesInvoicePaymentDetailsResponseSchema),
        v.description(
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
        ),
      ),
    }),
  ),
])

export type SalesInvoiceResponse = v.InferOutput<typeof SalesInvoiceResponseSchema>

export const BusinessAccountTransferTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^batrf_.+$/)),
  v.metadata({ examples: ['batrf_87GByBuj4UCcUTEbs6aGJ'] }),
)

export type BusinessAccountTransferToken = v.InferOutput<typeof BusinessAccountTransferTokenSchema>

export const TransferPartySchema = v.pipe(
  v.object({
    fullName: v.pipe(
      v.string(),
      v.description('The full name of the account holder.'),
      v.metadata({ examples: ['Jan Jansen'] }),
    ),
    account: v.pipe(
      v.object({
        iban: v.pipe(
          v.string(),
          v.description('The IBAN (International Bank Account Number) of the account holder.'),
          v.metadata({ examples: ['NL02ABNA0123456789'] }),
        ),
      }),
      v.description('The bank account details of the party.'),
    ),
  }),
  v.description(
    "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
  ),
)

export type TransferParty = v.InferOutput<typeof TransferPartySchema>

export const BusinessAccountTransactionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^batr_.+$/)),
  v.metadata({ examples: ['batr_87GByBuj4UCcUTEbs6aGJ'] }),
)

export type BusinessAccountTransactionToken = v.InferOutput<
  typeof BusinessAccountTransactionTokenSchema
>

export const TransferSchemeTypeSchema = v.pipe(
  v.picklist(['sepa-credit-inst', 'sepa-credit']),
  v.description(
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  ),
  v.metadata({ examples: ['sepa-credit-inst'] }),
)

export type TransferSchemeType = v.InferOutput<typeof TransferSchemeTypeSchema>

export const TransferSchemeSchema = v.pipe(
  v.object({ type: TransferSchemeTypeSchema }),
  v.description('The scheme, as requested by the client.'),
)

export type TransferScheme = v.InferOutput<typeof TransferSchemeSchema>

export const CreditDebitIndicatorSchema = v.pipe(
  v.picklist(['credit', 'debit']),
  v.description(
    'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
  ),
  v.metadata({ examples: ['debit'], readOnly: true }),
)

export type CreditDebitIndicator = v.InferOutput<typeof CreditDebitIndicatorSchema>

export const TransferStatusSchema = v.pipe(
  v.picklist([
    'requested',
    'initiated',
    'pending-review',
    'processed',
    'failed',
    'blocked',
    'returned',
  ]),
  v.description('The status of the transfer.'),
  v.metadata({ examples: ['initiated'], readOnly: true }),
)

export type TransferStatus = v.InferOutput<typeof TransferStatusSchema>

export const StatusReasonCodeSchema = v.pipe(
  v.picklist(['insufficient-funds', 'rejected', 'error']),
  v.description(
    "A machine-readable code indicating the reason for the transfer's terminal status.",
  ),
  v.metadata({ examples: ['insufficient-funds'] }),
)

export type StatusReasonCode = v.InferOutput<typeof StatusReasonCodeSchema>

export const StatusReasonCodeResponseSchema = v.pipe(
  v.picklist(['insufficient-funds', 'rejected', 'error']),
  v.description(
    "A machine-readable code indicating the reason for the transfer's terminal status.",
  ),
  v.metadata({ examples: ['insufficient-funds'] }),
)

export type StatusReasonCodeResponse = v.InferOutput<typeof StatusReasonCodeResponseSchema>

export const StatusReason2Schema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        code: StatusReasonCodeResponseSchema,
        message: v.pipe(
          v.string(),
          v.description(
            'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
          ),
          v.metadata({ examples: ['The creditor account does not exist.'] }),
        ),
      }),
    ),
  ),
  v.description(
    'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
  ),
  v.metadata({ readOnly: true }),
)

export type StatusReason2 = v.InferOutput<typeof StatusReason2Schema>

export const StatusHistoryEntrySchema = v.pipe(
  v.object({
    status: v.pipe(
      TransferStatusSchema,
      v.description('The status that the transfer transitioned to.'),
    ),
    createdAt: CreatedAtSchema,
    statusReason: v.optional(StatusReason2Schema),
  }),
  v.description(
    "Represents an entry in the transfer's status history, recording a past status transition.",
  ),
)

export type StatusHistoryEntry = v.InferOutput<typeof StatusHistoryEntrySchema>

export const EntityTransferSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      ),
      v.metadata({ examples: ['business-account-transfer'], readOnly: true }),
    ),
    id: v.pipe(
      BusinessAccountTransferTokenSchema,
      v.description(
        'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    debtorIban: v.pipe(
      v.string(),
      v.description(
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      ),
      v.metadata({ examples: ['NL55MLLE0123456789'], writeOnly: true }),
    ),
    debtor: v.pipe(
      TransferPartySchema,
      v.description(
        'The debtor (sender) of the transfer, including their name and account details.',
      ),
      v.metadata({ readOnly: true }),
    ),
    creditor: v.pipe(
      TransferPartySchema,
      v.description(
        'The creditor (recipient) of the transfer, including their name and account details.',
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
      ),
    ),
    description: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/),
          v.maxCodePoints(140),
        ),
      ),
      v.description(
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      ),
      v.metadata({ examples: ['Invoice 12345'] }),
    ),
    businessAccountTransactionId: v.pipe(
      BusinessAccountTransactionTokenSchema,
      v.description(
        'The identifier of the corresponding transaction in the business accounts transaction resource.',
      ),
      v.metadata({ readOnly: true }),
    ),
    transferScheme: TransferSchemeSchema,
    creditDebitIndicator: CreditDebitIndicatorSchema,
    status: TransferStatusSchema,
    statusHistory: v.pipe(
      v.array(StatusHistoryEntrySchema),
      v.description('A chronological list of status transitions the transfer has gone through.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    statusReason: StatusReason2Schema,
    metadata: MetadataSchema,
    testmode: TestmodeCreateSchema,
  }),
)

export type EntityTransfer = v.InferOutput<typeof EntityTransferSchema>

export const TransferSchemeTypeResponseSchema = v.pipe(
  v.picklist(['sepa-credit-inst', 'sepa-credit']),
  v.description(
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  ),
  v.metadata({ examples: ['sepa-credit-inst'] }),
)

export type TransferSchemeTypeResponse = v.InferOutput<typeof TransferSchemeTypeResponseSchema>

export const TransferSchemeResponseSchema = v.pipe(
  v.object({ type: TransferSchemeTypeResponseSchema }),
  v.description('The scheme, as requested by the client.'),
)

export type TransferSchemeResponse = v.InferOutput<typeof TransferSchemeResponseSchema>

export const StatusHistoryEntryResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      TransferStatusSchema,
      v.description('The status that the transfer transitioned to.'),
    ),
    createdAt: CreatedAtSchema,
    statusReason: v.optional(StatusReason2Schema),
  }),
  v.description(
    "Represents an entry in the transfer's status history, recording a past status transition.",
  ),
)

export type StatusHistoryEntryResponse = v.InferOutput<typeof StatusHistoryEntryResponseSchema>

export const EntityTransferResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      ),
      v.metadata({ examples: ['business-account-transfer'], readOnly: true }),
    ),
    id: v.pipe(
      BusinessAccountTransferTokenSchema,
      v.description(
        'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    debtorIban: v.pipe(
      v.string(),
      v.description(
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      ),
      v.metadata({ examples: ['NL55MLLE0123456789'], writeOnly: true }),
    ),
    debtor: v.pipe(
      TransferPartySchema,
      v.description(
        'The debtor (sender) of the transfer, including their name and account details.',
      ),
      v.metadata({ readOnly: true }),
    ),
    creditor: v.pipe(
      TransferPartySchema,
      v.description(
        'The creditor (recipient) of the transfer, including their name and account details.',
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
      ),
    ),
    description: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/),
          v.maxCodePoints(140),
        ),
      ),
      v.description(
        "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      ),
      v.metadata({ examples: ['Invoice 12345'] }),
    ),
    businessAccountTransactionId: v.pipe(
      BusinessAccountTransactionTokenSchema,
      v.description(
        'The identifier of the corresponding transaction in the business accounts transaction resource.',
      ),
      v.metadata({ readOnly: true }),
    ),
    transferScheme: TransferSchemeResponseSchema,
    creditDebitIndicator: CreditDebitIndicatorSchema,
    status: TransferStatusSchema,
    statusHistory: v.pipe(
      v.array(StatusHistoryEntryResponseSchema),
      v.description('A chronological list of status transitions the transfer has gone through.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    statusReason: StatusReason2Schema,
    metadata: MetadataSchema,
    testmode: TestmodeCreateSchema,
  }),
)

export type EntityTransferResponse = v.InferOutput<typeof EntityTransferResponseSchema>

export const TransferResponseSchema = EntityTransferResponseSchema

export type TransferResponse = v.InferOutput<typeof TransferResponseSchema>

export const DraftTransferTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^badrt_.+$/)),
  v.metadata({ examples: ['badrt_87GByBuj4UCcUTEbs6aGJ'] }),
)

export type DraftTransferToken = v.InferOutput<typeof DraftTransferTokenSchema>

export const DraftTransferPartySchema = v.pipe(
  v.object({
    fullName: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(70)),
      v.description('The full name of the account holder.'),
      v.metadata({ examples: ['Jan Jansen'] }),
    ),
    account: v.pipe(
      v.object({
        iban: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/)),
          v.description('The IBAN (International Bank Account Number) of the account holder.'),
          v.metadata({ examples: ['NL02ABNA0123456789'] }),
        ),
      }),
      v.description('The bank account details of the party.'),
    ),
  }),
  v.description(
    "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
  ),
)

export type DraftTransferParty = v.InferOutput<typeof DraftTransferPartySchema>

export const DraftTransferStatusSchema = v.pipe(
  v.picklist(['pending-review', 'approved', 'declined']),
  v.description('The status of the draft transfer.'),
  v.metadata({ examples: ['pending-review'] }),
)

export type DraftTransferStatus = v.InferOutput<typeof DraftTransferStatusSchema>

export const DraftTransferStatusReasonCodeSchema = v.pipe(
  v.picklist(['deleted-by-creator', 'declined-by-initiator', 'account-closed']),
  v.description(
    "A machine-readable code that indicates the reason for the draft transfer's current status.",
  ),
  v.metadata({ examples: ['deleted-by-creator'] }),
)

export type DraftTransferStatusReasonCode = v.InferOutput<
  typeof DraftTransferStatusReasonCodeSchema
>

export const DraftTransferStatusReasonCodeResponseSchema = v.pipe(
  v.picklist(['deleted-by-creator', 'declined-by-initiator', 'account-closed']),
  v.description(
    "A machine-readable code that indicates the reason for the draft transfer's current status.",
  ),
  v.metadata({ examples: ['deleted-by-creator'] }),
)

export type DraftTransferStatusReasonCodeResponse = v.InferOutput<
  typeof DraftTransferStatusReasonCodeResponseSchema
>

export const DraftTransferStatusReasonSchema = v.pipe(
  v.nullable(
    v.object({
      code: DraftTransferStatusReasonCodeResponseSchema,
      message: v.pipe(
        v.string(),
        v.description(
          "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
        ),
        v.metadata({
          examples: ['The draft transfer has been deleted by the user who created it'],
        }),
      ),
    }),
  ),
  v.description(
    "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
  ),
  v.metadata({ readOnly: true }),
)

export type DraftTransferStatusReason = v.InferOutput<typeof DraftTransferStatusReasonSchema>

export const EntityDraftTransferSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      ),
      v.metadata({ examples: ['business-account-draft-transfer'], readOnly: true }),
    ),
    id: v.pipe(
      DraftTransferTokenSchema,
      v.description(
        'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    debtorIban: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)),
      v.description("The IBAN of the debtor's (sender) Mollie Business Account."),
      v.metadata({ examples: ['NL55MLLE0123456789'], writeOnly: true }),
    ),
    debtor: v.pipe(
      DraftTransferPartySchema,
      v.description(
        'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    creditor: v.pipe(
      DraftTransferPartySchema,
      v.description(
        'The creditor (recipient) of the draft transfer, including their name and account details.',
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(140))),
      v.description(
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      ),
      v.metadata({ examples: ['Invoice 12345'] }),
    ),
    scheduledExecutionDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      ),
      v.metadata({ examples: ['2025-03-01'] }),
    ),
    status: v.pipe(DraftTransferStatusSchema, v.metadata({ readOnly: true })),
    statusReason: DraftTransferStatusReasonSchema,
    createdAt: CreatedAtSchema,
    approvedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    declinedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    deletedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: v.pipe(
          v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
                  ],
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['application/hal+json'] })),
            }),
          ),
          v.description('The URL to this draft transfer.'),
        ),
      }),
      v.description('Links to related resources.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityDraftTransfer = v.InferOutput<typeof EntityDraftTransferSchema>

export const DraftTransferStatusResponseSchema = v.pipe(
  v.picklist(['pending-review', 'approved', 'declined']),
  v.description('The status of the draft transfer.'),
  v.metadata({ examples: ['pending-review'] }),
)

export type DraftTransferStatusResponse = v.InferOutput<typeof DraftTransferStatusResponseSchema>

export const EntityDraftTransferResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      ),
      v.metadata({ examples: ['business-account-draft-transfer'], readOnly: true }),
    ),
    id: v.pipe(
      DraftTransferTokenSchema,
      v.description(
        'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    debtorIban: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)),
      v.description("The IBAN of the debtor's (sender) Mollie Business Account."),
      v.metadata({ examples: ['NL55MLLE0123456789'], writeOnly: true }),
    ),
    debtor: v.pipe(
      DraftTransferPartySchema,
      v.description(
        'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
      ),
      v.metadata({ readOnly: true }),
    ),
    creditor: v.pipe(
      DraftTransferPartySchema,
      v.description(
        'The creditor (recipient) of the draft transfer, including their name and account details.',
      ),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(140))),
      v.description(
        'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      ),
      v.metadata({ examples: ['Invoice 12345'] }),
    ),
    scheduledExecutionDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      ),
      v.metadata({ examples: ['2025-03-01'] }),
    ),
    status: v.pipe(DraftTransferStatusResponseSchema, v.metadata({ readOnly: true })),
    statusReason: DraftTransferStatusReasonSchema,
    createdAt: CreatedAtSchema,
    approvedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    declinedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    deletedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
      ),
      v.metadata({ examples: ['2025-01-01T12:05:00+00:00'], readOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: v.pipe(
          v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
                  ],
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['application/hal+json'] })),
            }),
          ),
          v.description('The URL to this draft transfer.'),
        ),
      }),
      v.description('Links to related resources.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityDraftTransferResponse = v.InferOutput<typeof EntityDraftTransferResponseSchema>

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export type DraftTransferResponse = v.InferOutput<typeof DraftTransferResponseSchema>

export const BusinessAccountTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ba_.+$/)),
  v.metadata({ examples: ['ba_nopqrstuvwxyz23456789A'] }),
)

export type BusinessAccountToken = v.InferOutput<typeof BusinessAccountTokenSchema>

export const AccountDetailsSchema = v.pipe(
  v.object({
    accountHolderName: v.pipe(
      v.string(),
      v.description('The name of the account holder.'),
      v.metadata({ examples: ['Mollie B.V.'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('A name of the account.'),
        v.metadata({ examples: ['Main Checking Account'] }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the account in ISO 4217 format.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    iban: v.pipe(
      v.string(),
      v.description('The IBAN (International Bank Account Number) of the account.'),
      v.metadata({ examples: ['NL95MLLE1234567890'] }),
    ),
    bic: v.optional(
      v.pipe(
        v.string(),
        v.description('The BIC (Bank Identifier Code) of the account.'),
        v.metadata({ examples: ['MLLENL2AXXX'] }),
      ),
    ),
  }),
  v.description(
    'The account holder details and bank account information for the business account.',
  ),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const BalanceSchema = v.pipe(
  v.object({
    total: v.pipe(
      AmountSchema,
      v.description('The total available balance of the business account.'),
    ),
  }),
  v.description('The balance of the business account.'),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist(['active', 'blocked', 'closed']),
  v.description('The status of the business account.'),
  v.metadata({ examples: ['active'], readOnly: true }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const EntityBusinessAccountSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
      ),
      v.metadata({ examples: ['business-account'], readOnly: true }),
    ),
    id: v.pipe(
      BusinessAccountTokenSchema,
      v.description(
        'The identifier uniquely referring to this business account. Mollie assigns this identifier at account creation\ntime.',
      ),
      v.metadata({ readOnly: true }),
    ),
    accountDetails: AccountDetailsSchema,
    balance: BalanceSchema,
    status: AccountStatusSchema,
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
  }),
)

export type EntityBusinessAccount = v.InferOutput<typeof EntityBusinessAccountSchema>

export const BusinessAccountResponseSchema = v.intersect([
  EntityBusinessAccountSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.object({
          self: v.pipe(UrlSchema, v.description('The URL to this business account.')),
          documentation: v.pipe(
            UrlSchema,
            v.description('The URL to the business account endpoint documentation.'),
          ),
        }),
        v.description(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type BusinessAccountResponse = v.InferOutput<typeof BusinessAccountResponseSchema>

export const DisputeTokenSchema = v.pipe(v.string(), v.metadata({ examples: ['dsp_5B8cwPMGnU'] }))

export type DisputeToken = v.InferOutput<typeof DisputeTokenSchema>

export const DisputeStatusSchema = v.pipe(
  v.picklist(['open', 'response-required', 'under-review', 'lost', 'won']),
  v.description('The current status of the dispute.'),
  v.metadata({ examples: ['response-required'] }),
)

export type DisputeStatus = v.InferOutput<typeof DisputeStatusSchema>

export const EntityDisputeSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
    ),
    v.metadata({ examples: ['dispute'], readOnly: true }),
  ),
  id: v.pipe(DisputeTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp of the latest accepted update to the dispute.'),
    v.metadata({ examples: ['2026-01-15T10:30:00Z'], readOnly: true }),
  ),
  responseDueBefore: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2024-02-12T12:13:35.0Z'], readOnly: true }),
  ),
  reason: v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('The reason code received from the payment method provider.'),
          v.metadata({ examples: ['4855'], readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('A human-readable description of the dispute reason.'),
          v.metadata({
            examples: ['Goods or services not provided or not as described'],
            readOnly: true,
          }),
        ),
      }),
    ),
    v.description('Details about the dispute reason.'),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(DisputeStatusSchema, v.metadata({ readOnly: true })),
  amount: AmountSchema,
  paymentId: v.pipe(PaymentTokenSchema, v.metadata({ readOnly: true })),
  _links: v.pipe(
    v.partial(
      v.object({
        self: UrlSchema,
        payment: UrlSchema,
        defenses: UrlSchema,
        documentation: UrlSchema,
      }),
    ),
    v.description(
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityDispute = v.InferOutput<typeof EntityDisputeSchema>

export const FileTokenSchema = v.pipe(v.string(), v.metadata({ examples: ['file_1A2B3C4D5E'] }))

export type FileToken = v.InferOutput<typeof FileTokenSchema>

export const FilePurposeSchema = v.pipe(
  v.literal('dispute-evidence'),
  v.description('The purpose of the file.'),
  v.metadata({ examples: ['dispute-evidence'] }),
)

export type FilePurpose = v.InferOutput<typeof FilePurposeSchema>

export const FileStatusSchema = v.pipe(
  v.picklist(['pending', 'accepted', 'rejected', 'failed']),
  v.description('The current status of the file.'),
  v.metadata({ examples: ['accepted'] }),
)

export type FileStatus = v.InferOutput<typeof FileStatusSchema>

export const FilePurposeResponseSchema = v.pipe(
  v.literal('dispute-evidence'),
  v.description('The purpose of the file.'),
  v.metadata({ examples: ['dispute-evidence'] }),
)

export type FilePurposeResponse = v.InferOutput<typeof FilePurposeResponseSchema>

export const EntityFileSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
    ),
    v.metadata({ examples: ['file'], readOnly: true }),
  ),
  id: v.pipe(FileTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: v.pipe(
    v.string(),
    v.description(
      "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    ),
    v.metadata({ examples: ['2024-02-12T12:13:35.0Z'], readOnly: true }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The original filename.'),
    v.metadata({ examples: ['shipping-receipt.pdf'], readOnly: true }),
  ),
  sizeInBytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('File size in bytes.'),
    v.metadata({ examples: [8429], readOnly: true }),
  ),
  purpose: v.pipe(FilePurposeResponseSchema, v.metadata({ readOnly: true })),
  profileId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.',
      ),
      v.metadata({ examples: ['pfl_5B8cwPMGnU'], readOnly: true }),
    ),
  ),
  status: v.pipe(FileStatusSchema, v.metadata({ readOnly: true })),
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      ),
      v.metadata({ examples: ['The file has been accepted as valid evidence.'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityFile = v.InferOutput<typeof EntityFileSchema>

export const EntityPayoutResponseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    ),
    v.metadata({ examples: ['payout'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    ),
    v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'], readOnly: true }),
  ),
  balanceId: v.pipe(
    v.string(),
    v.description(
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    ),
    v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
  ),
  amount: v.optional(
    v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('The description that will appear on the bank statement for this payout.'),
      v.metadata({ examples: ['My payout description'] }),
    ),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      ),
      v.metadata({ examples: ['2024-03-20T09:13:40+00:00'], readOnly: true }),
    ),
  ),
  completedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      ),
      v.metadata({ examples: ['2024-03-20T14:00:00+00:00'], readOnly: true }),
    ),
  ),
  canceledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      ),
      v.metadata({ examples: [null], readOnly: true }),
    ),
  ),
  mode: ModeSchema,
  testmode: v.optional(TestmodeCreateSchema),
  _links: v.optional(
    v.pipe(
      v.object({
        self: v.pipe(UrlSchema, v.description('The URL to the current resource.')),
        documentation: v.pipe(
          UrlSchema,
          v.description('The URL to the documentation of the current resource.'),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type EntityPayoutResponse = v.InferOutput<typeof EntityPayoutResponseSchema>

export const EntityWebhookEventSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
    ),
    v.metadata({ examples: ['event'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The identifier uniquely referring to this event.'),
    v.metadata({ examples: ['event_GvJ8WHrp5isUdRub9CJyH'], readOnly: true }),
  ),
  type: v.pipe(WebhookEventTypesResponseSchema, v.metadata({ readOnly: true })),
  entityId: v.pipe(
    v.string(),
    v.description('The entity token that triggered the event'),
    v.metadata({ examples: ['pl_qng5gbbv8NAZ5gpM5ZYgx'], readOnly: true }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description("The event's date time of creation."),
    v.metadata({ examples: ['2024-06-10T14:23:45+00:00'], readOnly: true }),
  ),
  _embedded: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            entity: v.union([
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
          }),
        ),
      ),
      v.description('Full payload of the event.'),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      documentation: UrlSchema,
      entity: v.optional(
        v.pipe(
          UrlSchema,
          v.description('The API resource URL of the entity that this event belongs to.'),
        ),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityWebhookEvent = v.InferOutput<typeof EntityWebhookEventSchema>

export const ConnectBalanceTransferTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^cbtr_.+$/)),
  v.metadata({ examples: ['cbtr_j8NvRAM2WNZtsykpLEX8J'] }),
)

export type ConnectBalanceTransferToken = v.InferOutput<typeof ConnectBalanceTransferTokenSchema>

export const BalanceTransferPartyTypeSchema = v.pipe(
  v.literal('organization'),
  v.description('Defines the type of the party. At the moment, only `organization` is supported.'),
  v.metadata({ examples: ['organization'] }),
)

export type BalanceTransferPartyType = v.InferOutput<typeof BalanceTransferPartyTypeSchema>

export const EntityBalanceTransferPartySchema = v.pipe(
  v.object({
    type: BalanceTransferPartyTypeSchema,
    id: v.pipe(
      OrganizationTokenSchema,
      v.description(
        'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
      ),
      v.metadata({ examples: ['Invoice fee'] }),
    ),
  }),
  v.description('A party involved in the balance transfer, either the sender or the receiver.'),
)

export type EntityBalanceTransferParty = v.InferOutput<typeof EntityBalanceTransferPartySchema>

export const BalanceTransferStatusSchema = v.pipe(
  v.picklist(['created', 'failed', 'succeeded']),
  v.description('The status of the transfer.'),
  v.metadata({ examples: ['created'], readOnly: true }),
)

export type BalanceTransferStatus = v.InferOutput<typeof BalanceTransferStatusSchema>

export const BalanceTransferStatusReasonSchema = v.pipe(
  v.picklist([
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ]),
  v.description("A machine-readable code that indicates the reason for the transfer's status."),
  v.metadata({ examples: ['insufficient_funds'] }),
)

export type BalanceTransferStatusReason = v.InferOutput<typeof BalanceTransferStatusReasonSchema>

export const BalanceTransferCategorySchema = v.pipe(
  v.picklist([
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ]),
  v.description(
    'The type of the transfer. Different fees may apply to different types of transfers.',
  ),
  v.metadata({ examples: ['invoice_collection'] }),
)

export type BalanceTransferCategory = v.InferOutput<typeof BalanceTransferCategorySchema>

export const EntityBalanceTransferSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
    ),
    v.metadata({ examples: ['connect-balance-transfer'], readOnly: true }),
  ),
  id: v.pipe(
    ConnectBalanceTransferTokenSchema,
    v.description(
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
    ),
  ),
  source: EntityBalanceTransferPartySchema,
  destination: EntityBalanceTransferPartySchema,
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('The transfer description for initiating party.'),
    v.metadata({ examples: ['Invoice fee'] }),
  ),
  status: BalanceTransferStatusSchema,
  statusReason: v.pipe(
    v.object({
      code: BalanceTransferStatusReasonSchema,
      message: v.pipe(
        v.string(),
        v.description('A description of the status reason, localized according to the transfer.'),
        v.metadata({ examples: ['Insufficient funds in the source balance.'] }),
      ),
    }),
    v.description('The reason for the current status of the transfer, if applicable.'),
    v.metadata({ readOnly: true }),
  ),
  category: v.optional(BalanceTransferCategorySchema),
  metadata: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      ),
      v.metadata({ examples: [{ order_id: 12345, customer_id: 9876 }] }),
    ),
  ),
  createdAt: CreatedAtSchema,
  executedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
  ),
  testmode: v.optional(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})

export type EntityBalanceTransfer = v.InferOutput<typeof EntityBalanceTransferSchema>

export const ExtraParameterParametersSchema = v.partial(
  v.object({
    applePayPaymentToken: v.pipe(
      v.string(),
      v.description(
        'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
      ),
      v.metadata({
        examples: ['{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}'],
        writeOnly: true,
      }),
    ),
    dueDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
      ),
      v.metadata({ examples: ['2025-12-08'], writeOnly: true }),
    ),
    company: v.pipe(
      v.partial(
        v.object({
          registrationNumber: v.pipe(
            v.string(),
            v.description("The organization's registration number."),
            v.metadata({ examples: ['12345678'] }),
          ),
          vatNumber: v.pipe(
            v.string(),
            v.description("The organization's VAT number."),
            v.metadata({ examples: ['NL123456789B01'] }),
          ),
          entityType: v.pipe(
            v.string(),
            v.description("The organization's entity type."),
            v.metadata({ examples: ['LLC'] }),
          ),
        }),
      ),
      v.description(
        "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
      ),
      v.metadata({ writeOnly: true }),
    ),
    cardToken: v.pipe(
      v.string(),
      v.description(
        "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
      ),
      v.metadata({ examples: ['tkn_12345'], writeOnly: true }),
    ),
    googlePayPaymentToken: v.pipe(
      v.string(),
      v.description(
        'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
      ),
      v.metadata({
        examples: [
          '{"signature": "MEYCIQCv...", "protocolVersion": "ECv2", "signedMessage": "{\\"encryptedMessage\\":\\"...\\",\\"ephemeralPublicKey\\":\\"...\\",\\"tag\\":\\"...\\"}"}',
        ],
        writeOnly: true,
      }),
    ),
    voucherNumber: v.pipe(
      v.string(),
      v.description('Number of the voucher.'),
      v.metadata({ examples: ['1234567890'], writeOnly: true }),
    ),
    voucherPin: v.pipe(
      v.string(),
      v.description(
        'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
      ),
      v.metadata({ examples: ['1234'], writeOnly: true }),
    ),
    consumerDateOfBirth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
      ),
      v.metadata({ examples: ['2000-01-01'], writeOnly: true }),
    ),
    extraMerchantData: v.pipe(
      v.partial(v.looseObject({})),
      v.description(
        'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
      ),
      v.metadata({ writeOnly: true }),
    ),
    sessionId: v.pipe(
      v.string(),
      v.description(
        'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
      ),
      v.metadata({ examples: ['...'], writeOnly: true }),
    ),
    digitalGoods: v.pipe(
      v.boolean(),
      v.description(
        "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
      ),
      v.metadata({ examples: [true], writeOnly: true }),
    ),
    customerReference: v.pipe(
      v.string(),
      v.description(
        "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
      ),
      v.metadata({ examples: ['1234567890'], writeOnly: true }),
    ),
    terminalId: v.pipe(
      v.string(),
      v.description(
        'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
      ),
      v.metadata({ examples: ['term_1234567890'], writeOnly: true }),
    ),
  }),
)

export type ExtraParameterParameters = v.InferOutput<typeof ExtraParameterParametersSchema>

export const PaymentRequestSchema = v.intersect([
  EntityPaymentSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['amount', 'description'].every((key) => key in input)),
  ),
  v.partial(
    v.object({
      method: v.pipe(
        v.union([MethodSchema, v.array(MethodSchema)]),
        v.description(
          "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
        ),
      ),
    }),
  ),
  ExtraParameterParametersSchema,
])

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.description(
    'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
  ),
  v.metadata({ examples: ['Chess Board'] }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const RedirectUrlSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  ),
  v.metadata({ examples: ['https://example.org/redirect'] }),
)

export type RedirectUrl = v.InferOutput<typeof RedirectUrlSchema>

export const CancelUrlSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  ),
  v.metadata({ examples: ['https://example.org/cancel'] }),
)

export type CancelUrl = v.InferOutput<typeof CancelUrlSchema>

export const WebhookUrlSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  ),
  v.metadata({ examples: ['https://example.org/webhooks'] }),
)

export type WebhookUrl = v.InferOutput<typeof WebhookUrlSchema>

export const MethodRequestSchema = v.pipe(
  v.union([MethodSchema, v.array(MethodSchema)]),
  v.description(
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  ),
)

export type MethodRequest = v.InferOutput<typeof MethodRequestSchema>

export const Locale2Schema = v.pipe(
  v.nullable(LocaleSchema),
  v.description(
    'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
  ),
)

export type Locale2 = v.InferOutput<typeof Locale2Schema>

export const DueDateSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
  ),
  v.metadata({ examples: ['2025-01-01'], writeOnly: true }),
)

export type DueDate = v.InferOutput<typeof DueDateSchema>

export const RestrictPaymentMethodsToCountrySchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  ),
  v.metadata({ examples: ['NL'] }),
)

export type RestrictPaymentMethodsToCountry = v.InferOutput<
  typeof RestrictPaymentMethodsToCountrySchema
>

export const IssuerSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
  ),
  v.metadata({ examples: ['ideal_INGBNL2A'], writeOnly: true }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const BillingAddressSchema = v.pipe(
  v.intersect([
    PaymentAddressSchema,
    v.partial(
      v.object({
        organizationName: v.pipe(
          v.any(),
          v.description(
            'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
  ),
)

export type BillingAddress = v.InferOutput<typeof BillingAddressSchema>

export const ShippingAddressSchema = v.pipe(
  PaymentAddressSchema,
  v.description(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  ),
)

export type ShippingAddress = v.InferOutput<typeof ShippingAddressSchema>

export const ProfileIdSchema = v.pipe(
  ProfileTokenSchema,
  v.description(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
)

export type ProfileId = v.InferOutput<typeof ProfileIdSchema>

export const UnmatchedCreditTransferTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^uct_.+$/)),
  v.metadata({ examples: ['uct_abcDEFghij123456789'] }),
)

export type UnmatchedCreditTransferToken = v.InferOutput<typeof UnmatchedCreditTransferTokenSchema>

export const UnmatchedCreditTransferStatusSchema = v.pipe(
  v.picklist(['received', 'matched', 'returned', 'expired']),
  v.metadata({ examples: ['received'] }),
)

export type UnmatchedCreditTransferStatus = v.InferOutput<
  typeof UnmatchedCreditTransferStatusSchema
>

export const EntityUnmatchedCreditTransferSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
    ),
    v.metadata({ examples: ['unmatched-credit-transfer'], readOnly: true }),
  ),
  id: v.pipe(
    UnmatchedCreditTransferTokenSchema,
    v.description('The identifier uniquely referring to this unmatched credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  profileId: v.pipe(ProfileTokenSchema, v.metadata({ readOnly: true })),
  amount: AmountSchema,
  source: v.pipe(
    v.object({
      format: v.pipe(
        v.string(),
        v.description('The format of the source account. Currently always `iban`.'),
        v.metadata({ examples: ['iban'] }),
      ),
      accountHolderName: v.pipe(
        v.string(),
        v.description('The name of the account holder who sent the unmatched credit transfer.'),
        v.metadata({ examples: ['Jan Jansen'] }),
      ),
      iban: v.pipe(
        v.string(),
        v.description("The IBAN of the sender's bank account."),
        v.metadata({ examples: ['NL91ABNA0417164300'] }),
      ),
      bic: v.pipe(
        v.string(),
        v.description("The BIC of the sender's bank."),
        v.metadata({ examples: ['ABNANL2A'] }),
      ),
    }),
    v.description('Details about the sender of the credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  remittanceInformation: v.pipe(
    v.partial(
      v.object({
        unstructured: v.pipe(
          v.string(),
          v.description(
            'Unstructured remittance information, such as a free-text payment description.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.partial(
            v.object({
              creditorReference: v.pipe(
                v.nullable(v.string()),
                v.description('The creditor reference.'),
                v.metadata({ examples: ['RF33678094651239'] }),
              ),
              endToEndId: v.pipe(
                v.string(),
                v.description('The end-to-end identifier.'),
                v.metadata({ examples: ['NOTPROVIDED'] }),
              ),
            }),
          ),
          v.description('Structured references provided with the unmatched credit transfer.'),
        ),
      }),
    ),
    v.description('Remittance information provided with the unmatched credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(
    UnmatchedCreditTransferStatusSchema,
    v.description('The status of the unmatched credit transfer.'),
  ),
  createdAt: CreatedAtSchema,
  expiresAt: v.pipe(
    v.string(),
    v.description(
      'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2024-03-22T09:13:37+00:00'], readOnly: true }),
  ),
  paymentIds: v.optional(
    v.pipe(
      v.array(PaymentTokenSchema),
      v.description(
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(
      v.object({
        self: v.pipe(
          v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                  ],
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['application/hal+json'] })),
            }),
          ),
          v.description('The URL to this unmatched credit transfer.'),
        ),
        documentation: v.pipe(
          v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://docs.mollie.com/reference/get-unmatched-credit-transfer'],
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['text/html'] })),
            }),
          ),
          v.description('The URL to the documentation of this endpoint.'),
        ),
      }),
    ),
    v.description('Links to related resources.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityUnmatchedCreditTransfer = v.InferOutput<
  typeof EntityUnmatchedCreditTransferSchema
>

export const UnmatchedCreditTransferMatchRequestSchema = v.object({
  paymentIds: v.pipe(
    v.array(PaymentTokenSchema),
    v.description('The IDs of the payments to match against the unmatched credit transfer.'),
  ),
})

export type UnmatchedCreditTransferMatchRequest = v.InferOutput<
  typeof UnmatchedCreditTransferMatchRequestSchema
>

export const UnmatchedCreditTransferActionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^uct-act_.+$/)),
  v.metadata({ examples: ['uct-act_xyz789'] }),
)

export type UnmatchedCreditTransferActionToken = v.InferOutput<
  typeof UnmatchedCreditTransferActionTokenSchema
>

export const UnmatchedCreditTransferActionTypeSchema = v.picklist(['match', 'return'])

export type UnmatchedCreditTransferActionType = v.InferOutput<
  typeof UnmatchedCreditTransferActionTypeSchema
>

export const UnmatchedCreditTransferActionStatusSchema = v.literal('pending')

export type UnmatchedCreditTransferActionStatus = v.InferOutput<
  typeof UnmatchedCreditTransferActionStatusSchema
>

export const EntityUnmatchedCreditTransferActionSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description('The resource type of the object.'),
      v.metadata({ examples: ['unmatched-credit-transfer-action'], readOnly: true }),
    ),
    id: v.pipe(
      UnmatchedCreditTransferActionTokenSchema,
      v.description('The identifier uniquely referring to this unmatched credit transfer action.'),
      v.metadata({ readOnly: true }),
    ),
    unmatchedCreditTransferId: v.pipe(
      UnmatchedCreditTransferTokenSchema,
      v.description('The identifier of the unmatched credit transfer this action belongs to.'),
      v.metadata({ readOnly: true }),
    ),
    action: v.pipe(
      UnmatchedCreditTransferActionTypeSchema,
      v.description('The action performed on the unmatched credit transfer.'),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(
      UnmatchedCreditTransferActionStatusSchema,
      v.description('The current status of the action.'),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    details: v.pipe(
      v.partial(
        v.object({
          paymentIds: v.pipe(
            v.array(PaymentTokenSchema),
            v.description('The IDs of the payments matched to the unmatched credit transfer.'),
          ),
        }),
      ),
      v.description('Additional details about the action.'),
      v.metadata({ readOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: v.pipe(
            v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
                    ],
                  }),
                ),
                type: v.pipe(v.string(), v.metadata({ examples: ['application/hal+json'] })),
              }),
            ),
            v.description('The URL to this action.'),
          ),
          documentation: v.pipe(
            v.partial(
              v.object({
                href: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://docs.mollie.com/reference/match-unmatched-credit-transfer'],
                  }),
                ),
                type: v.pipe(v.string(), v.metadata({ examples: ['text/html'] })),
              }),
            ),
            v.description('The URL to the documentation of this endpoint.'),
          ),
        }),
      ),
      v.description('Links to related resources.'),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityUnmatchedCreditTransferAction = v.InferOutput<
  typeof EntityUnmatchedCreditTransferActionSchema
>

export const UnmatchedCreditTransferActionResponseSchema = v.intersect([
  EntityUnmatchedCreditTransferActionSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type UnmatchedCreditTransferActionResponse = v.InferOutput<
  typeof UnmatchedCreditTransferActionResponseSchema
>

export const SessionTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sess_.+$/)),
  v.metadata({ examples: ['sess_82jFYDTrLcCQV68NLDvMJ'] }),
)

export type SessionToken = v.InferOutput<typeof SessionTokenSchema>

export const SessionStatusSchema = v.pipe(
  v.picklist(['open', 'completed', 'expired']),
  v.description("The Checkout Session's status."),
  v.metadata({ examples: ['open'], readOnly: true }),
)

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const SessionLineItemSchema = v.object({
  type: v.optional(PaymentLineTypeResponseSchema),
  description: v.pipe(
    v.string(),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  quantityUnit: v.optional(
    v.pipe(
      v.string(),
      v.description('The unit for the quantity. For example *pcs*, *kg*, or *cm*.'),
      v.metadata({ examples: ['pcs'] }),
    ),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discountAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
      ),
    ),
  ),
  totalAmount: v.pipe(
    AmountSchema,
    v.description(
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
    ),
  ),
  vatRate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      ),
      v.metadata({ examples: ['21.00'] }),
    ),
  ),
  vatAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
      ),
    ),
  ),
  sku: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The SKU, EAN, ISBN or UPC of the product sold.'),
      v.metadata({ examples: ['9780241661628'] }),
    ),
  ),
  imageUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to an image of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
  productUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to the product page in your web shop of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
})

export type SessionLineItem = v.InferOutput<typeof SessionLineItemSchema>

export const SessionRequiredCustomerDetailsSchema = v.pipe(
  v.picklist(['email', 'billing-address', 'shipping-address']),
  v.description('Customer details that should be collected during checkout.'),
  v.metadata({ examples: ['billing-address'] }),
)

export type SessionRequiredCustomerDetails = v.InferOutput<
  typeof SessionRequiredCustomerDetailsSchema
>

export const SessionSequenceTypeSchema = v.pipe(
  v.picklist(['oneoff', 'first']),
  v.metadata({ examples: ['oneoff'] }),
)

export type SessionSequenceType = v.InferOutput<typeof SessionSequenceTypeSchema>

export const EntitySessionSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description('The resource type of the object.'),
      v.metadata({ examples: ['session'], readOnly: true }),
    ),
    id: v.pipe(
      SessionTokenSchema,
      v.description(
        'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    clientAccessToken: v.pipe(
      v.string(),
      v.description(
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      ),
      v.metadata({ examples: ['ewogICJzZXNzaW9uVG9rZW4i...'], readOnly: true }),
    ),
    status: v.pipe(SessionStatusSchema, v.metadata({ readOnly: true })),
    amount: AmountSchema,
    description: v.pipe(
      v.string(),
      v.description(
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      ),
      v.metadata({ examples: ['Order #12345'] }),
    ),
    lines: v.pipe(
      v.array(SessionLineItemSchema),
      v.description(
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
      ),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      ),
      v.metadata({ examples: ['https://example.org/redirect'] }),
    ),
    requiredCustomerDetails: v.pipe(
      v.pipe(
        v.array(SessionRequiredCustomerDetailsSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      ),
    ),
    billingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
      ),
    ),
    shipping: v.pipe(
      v.union([v.any(), v.any()]),
      v.description(
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
      ),
    ),
    customerId: v.pipe(
      v.nullable(CustomerTokenSchema),
      v.description(
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
      ),
    ),
    sequenceType: v.pipe(
      SessionSequenceTypeSchema,
      v.description(
        '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
      ),
    ),
    metadata: v.pipe(
      v.any(),
      v.description(
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      ),
    ),
    payment: v.partial(
      v.object({
        webhookUrl: v.pipe(
          v.string(),
          v.description(
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          ),
          v.metadata({ examples: ['https://example.org/webhook'] }),
        ),
      }),
    ),
    profileId: v.pipe(
      ProfileTokenSchema,
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      ),
    ),
    testmode: TestmodeCreateSchema,
    createdAt: CreatedAtSchema,
    expiredAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      ),
      v.metadata({ examples: ['2024-03-20T10:13:37+00:00'], readOnly: true }),
    ),
    completedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      ),
      v.metadata({ examples: ['2024-03-20T11:13:37+00:00'], readOnly: true }),
    ),
    _links: v.pipe(
      v.object({ self: UrlSchema }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntitySession = v.InferOutput<typeof EntitySessionSchema>

export const SessionRequestSchema = v.intersect([
  EntitySessionSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['amount', 'description', 'lines', 'redirectUrl'].every((key) => key in input),
    ),
  ),
])

export type SessionRequest = v.InferOutput<typeof SessionRequestSchema>

export const SessionLineItemResponseSchema = v.object({
  type: v.optional(PaymentLineTypeResponseSchema),
  description: v.pipe(
    v.string(),
    v.description('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
    v.metadata({ examples: ['LEGO 4440 Forest Police Station'] }),
  ),
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The number of items.'),
    v.metadata({ examples: [1] }),
  ),
  quantityUnit: v.optional(
    v.pipe(
      v.string(),
      v.description('The unit for the quantity. For example *pcs*, *kg*, or *cm*.'),
      v.metadata({ examples: ['pcs'] }),
    ),
  ),
  unitPrice: v.pipe(
    AmountSchema,
    v.description(
      'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
    ),
  ),
  discountAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
      ),
    ),
  ),
  totalAmount: v.pipe(
    AmountSchema,
    v.description(
      'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
    ),
  ),
  vatRate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
      ),
      v.metadata({ examples: ['21.00'] }),
    ),
  ),
  vatAmount: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
      ),
    ),
  ),
  sku: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(64)),
      v.description('The SKU, EAN, ISBN or UPC of the product sold.'),
      v.metadata({ examples: ['9780241661628'] }),
    ),
  ),
  imageUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to an image of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
  productUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('A link pointing to the product page in your web shop of the product sold.'),
      v.metadata({ examples: ['https://...'] }),
    ),
  ),
})

export type SessionLineItemResponse = v.InferOutput<typeof SessionLineItemResponseSchema>

export const SessionRequiredCustomerDetailsResponseSchema = v.pipe(
  v.picklist(['email', 'billing-address', 'shipping-address']),
  v.description('Customer details that should be collected during checkout.'),
  v.metadata({ examples: ['billing-address'] }),
)

export type SessionRequiredCustomerDetailsResponse = v.InferOutput<
  typeof SessionRequiredCustomerDetailsResponseSchema
>

export const SessionSequenceTypeResponseSchema = v.pipe(
  v.picklist(['oneoff', 'first']),
  v.metadata({ examples: ['oneoff'] }),
)

export type SessionSequenceTypeResponse = v.InferOutput<typeof SessionSequenceTypeResponseSchema>

export const EntitySessionResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description('The resource type of the object.'),
      v.metadata({ examples: ['session'], readOnly: true }),
    ),
    id: v.pipe(
      SessionTokenSchema,
      v.description(
        'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    clientAccessToken: v.pipe(
      v.string(),
      v.description(
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      ),
      v.metadata({ examples: ['ewogICJzZXNzaW9uVG9rZW4i...'], readOnly: true }),
    ),
    status: v.pipe(SessionStatusSchema, v.metadata({ readOnly: true })),
    amount: AmountSchema,
    description: v.pipe(
      v.string(),
      v.description(
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
      ),
      v.metadata({ examples: ['Order #12345'] }),
    ),
    lines: v.pipe(
      v.array(SessionLineItemResponseSchema),
      v.description(
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
      ),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
      ),
      v.metadata({ examples: ['https://example.org/redirect'] }),
    ),
    requiredCustomerDetails: v.pipe(
      v.pipe(
        v.array(SessionRequiredCustomerDetailsResponseSchema),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
      ),
    ),
    billingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
      ),
    ),
    shipping: v.pipe(
      v.union([v.any(), v.any()]),
      v.description(
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
      ),
    ),
    customerId: v.pipe(
      v.nullable(CustomerTokenSchema),
      v.description(
        'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
      ),
    ),
    sequenceType: v.pipe(
      SessionSequenceTypeResponseSchema,
      v.description(
        '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
      ),
    ),
    metadata: v.pipe(
      v.any(),
      v.description(
        'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      ),
    ),
    payment: v.partial(
      v.object({
        webhookUrl: v.pipe(
          v.string(),
          v.description(
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
          ),
          v.metadata({ examples: ['https://example.org/webhook'] }),
        ),
      }),
    ),
    profileId: v.pipe(
      ProfileTokenSchema,
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      ),
    ),
    testmode: TestmodeCreateSchema,
    createdAt: CreatedAtSchema,
    expiredAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
      ),
      v.metadata({ examples: ['2024-03-20T10:13:37+00:00'], readOnly: true }),
    ),
    completedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
      ),
      v.metadata({ examples: ['2024-03-20T11:13:37+00:00'], readOnly: true }),
    ),
    _links: v.pipe(
      v.object({ self: UrlSchema }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntitySessionResponse = v.InferOutput<typeof EntitySessionResponseSchema>

export const SessionResponseSchema = v.intersect([
  EntitySessionResponseSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type SessionResponse = v.InferOutput<typeof SessionResponseSchema>

export const MethodResourceParameterSchema = v.pipe(
  v.picklist(['payments', 'orders']),
  v.metadata({ examples: ['payments'] }),
)

export type MethodResourceParameter = v.InferOutput<typeof MethodResourceParameterSchema>

export const MethodIncludeWalletsParameterSchema = v.pipe(
  v.picklist(['applepay', 'googlepay']),
  v.metadata({ examples: ['applepay'] }),
)

export type MethodIncludeWalletsParameter = v.InferOutput<
  typeof MethodIncludeWalletsParameterSchema
>

export const MethodIdSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  ),
  v.metadata({ examples: ['ideal'] }),
)

export type MethodId = v.InferOutput<typeof MethodIdSchema>

export const MethodStatusSchema = v.pipe(
  v.nullable(
    v.picklist(['activated', 'pending-boarding', 'pending-review', 'pending-external', 'rejected']),
  ),
  v.description("The payment method's activation status for this profile."),
  v.metadata({ examples: ['activated'] }),
)

export type MethodStatus = v.InferOutput<typeof MethodStatusSchema>

export const EntityMethodSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
    ),
    v.metadata({ examples: ['method'], readOnly: true }),
  ),
  id: v.pipe(
    MethodIdSchema,
    v.description(
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    ),
    v.metadata({ examples: ['ideal'], readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
    ),
    v.metadata({ examples: ['iDeal'], readOnly: true }),
  ),
  minimumAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description('The minimum payment amount required to use this payment method.'),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  maximumAmount: v.pipe(
    AmountNullableSchema,
    v.description(
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    ),
    v.metadata({ readOnly: true }),
  ),
  image: v.pipe(
    v.object({
      size1x: v.pipe(
        v.string(),
        v.description('The URL pointing to an icon of 32 by 24 pixels.'),
        v.metadata({ examples: ['https://...'] }),
      ),
      size2x: v.pipe(
        v.string(),
        v.description('The URL pointing to an icon of 64 by 48 pixels.'),
        v.metadata({ examples: ['https://...'] }),
      ),
      svg: v.pipe(
        v.string(),
        v.description(
          'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        ),
        v.metadata({ examples: ['https://...'] }),
      ),
    }),
    v.description('URLs of images representing the payment method.'),
    v.metadata({ readOnly: true }),
  ),
  status: MethodStatusSchema,
  issuers: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.object({
            resource: v.pipe(v.string(), v.metadata({ examples: ['issuer'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['ideal_ABNANL2A'] })),
            name: v.pipe(
              v.string(),
              v.description('The full name of the issuer.'),
              v.metadata({ examples: ['ING Bank'] }),
            ),
            image: v.pipe(
              v.partial(
                v.object({
                  size1x: v.pipe(
                    v.string(),
                    v.description('The URL pointing to an icon of 32 by 24 pixels.'),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                  size2x: v.pipe(
                    v.string(),
                    v.description('The URL pointing to an icon of 64 by 48 pixels.'),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                  svg: v.pipe(
                    v.string(),
                    v.description(
                      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                    ),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                }),
              ),
              v.description(
                'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
              ),
            ),
          }),
          v.metadata({ readOnly: true }),
        ),
      ),
      v.description(
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
      ),
    ),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: v.optional(UrlSchema) }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityMethod = v.InferOutput<typeof EntityMethodSchema>

export const EntityMethodAllSchema = v.intersect([
  EntityMethodSchema,
  v.partial(
    v.object({
      pricing: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description(
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              ),
              v.metadata({ examples: ['The Netherlands'] }),
            ),
            fixed: v.pipe(AmountSchema, v.description('The fixed price charged per payment.')),
            variable: v.pipe(
              v.string(),
              v.description('The variable price charged per payment, as a percentage string.'),
              v.metadata({ examples: [0] }),
            ),
            feeRegion: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
                ),
                v.metadata({ examples: ['other'] }),
              ),
            ),
          }),
        ),
        v.description(
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type EntityMethodAll = v.InferOutput<typeof EntityMethodAllSchema>

export const EntityMethodGetSchema = v.intersect([
  EntityMethodSchema,
  v.partial(
    v.object({
      id: v.pipe(
        MethodIdSchema,
        v.description(
          'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
        ),
        v.metadata({ examples: ['ideal'], readOnly: true }),
      ),
    }),
  ),
])

export type EntityMethodGet = v.InferOutput<typeof EntityMethodGetSchema>

export const MethodIdWithIssuerSchema = v.pipe(
  v.picklist(['voucher', 'giftcard']),
  v.metadata({ examples: ['voucher'] }),
)

export type MethodIdWithIssuer = v.InferOutput<typeof MethodIdWithIssuerSchema>

export const MethodIssuerStatusSchema = v.pipe(
  v.picklist(['activated', 'pending-issuer']),
  v.description(
    'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
  ),
  v.metadata({ examples: ['activated'] }),
)

export type MethodIssuerStatus = v.InferOutput<typeof MethodIssuerStatusSchema>

export const GiftcardSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
    ),
    v.metadata({ examples: ['issuer'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the payment method issuer.'),
    v.metadata({ examples: ['festivalcadeau'], readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description('The full name of the payment method issuer.'),
    v.metadata({ examples: ['FestivalCadeau Giftcard'], readOnly: true }),
  ),
  status: v.pipe(MethodIssuerStatusSchema, v.metadata({ readOnly: true })),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type Giftcard = v.InferOutput<typeof GiftcardSchema>

export const VoucherSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
    ),
    v.metadata({ examples: ['issuer'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the payment method issuer.'),
    v.metadata({ examples: ['edenred-belgium-eco'], readOnly: true }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The full name of the payment method issuer.'),
    v.metadata({ examples: ['Edenred Eco'], readOnly: true }),
  ),
  image: v.pipe(
    v.partial(
      v.object({
        size1x: v.pipe(
          v.string(),
          v.description('The URL pointing to an icon of 32 by 24 pixels.'),
          v.metadata({ examples: ['https://...'] }),
        ),
        size2x: v.pipe(
          v.string(),
          v.description('The URL pointing to an icon of 64 by 48 pixels.'),
          v.metadata({ examples: ['https://...'] }),
        ),
        svg: v.pipe(
          v.string(),
          v.description(
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          ),
          v.metadata({ examples: ['https://...'] }),
        ),
      }),
    ),
    v.description('URLs of images representing the payment method issuer.'),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(MethodIssuerStatusSchema, v.metadata({ readOnly: true })),
  contractor: v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['Apetiz'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Apetiz'] })),
        contractId: v.pipe(v.string(), v.metadata({ examples: ['someContractId'] })),
      }),
    ),
    v.description('Information regarding the *contractor*. Only relevant for `voucher` issuers.'),
    v.metadata({ readOnly: true }),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type Voucher = v.InferOutput<typeof VoucherSchema>

export const RefundRequestSchema = v.intersect([
  EntityRefundSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['amount'].every((key) => key in input)),
  ),
])

export type RefundRequest = v.InferOutput<typeof RefundRequestSchema>

export const EntitySession2Schema = v.partial(v.looseObject({}))

export type EntitySession2 = v.InferOutput<typeof EntitySession2Schema>

export const TestmodeSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description(
    'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  ),
  v.metadata({ examples: [false], writeOnly: true }),
)

export type Testmode = v.InferOutput<typeof TestmodeSchema>

export const TerminalTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^term_.+$/)),
  v.metadata({ examples: ['term_vytxeTZskVKR7C7WgdSP3d'] }),
)

export type TerminalToken = v.InferOutput<typeof TerminalTokenSchema>

export const TerminalStatusSchema = v.pipe(
  v.picklist(['pending', 'active', 'inactive']),
  v.description('The status of the terminal.'),
  v.metadata({ examples: ['active'] }),
)

export type TerminalStatus = v.InferOutput<typeof TerminalStatusSchema>

export const TerminalBrandSchema = v.pipe(
  v.nullable(v.picklist(['PAX', 'Tap'])),
  v.description('The brand of the terminal.'),
  v.metadata({ examples: ['PAX'] }),
)

export type TerminalBrand = v.InferOutput<typeof TerminalBrandSchema>

export const TerminalModelSchema = v.pipe(
  v.nullable(v.picklist(['A35', 'A77', 'A920', 'A920Pro', 'IM30', 'Tap'])),
  v.description(
    "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
  ),
  v.metadata({ examples: ['A920'] }),
)

export type TerminalModel = v.InferOutput<typeof TerminalModelSchema>

export const EntityTerminalSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
    ),
    v.metadata({ examples: ['terminal'], readOnly: true }),
  ),
  id: v.pipe(
    TerminalTokenSchema,
    v.description(
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    ),
    v.metadata({ examples: ['Main Terminal'] }),
  ),
  status: v.pipe(TerminalStatusSchema, v.metadata({ readOnly: true })),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The serial number of the terminal. The serial number is provided at terminal creation time.',
    ),
    v.metadata({ examples: ['1234567890'] }),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  profileId: v.pipe(
    ProfileTokenSchema,
    v.description(
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    ),
  ),
  createdAt: CreatedAtSchema,
  updatedAt: v.pipe(
    v.string(),
    v.description(
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    ),
    v.metadata({ examples: ['2025-03-20T09:13:37+00:00'] }),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema, documentation: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityTerminal = v.InferOutput<typeof EntityTerminalSchema>

export const TerminalPairingCodeTokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['termpc_R7gX5Ea9bC4DkFj3G'] }),
)

export type TerminalPairingCodeToken = v.InferOutput<typeof TerminalPairingCodeTokenSchema>

export const PairingCodeStatusSchema = v.pipe(
  v.picklist(['active', 'expired', 'revoked']),
  v.description('The status of the pairing code.'),
  v.metadata({ examples: ['active'] }),
)

export type PairingCodeStatus = v.InferOutput<typeof PairingCodeStatusSchema>

export const EntityPairingCodeSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
    ),
    v.metadata({ examples: ['terminal-pairing-code'], readOnly: true }),
  ),
  id: v.pipe(
    TerminalPairingCodeTokenSchema,
    v.description(
      'The unique identifier of the pairing code. Example: `termpc_R7gX5Ea9bC4DkFj3G`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  code: v.pipe(
    v.string(),
    v.description(
      'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
    ),
    v.metadata({ examples: ['20eb5ca1f78b48ae9e2b'], readOnly: true }),
  ),
  profileId: v.pipe(
    v.string(),
    v.description('The ID of the profile the terminal is being paired with.'),
    v.metadata({ examples: ['pfl_jA9bC4DkFj3G'] }),
  ),
  status: v.pipe(PairingCodeStatusSchema, v.metadata({ readOnly: true })),
  details: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            qrCode: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    height: v.pipe(v.number(), v.metadata({ examples: [256] })),
                    width: v.pipe(v.number(), v.metadata({ examples: [256] })),
                    src: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: ['data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w...'],
                      }),
                    ),
                  }),
                ),
              ),
              v.description('The QR code representation of the pairing code.'),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
      ),
      v.description(
        'Additional pairing code data, present only when requested via the `include` parameter.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  expiresAt: v.pipe(
    v.string(),
    v.description(
      'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
    ),
    v.metadata({ examples: ['2025-12-10T10:15:00+00:00'], readOnly: true }),
  ),
  revokedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
      ),
      v.metadata({ examples: ['2025-12-10T10:03:23+00:00'], readOnly: true }),
    ),
  ),
  createdAt: CreatedAtSchema,
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      profile: v.pipe(
        UrlSchema,
        v.description('A link to the profile resource that the terminal will be paired with.'),
      ),
      documentation: UrlSchema,
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityPairingCode = v.InferOutput<typeof EntityPairingCodeSchema>

export const ResourceSchema = v.pipe(
  v.string(),
  v.description(
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  ),
  v.metadata({ examples: ['dispute'], readOnly: true }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const IdSchema = v.pipe(DisputeTokenSchema, v.metadata({ readOnly: true }))

export type Id = v.InferOutput<typeof IdSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The timestamp of the latest accepted update to the dispute.'),
  v.metadata({ examples: ['2026-01-15T10:30:00Z'], readOnly: true }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const ResponseDueBeforeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  v.metadata({ examples: ['2024-02-12T12:13:35.0Z'], readOnly: true }),
)

export type ResponseDueBefore = v.InferOutput<typeof ResponseDueBeforeSchema>

export const ReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description('The reason code received from the payment method provider.'),
        v.metadata({ examples: ['4855'], readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A human-readable description of the dispute reason.'),
        v.metadata({
          examples: ['Goods or services not provided or not as described'],
          readOnly: true,
        }),
      ),
    }),
  ),
  v.description('Details about the dispute reason.'),
  v.metadata({ readOnly: true }),
)

export type Reason = v.InferOutput<typeof ReasonSchema>

export const StatusSchema = v.pipe(DisputeStatusSchema, v.metadata({ readOnly: true }))

export type Status = v.InferOutput<typeof StatusSchema>

export const PaymentIdSchema = v.pipe(PaymentTokenSchema, v.metadata({ readOnly: true }))

export type PaymentId = v.InferOutput<typeof PaymentIdSchema>

export const DisputeResolutionTokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['dspr_5B8cwPMGnU6qLbRvo7qEZo'] }),
)

export type DisputeResolutionToken = v.InferOutput<typeof DisputeResolutionTokenSchema>

export const ResolutionTypeSchema = v.pipe(
  v.literal('loss-accepted'),
  v.description('The type of resolution applied to the dispute.'),
  v.metadata({ examples: ['loss-accepted'] }),
)

export type ResolutionType = v.InferOutput<typeof ResolutionTypeSchema>

export const ResolutionOutcomeSchema = v.pipe(
  v.picklist(['WON', 'LOST']),
  v.description('The canonical outcome of the resolution.'),
  v.metadata({ examples: ['LOST'] }),
)

export type ResolutionOutcome = v.InferOutput<typeof ResolutionOutcomeSchema>

export const ResolutionTypeResponseSchema = v.pipe(
  v.literal('loss-accepted'),
  v.description('The type of resolution applied to the dispute.'),
  v.metadata({ examples: ['loss-accepted'] }),
)

export type ResolutionTypeResponse = v.InferOutput<typeof ResolutionTypeResponseSchema>

export const EntityDisputeResolutionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
    ),
    v.metadata({ examples: ['dispute-resolution'], readOnly: true }),
  ),
  id: v.pipe(DisputeResolutionTokenSchema, v.metadata({ readOnly: true })),
  type: v.pipe(ResolutionTypeResponseSchema, v.metadata({ readOnly: true })),
  outcome: v.optional(v.pipe(ResolutionOutcomeSchema, v.metadata({ readOnly: true }))),
  outcomeDetails: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Additional outcome details from the payment provider or card scheme.'),
      v.metadata({
        examples: ['The dispute was resolved in favor of the merchant.'],
        readOnly: true,
      }),
    ),
  ),
  createdAt: CreatedAtSchema,
})

export type EntityDisputeResolution = v.InferOutput<typeof EntityDisputeResolutionSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      self: UrlSchema,
      payment: UrlSchema,
      defenses: UrlSchema,
      documentation: UrlSchema,
    }),
  ),
  v.description(
    'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
  ),
  v.metadata({ readOnly: true }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const EntityDisputeEmbeddedSchema = v.object({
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
  _embedded: v.optional(
    v.pipe(
      v.partial(
        v.object({
          evidence: v.pipe(
            v.array(
              v.object({
                resource: v.pipe(
                  v.string(),
                  v.description(
                    'Indicates the item is an evidence object. Will always contain the string `evidence`.',
                  ),
                  v.metadata({ examples: ['evidence'], readOnly: true }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Evidence item type.'),
                  v.metadata({ examples: ['file'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The identifier uniquely referring to this evidence item.'),
                  v.metadata({ examples: ['dspe_abc123'], readOnly: true }),
                ),
                fileId: v.pipe(FileTokenSchema, v.metadata({ readOnly: true })),
                description: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('A description supplied by the customer or payment provider.'),
                    v.metadata({
                      examples: ['Screenshot of the delivery confirmation'],
                      readOnly: true,
                    }),
                  ),
                ),
                _links: v.object({
                  download: v.object({
                    href: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
                        ],
                        readOnly: true,
                      }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['application/pdf'], readOnly: true }),
                    ),
                    expiresAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.metadata({ examples: ['2026-01-15T10:40:00Z'], readOnly: true }),
                    ),
                  }),
                }),
              }),
            ),
            v.description(
              'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
            ),
          ),
          resolution: v.intersect([
            EntityDisputeResolutionSchema,
            v.pipe(
              v.any(),
              v.description(
                'The latest resolution. Present only when `embed=resolution` is requested and a resolution exists.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: LinksSchema,
})

export type EntityDisputeEmbedded = v.InferOutput<typeof EntityDisputeEmbeddedSchema>

export const DisputeSortResponseDueBeforeSchema = v.pipe(
  v.nullable(v.literal('desc')),
  v.description('Sort direction for disputes ordered by response deadline.'),
  v.metadata({ examples: ['desc'] }),
)

export type DisputeSortResponseDueBefore = v.InferOutput<typeof DisputeSortResponseDueBeforeSchema>

export const DisputeSortUpdatedAtSchema = v.pipe(
  v.nullable(v.literal('asc')),
  v.description('Sort direction for disputes ordered by their latest update.'),
  v.metadata({ examples: ['asc'] }),
)

export type DisputeSortUpdatedAt = v.InferOutput<typeof DisputeSortUpdatedAtSchema>

export const DisputeEmbedSchema = v.pipe(
  v.nullable(v.picklist(['evidence', 'resolution'])),
  v.description('Related resources to include in the dispute response.'),
  v.metadata({ examples: ['evidence'] }),
)

export type DisputeEmbed = v.InferOutput<typeof DisputeEmbedSchema>

export const DisputeDefenseTokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] }),
)

export type DisputeDefenseToken = v.InferOutput<typeof DisputeDefenseTokenSchema>

export const DefenseSubmitterSchema = v.pipe(
  v.picklist(['customer', 'payment-method', 'me']),
  v.description('Indicates who submitted the dispute defense.'),
  v.metadata({ examples: ['me'] }),
)

export type DefenseSubmitter = v.InferOutput<typeof DefenseSubmitterSchema>

export const DefenseStatusSchema = v.pipe(
  v.picklist(['pending', 'submitted', 'completed']),
  v.description('The processing state of the defense submission.'),
  v.metadata({ examples: ['pending'] }),
)

export type DefenseStatus = v.InferOutput<typeof DefenseStatusSchema>

export const EvidenceTypeSchema = v.pipe(
  v.picklist([
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ]),
  v.description('The type of evidence attached to a dispute defense.'),
  v.metadata({ examples: ['shipping-proof'] }),
)

export type EvidenceType = v.InferOutput<typeof EvidenceTypeSchema>

export const EvidenceTypeResponseSchema = v.pipe(
  v.picklist([
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ]),
  v.description('The type of evidence attached to a dispute defense.'),
  v.metadata({ examples: ['shipping-proof'] }),
)

export type EvidenceTypeResponse = v.InferOutput<typeof EvidenceTypeResponseSchema>

export const EntityDisputeDefenseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
    ),
    v.metadata({ examples: ['dispute-defense'], readOnly: true }),
  ),
  id: v.pipe(DisputeDefenseTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: v.pipe(DefenseSubmitterSchema, v.metadata({ readOnly: true })),
  status: v.pipe(DefenseStatusSchema, v.metadata({ readOnly: true })),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
      v.description('Additional information provided with the defense.'),
      v.metadata({ examples: ['Customer received the product and used it for several weeks'] }),
    ),
  ),
  evidence: v.pipe(
    v.pipe(
      v.array(
        v.object({
          fileId: v.intersect([
            FileTokenSchema,
            v.pipe(v.any(), v.description('The ID of the uploaded file.')),
          ]),
          description: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
              v.description('Description of the evidence.'),
              v.metadata({ examples: ['Shipping confirmation'] }),
            ),
          ),
          type: EvidenceTypeResponseSchema,
        }),
      ),
      v.maxLength(50),
    ),
    v.description('Evidence files attached to the defense. A defense can contain up to 50 items.'),
    v.metadata({
      examples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    v.description(
      'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntityDisputeDefense = v.InferOutput<typeof EntityDisputeDefenseSchema>

export const CreateDefenseRequestSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
      v.description('Additional information about the defense.'),
      v.metadata({ examples: ['Customer received the product and used it before disputing.'] }),
    ),
  ),
  evidence: v.pipe(
    v.pipe(
      v.array(
        v.object({
          fileId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The ID of an uploaded evidence file.'),
            v.metadata({ examples: ['file_1A2B3C4D5E'] }),
          ),
          description: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
              v.description('A short description of the evidence.'),
              v.metadata({ examples: ['Shipping confirmation'] }),
            ),
          ),
          type: EvidenceTypeSchema,
        }),
      ),
      v.maxLength(50),
    ),
    v.metadata({
      examples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
  ),
})

export type CreateDefenseRequest = v.InferOutput<typeof CreateDefenseRequestSchema>

export const ConnectRouteTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^crt_.+$/)),
  v.metadata({ examples: ['crt_dyARQ3JzCgtPDhU2Pbq3J'] }),
)

export type ConnectRouteToken = v.InferOutput<typeof ConnectRouteTokenSchema>

export const EntityRouteSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      ),
      v.metadata({ examples: ['route'], readOnly: true }),
    ),
    id: v.pipe(
      ConnectRouteTokenSchema,
      v.description(
        'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the route.\nThat amount that will be routed to the specified destination.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The description of the route. This description is shown in the reports.'),
      v.metadata({ examples: ['Payment for Order #12345'] }),
    ),
    destination: v.pipe(
      v.object({
        type: RouteDestinationTypeResponseSchema,
        organizationId: v.pipe(
          OrganizationTokenSchema,
          v.description(
            'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
          ),
        ),
      }),
      v.description('The destination of the route.'),
    ),
    testmode: TestmodeCreateSchema,
    createdAt: CreatedAtSchema,
    _links: v.pipe(
      v.object({ self: UrlSchema, documentation: UrlSchema, payment: UrlSchema }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityRoute = v.InferOutput<typeof EntityRouteSchema>

export const RouteGetResponseSchema = v.intersect([
  EntityRouteSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type RouteGetResponse = v.InferOutput<typeof RouteGetResponseSchema>

export const RouteCreateRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(AmountSchema, v.description('The amount to be routed.')),
    destination: v.pipe(
      v.object({
        type: RouteDestinationTypeSchema,
        organizationId: v.pipe(
          OrganizationTokenSchema,
          v.description(
            'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
          ),
        ),
      }),
      v.description('The destination of the route.'),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Description shown in reports.'),
        v.metadata({ examples: ['Payment for Order #12345'] }),
      ),
    ),
  }),
  v.description('Payload to create a new delayed route for a payment.'),
)

export type RouteCreateRequest = v.InferOutput<typeof RouteCreateRequestSchema>

export const RouteCreateResponseSchema = v.intersect([
  EntityRouteSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['resource', 'id', 'paymentId', 'amount', 'destination', 'createdAt', '_links'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type RouteCreateResponse = v.InferOutput<typeof RouteCreateResponseSchema>

export const EntityCustomerSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      ),
      v.metadata({ examples: ['customer'], readOnly: true }),
    ),
    id: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The full name of the customer.'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['example@email.com'] }),
    ),
    locale: v.pipe(
      v.nullable(LocaleResponseSchema),
      v.description(
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
      ),
    ),
    metadata: MetadataSchema,
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
            ),
          ),
        ),
        mandates: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
            ),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityCustomer = v.InferOutput<typeof EntityCustomerSchema>

export const EntityCustomerResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      ),
      v.metadata({ examples: ['customer'], readOnly: true }),
    ),
    id: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The full name of the customer.'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['example@email.com'] }),
    ),
    locale: v.pipe(
      v.nullable(LocaleResponseSchema),
      v.description(
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
      ),
    ),
    metadata: MetadataSchema,
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
            ),
          ),
        ),
        mandates: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
            ),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityCustomerResponse = v.InferOutput<typeof EntityCustomerResponseSchema>

export const CustomerResponseSchema = v.intersect([
  EntityCustomerResponseSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type CustomerResponse = v.InferOutput<typeof CustomerResponseSchema>

export const MandateScopesSchema = v.pipe(
  v.picklist(['customer-present', 'customer-not-present']),
  v.description(
    'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
  ),
  v.metadata({ examples: ['customer-present'] }),
)

export type MandateScopes = v.InferOutput<typeof MandateScopesSchema>

export const MandateMethodSchema = v.pipe(
  v.picklist(['creditcard', 'directdebit', 'paypal']),
  v.description(
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  ),
  v.metadata({ examples: ['directdebit'] }),
)

export type MandateMethod = v.InferOutput<typeof MandateMethodSchema>

export const MandateDetailsCardLabelSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    "The card's label. Available for card mandates, if the card label could be detected.",
  ),
  v.metadata({ examples: ['Visa'] }),
)

export type MandateDetailsCardLabel = v.InferOutput<typeof MandateDetailsCardLabelSchema>

export const MandateStatusSchema = v.pipe(
  v.picklist(['valid', 'pending', 'invalid']),
  v.description(
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  ),
  v.metadata({ examples: ['valid'] }),
)

export type MandateStatus = v.InferOutput<typeof MandateStatusSchema>

export const EntityMandateSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      ),
      v.metadata({ examples: ['mandate'], readOnly: true }),
    ),
    id: v.pipe(
      MandateTokenSchema,
      v.description(
        'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
      ),
    ),
    mode: ModeSchema,
    method: MandateMethodSchema,
    consumerName: v.pipe(
      v.string(),
      v.description("The customer's name."),
      v.metadata({ examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's IBAN. Required for SEPA Direct Debit mandates."),
      v.metadata({ examples: ['NL55INGB0000000000'], writeOnly: true }),
    ),
    consumerBic: v.pipe(
      v.nullable(v.string()),
      v.description("The BIC of the customer's bank."),
      v.metadata({ examples: ['BANKBIC'], writeOnly: true }),
    ),
    consumerEmail: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's email address. Required for PayPal mandates."),
      v.metadata({ examples: ['example@email.com'], writeOnly: true }),
    ),
    details: v.pipe(
      v.partial(
        v.object({
          consumerName: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['John Doe'] }),
          ),
          consumerAccount: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['NL55INGB0000000000'] }),
          ),
          consumerBic: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            ),
            v.metadata({ examples: ['BANKBIC'] }),
          ),
          cardHolder: v.pipe(
            v.nullable(v.string()),
            v.description("The card holder's name. Available for card mandates."),
            v.metadata({ examples: ['John Doe'] }),
          ),
          cardNumber: v.pipe(
            v.nullable(v.string()),
            v.description('The last four digits of the card number. Available for card mandates.'),
            v.metadata({ examples: [3240] }),
          ),
          cardExpiryDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
          cardLabel: MandateDetailsCardLabelSchema,
          cardFingerprint: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            ),
            v.metadata({ examples: ['d3290e932k02f'] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    signatureDate: v.pipe(
      v.nullable(v.string()),
      v.description('The date when the mandate was signed in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2025-01-01'] }),
    ),
    mandateReference: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      ),
      v.metadata({ examples: ['ID-1023892'] }),
    ),
    paypalBillingAgreementId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      ),
      v.metadata({ examples: ['B-12A34567B8901234CD'], writeOnly: true }),
    ),
    payPalVaultId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      ),
      v.metadata({ examples: ['8kk8451t'], writeOnly: true }),
    ),
    scopes: v.pipe(
      v.nullable(v.array(MandateScopesSchema)),
      v.description(
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(MandateStatusSchema, v.metadata({ readOnly: true })),
    customerId: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        customer: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityMandate = v.InferOutput<typeof EntityMandateSchema>

export const MandateMethodResponseSchema = v.pipe(
  v.picklist(['creditcard', 'directdebit', 'paypal']),
  v.description(
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  ),
  v.metadata({ examples: ['directdebit'] }),
)

export type MandateMethodResponse = v.InferOutput<typeof MandateMethodResponseSchema>

export const MandateDetailsCardLabelResponseSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    "The card's label. Available for card mandates, if the card label could be detected.",
  ),
  v.metadata({ examples: ['Visa'] }),
)

export type MandateDetailsCardLabelResponse = v.InferOutput<
  typeof MandateDetailsCardLabelResponseSchema
>

export const MandateScopesResponseSchema = v.pipe(
  v.picklist(['customer-present', 'customer-not-present']),
  v.description(
    'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
  ),
  v.metadata({ examples: ['customer-present'] }),
)

export type MandateScopesResponse = v.InferOutput<typeof MandateScopesResponseSchema>

export const MandateStatusResponseSchema = v.pipe(
  v.picklist(['valid', 'pending', 'invalid']),
  v.description(
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  ),
  v.metadata({ examples: ['valid'] }),
)

export type MandateStatusResponse = v.InferOutput<typeof MandateStatusResponseSchema>

export const EntityMandateResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      ),
      v.metadata({ examples: ['mandate'], readOnly: true }),
    ),
    id: v.pipe(
      MandateTokenSchema,
      v.description(
        'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
      ),
    ),
    mode: ModeSchema,
    method: MandateMethodResponseSchema,
    consumerName: v.pipe(
      v.string(),
      v.description("The customer's name."),
      v.metadata({ examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's IBAN. Required for SEPA Direct Debit mandates."),
      v.metadata({ examples: ['NL55INGB0000000000'], writeOnly: true }),
    ),
    consumerBic: v.pipe(
      v.nullable(v.string()),
      v.description("The BIC of the customer's bank."),
      v.metadata({ examples: ['BANKBIC'], writeOnly: true }),
    ),
    consumerEmail: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's email address. Required for PayPal mandates."),
      v.metadata({ examples: ['example@email.com'], writeOnly: true }),
    ),
    details: v.pipe(
      v.partial(
        v.object({
          consumerName: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['John Doe'] }),
          ),
          consumerAccount: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['NL55INGB0000000000'] }),
          ),
          consumerBic: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            ),
            v.metadata({ examples: ['BANKBIC'] }),
          ),
          cardHolder: v.pipe(
            v.nullable(v.string()),
            v.description("The card holder's name. Available for card mandates."),
            v.metadata({ examples: ['John Doe'] }),
          ),
          cardNumber: v.pipe(
            v.nullable(v.string()),
            v.description('The last four digits of the card number. Available for card mandates.'),
            v.metadata({ examples: [3240] }),
          ),
          cardExpiryDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
          cardLabel: MandateDetailsCardLabelResponseSchema,
          cardFingerprint: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            ),
            v.metadata({ examples: ['d3290e932k02f'] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    signatureDate: v.pipe(
      v.nullable(v.string()),
      v.description('The date when the mandate was signed in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2025-01-01'] }),
    ),
    mandateReference: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      ),
      v.metadata({ examples: ['ID-1023892'] }),
    ),
    paypalBillingAgreementId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      ),
      v.metadata({ examples: ['B-12A34567B8901234CD'], writeOnly: true }),
    ),
    payPalVaultId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      ),
      v.metadata({ examples: ['8kk8451t'], writeOnly: true }),
    ),
    scopes: v.pipe(
      v.nullable(v.array(MandateScopesResponseSchema)),
      v.description(
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(MandateStatusResponseSchema, v.metadata({ readOnly: true })),
    customerId: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        customer: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type EntityMandateResponse = v.InferOutput<typeof EntityMandateResponseSchema>

export const MandateResponseSchema = v.intersect([
  EntityMandateResponseSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type MandateResponse = v.InferOutput<typeof MandateResponseSchema>

export const MandateRequestSchema = v.intersect([
  EntityMandateSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['method', 'consumerName'].every((key) => key in input)),
  ),
])

export type MandateRequest = v.InferOutput<typeof MandateRequestSchema>

export const SubscriptionStatusSchema = v.pipe(
  v.picklist(['pending', 'active', 'canceled', 'suspended', 'completed']),
  v.description(
    "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
  ),
  v.metadata({ examples: ['active'] }),
)

export type SubscriptionStatus = v.InferOutput<typeof SubscriptionStatusSchema>

export const SubscriptionMethodSchema = v.pipe(
  v.nullable(v.picklist(['creditcard', 'directdebit', 'paypal'])),
  v.description(
    "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  ),
  v.metadata({ examples: ['paypal'] }),
)

export type SubscriptionMethod = v.InferOutput<typeof SubscriptionMethodSchema>

export const SubscriptionStatusResponseSchema = v.pipe(
  v.picklist(['pending', 'active', 'canceled', 'suspended', 'completed']),
  v.description(
    "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
  ),
  v.metadata({ examples: ['active'] }),
)

export type SubscriptionStatusResponse = v.InferOutput<typeof SubscriptionStatusResponseSchema>

export const SubscriptionMethodResponseSchema = v.pipe(
  v.nullable(v.picklist(['creditcard', 'directdebit', 'paypal'])),
  v.description(
    "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  ),
  v.metadata({ examples: ['paypal'] }),
)

export type SubscriptionMethodResponse = v.InferOutput<typeof SubscriptionMethodResponseSchema>

export const EntitySubscriptionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
    ),
    v.metadata({ examples: ['subscription'], readOnly: true }),
  ),
  id: v.pipe(
    SubscriptionTokenSchema,
    v.description(
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  status: v.pipe(SubscriptionStatusResponseSchema, v.metadata({ readOnly: true })),
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
    ),
  ),
  times: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      ),
      v.metadata({ examples: [6] }),
    ),
  ),
  timesRemaining: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of payments left for the subscription.'),
      v.metadata({ examples: [5], readOnly: true }),
    ),
  ),
  interval: v.pipe(
    v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
    v.description(
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
    v.metadata({ examples: ['2 days'] }),
  ),
  startDate: v.pipe(
    v.string(),
    v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
    v.metadata({ examples: ['2025-01-01'] }),
  ),
  nextPaymentDate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      ),
      v.metadata({ examples: ['2025-01-01'], readOnly: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      ),
      v.metadata({ examples: ['Subscription of streaming channel'] }),
    ),
  ),
  method: v.optional(SubscriptionMethodResponseSchema),
  applicationFee: v.optional(
    v.pipe(
      v.object({
        amount: AmountSchema,
        description: v.pipe(v.string(), v.metadata({ examples: ['Platform fee'] })),
      }),
      v.description(
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      MetadataSchema,
      v.description(
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
      ),
    ),
  ),
  webhookUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      ),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
  ),
  customerId: v.pipe(
    CustomerTokenSchema,
    v.description('The customer this subscription belongs to.'),
    v.metadata({ readOnly: true }),
  ),
  mandateId: v.optional(
    v.pipe(
      v.nullable(MandateTokenSchema),
      v.description('The mandate used for this subscription, if any.'),
    ),
  ),
  createdAt: CreatedAtSchema,
  canceledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      ),
      v.metadata({ examples: ['2025-01-01T13:10:19+00:00'], readOnly: true }),
    ),
  ),
  profileId: v.optional(
    v.pipe(
      v.pipe(
        ProfileTokenSchema,
        v.description(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
        ),
      ),
      v.metadata({ writeOnly: true }),
    ),
  ),
  testmode: v.optional(TestmodeCreateSchema),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      customer: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
        ),
      ),
      mandate: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
          ),
        ),
      ),
      profile: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
        ),
      ),
      payments: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
          ),
        ),
      ),
      documentation: UrlSchema,
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EntitySubscription = v.InferOutput<typeof EntitySubscriptionSchema>

export const SubscriptionResponseSchema = v.intersect([
  EntitySubscriptionSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type SubscriptionResponse = v.InferOutput<typeof SubscriptionResponseSchema>

export const SubscriptionRequestSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      ),
      v.metadata({ examples: ['subscription'], readOnly: true }),
    ),
    id: v.pipe(
      SubscriptionTokenSchema,
      v.description(
        'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    status: v.pipe(SubscriptionStatusSchema, v.metadata({ readOnly: true })),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
      ),
    ),
    times: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      ),
      v.metadata({ examples: [6] }),
    ),
    timesRemaining: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of payments left for the subscription.'),
      v.metadata({ examples: [5], readOnly: true }),
    ),
    interval: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
      v.description(
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      ),
      v.metadata({ examples: ['2 days'] }),
    ),
    startDate: v.pipe(
      v.string(),
      v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2025-01-01'] }),
    ),
    nextPaymentDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      ),
      v.metadata({ examples: ['2025-01-01'], readOnly: true }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      ),
      v.metadata({ examples: ['Subscription of streaming channel'] }),
    ),
    method: SubscriptionMethodSchema,
    applicationFee: v.pipe(
      v.object({
        amount: AmountSchema,
        description: v.pipe(v.string(), v.metadata({ examples: ['Platform fee'] })),
      }),
      v.description(
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      ),
    ),
    metadata: v.pipe(
      MetadataSchema,
      v.description(
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
      ),
    ),
    webhookUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      ),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    customerId: v.pipe(
      CustomerTokenSchema,
      v.description('The customer this subscription belongs to.'),
      v.metadata({ readOnly: true }),
    ),
    mandateId: v.pipe(
      v.nullable(MandateTokenSchema),
      v.description('The mandate used for this subscription, if any.'),
    ),
    createdAt: CreatedAtSchema,
    canceledAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      ),
      v.metadata({ examples: ['2025-01-01T13:10:19+00:00'], readOnly: true }),
    ),
    profileId: v.pipe(
      v.pipe(
        ProfileTokenSchema,
        v.description(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
        ),
      ),
      v.metadata({ writeOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        customer: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [customer](get-customer) this subscription was created for.',
          ),
        ),
        mandate: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
            ),
          ),
        ),
        profile: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [profile](get-profile) this subscription was created for.',
          ),
        ),
        payments: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
            ),
          ),
        ),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const SalesInvoiceStatusSchema = v.pipe(
  v.picklist(['draft', 'issued', 'paid']),
  v.description(
    'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
  ),
  v.metadata({ examples: ['draft'] }),
)

export type SalesInvoiceStatus = v.InferOutput<typeof SalesInvoiceStatusSchema>

export const SalesInvoiceRequestSchema = v.intersect([
  EntitySalesInvoiceSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['status', 'recipientIdentifier', 'recipient', 'lines'].every((key) => key in input),
    ),
  ),
  v.partial(
    v.object({
      status: SalesInvoiceStatusSchema,
      paymentDetails: v.pipe(
        SalesInvoicePaymentDetailsSchema,
        v.description(
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
        ),
      ),
    }),
  ),
])

export type SalesInvoiceRequest = v.InferOutput<typeof SalesInvoiceRequestSchema>

export const DeleteValuesSalesInvoiceSchema = v.partial(v.object({ testmode: TestmodeSchema }))

export type DeleteValuesSalesInvoice = v.InferOutput<typeof DeleteValuesSalesInvoiceSchema>

export const SalesInvoiceStatusUpdateSchema = v.pipe(
  v.picklist(['draft', 'issued', 'paid', 'cancelled', 'payment-reversed']),
  v.description(
    'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
  ),
  v.metadata({ examples: ['draft'] }),
)

export type SalesInvoiceStatusUpdate = v.InferOutput<typeof SalesInvoiceStatusUpdateSchema>

export const UpdateValuesSalesInvoiceSchema = v.partial(
  v.object({
    testmode: TestmodeSchema,
    status: v.pipe(
      SalesInvoiceStatusUpdateSchema,
      v.description(
        'The status for the invoice to end up in.\n\nDependent parameters: `paymentDetails` for `paid`, `emailDetails` for `issued` and `paid`.\n\nTo cancel a `paid` invoice, first set the status to `payment-reversed`, then set it to `cancelled`.',
      ),
    ),
    memo: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      ),
      v.metadata({ examples: ['An updated memo!'] }),
    ),
    paymentTerm: SalesInvoicePaymentTermSchema,
    paymentDetails: v.pipe(
      SalesInvoicePaymentDetailsSchema,
      v.description(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
    ),
    emailDetails: v.pipe(
      SalesInvoiceEmailDetailsSchema,
      v.description(
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
      ),
    ),
    recipientIdentifier: v.pipe(
      v.string(),
      v.description(
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      ),
      v.metadata({ examples: ['customer-xyz-0123'] }),
    ),
    recipient: v.pipe(
      SalesInvoiceRecipientSchema,
      v.description(
        'The recipient object should contain all the information relevant to create an invoice for an intended\nrecipient. This data will be stored, updated, and re-used as appropriate, based on the `recipientIdentifier`.',
      ),
    ),
    lines: v.pipe(
      v.nullable(v.array(SalesInvoiceLineItemSchema)),
      v.description(
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      ),
    ),
    discount: v.pipe(
      SalesInvoiceDiscountSchema,
      v.description(
        'The discount to be applied to the entire invoice, possibly on top of the line item discounts.',
      ),
    ),
    isEInvoice: v.pipe(
      v.boolean(),
      v.description(
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type UpdateValuesSalesInvoice = v.InferOutput<typeof UpdateValuesSalesInvoiceSchema>

export const AccountCurrencySchema = v.pipe(
  v.literal('EUR'),
  v.description(
    "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
  ),
  v.metadata({ examples: ['EUR'] }),
)

export type AccountCurrency = v.InferOutput<typeof AccountCurrencySchema>

export const TransactionTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
  ),
  v.metadata({ examples: ['bank-transfer'], readOnly: true }),
)

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const CounterpartySchema = v.pipe(
  v.partial(
    v.object({
      identifier: v.pipe(
        v.string(),
        v.description('The account identifier (e.g. IBAN) of the counterparty.'),
        v.metadata({ examples: ['NL02ABNA0123456789'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the counterparty.'),
        v.metadata({ examples: ['Beneficiary Name'] }),
      ),
    }),
  ),
  v.description(
    'The counterparty involved in the transaction, including their name and account identifier.',
  ),
)

export type Counterparty = v.InferOutput<typeof CounterpartySchema>

export const AfterBalanceSchema = v.pipe(
  v.object({
    total: v.pipe(
      AmountSchema,
      v.description('The total balance of the business account after this transaction.'),
    ),
  }),
  v.description('The balance of the business account after this transaction was processed.'),
)

export type AfterBalance = v.InferOutput<typeof AfterBalanceSchema>

export const EntityTransactionSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
      ),
      v.metadata({ examples: ['business-account-transaction'], readOnly: true }),
    ),
    id: v.pipe(
      BusinessAccountTransactionTokenSchema,
      v.description(
        'The identifier uniquely referring to this transaction. Mollie assigns this identifier at transaction creation\ntime.',
      ),
      v.metadata({ readOnly: true }),
    ),
    businessAccountId: v.pipe(
      BusinessAccountTokenSchema,
      v.description('The identifier of the business account this transaction belongs to.'),
      v.metadata({ readOnly: true }),
    ),
    creditDebitIndicator: CreditDebitIndicatorSchema,
    type: TransactionTypeSchema,
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction, e.g. `{"currency":"EUR", "value":"100.00"}`.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A short description of the transaction.'),
      v.metadata({ examples: ['Payment for services'] }),
    ),
    counterparty: v.pipe(
      CounterpartySchema,
      v.description('The counterparty involved in this transaction.'),
    ),
    afterBalance: v.pipe(
      AfterBalanceSchema,
      v.description('The balance of the business account after this transaction was processed.'),
    ),
    processedAt: v.pipe(
      v.nullable(v.string()),
      v.description('The date and time when the transaction was processed, in ISO 8601 format.'),
      v.metadata({ examples: ['2025-02-26T08:00:00+00:00'], readOnly: true }),
    ),
    mode: ModeSchema,
    createdAt: CreatedAtSchema,
  }),
)

export type EntityTransaction = v.InferOutput<typeof EntityTransactionSchema>

export const TransactionResponseSchema = v.intersect([
  EntityTransactionSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type TransactionResponse = v.InferOutput<typeof TransactionResponseSchema>

export const TransferRequestSchema = v.intersect([
  EntityTransferSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['debtorIban', 'creditor', 'amount', 'transferScheme'].every((key) => key in input),
    ),
  ),
])

export type TransferRequest = v.InferOutput<typeof TransferRequestSchema>

export const AccountNumberFormatSchema = v.pipe(
  v.literal('iban'),
  v.description('The format of the account number.'),
  v.metadata({ examples: ['iban'] }),
)

export type AccountNumberFormat = v.InferOutput<typeof AccountNumberFormatSchema>

export const CreditorBankAccountSchema = v.pipe(
  v.object({
    accountHolderName: v.pipe(
      v.string(),
      v.description('The full name of the creditor account holder to verify against bank records.'),
      v.metadata({ examples: ['Jan Jansen'] }),
    ),
    format: v.pipe(
      AccountNumberFormatSchema,
      v.description('The format of the bank account details provided.'),
    ),
    accountNumber: v.pipe(
      v.string(),
      v.description('The bank account details of the creditor.'),
      v.metadata({ examples: ['NL02ABNA0123456789'] }),
    ),
  }),
  v.description('The bank account details of the creditor (recipient) for Verification of Payee.'),
)

export type CreditorBankAccount = v.InferOutput<typeof CreditorBankAccountSchema>

export const VerificationOfPayeeRequestSchema = v.pipe(
  v.object({
    creditorBankAccount: v.pipe(
      CreditorBankAccountSchema,
      v.description('The bank account details of the creditor (recipient) to verify.'),
    ),
    testmode: v.optional(TestmodeCreateSchema),
  }),
  v.description(
    'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
  ),
)

export type VerificationOfPayeeRequest = v.InferOutput<typeof VerificationOfPayeeRequestSchema>

export const VerificationResultSchema = v.pipe(
  v.picklist(['match', 'no-match', 'close-match', 'not-available']),
  v.description('The result of the Verification of Payee check.'),
  v.metadata({ examples: ['matched'], readOnly: true }),
)

export type VerificationResult = v.InferOutput<typeof VerificationResultSchema>

export const AccountNumberFormatResponseSchema = v.pipe(
  v.literal('iban'),
  v.description('The format of the account number.'),
  v.metadata({ examples: ['iban'] }),
)

export type AccountNumberFormatResponse = v.InferOutput<typeof AccountNumberFormatResponseSchema>

export const CreditorBankAccountResponseSchema = v.pipe(
  v.object({
    accountHolderName: v.pipe(
      v.string(),
      v.description('The full name of the creditor account holder to verify against bank records.'),
      v.metadata({ examples: ['Jan Jansen'] }),
    ),
    format: v.pipe(
      AccountNumberFormatResponseSchema,
      v.description('The format of the bank account details provided.'),
    ),
    accountNumber: v.pipe(
      v.string(),
      v.description('The bank account details of the creditor.'),
      v.metadata({ examples: ['NL02ABNA0123456789'] }),
    ),
  }),
  v.description('The bank account details of the creditor (recipient) for Verification of Payee.'),
)

export type CreditorBankAccountResponse = v.InferOutput<typeof CreditorBankAccountResponseSchema>

export const VerificationOfPayeeResponseSchema = v.pipe(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
      ),
      v.metadata({ examples: ['business-account-payee-verification'], readOnly: true }),
    ),
    mode: ModeSchema,
    creditorBankAccount: v.pipe(
      CreditorBankAccountResponseSchema,
      v.description('The bank account details of the creditor that were verified.'),
    ),
    verificationResult: v.object({
      outcome: VerificationResultSchema,
      accountHolderName: v.optional(
        v.pipe(
          v.string(),
          v.description('The corrected name if the verification result is `close_match`.'),
          v.metadata({ examples: ['Jan Jansen'], readOnly: true }),
        ),
      ),
    }),
    createdAt: CreatedAtSchema,
  }),
  v.description(
    "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
  ),
)

export type VerificationOfPayeeResponse = v.InferOutput<typeof VerificationOfPayeeResponseSchema>

export const CreateDraftTransferRequestSchema = v.intersect([
  EntityDraftTransferSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['debtorIban', 'creditor', 'amount', 'description'].every((key) => key in input),
    ),
  ),
])

export type CreateDraftTransferRequest = v.InferOutput<typeof CreateDraftTransferRequestSchema>

export const PayoutRequestSchema = v.intersect([
  EntityPayoutSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['balanceId'].every((key) => key in input)),
  ),
])

export type PayoutRequest = v.InferOutput<typeof PayoutRequestSchema>

export const ListEntityBalanceSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
    ),
    v.metadata({ examples: ['balance'], readOnly: true }),
  ),
  id: v.pipe(
    BalanceTokenSchema,
    v.description('The identifier uniquely referring to this balance.'),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: v.pipe(
    CurrenciesSchema,
    v.description("The balance's ISO 4217 currency code."),
    v.metadata({ readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'The description or name of the balance. Can be used to denote the purpose of the balance.',
    ),
    v.metadata({ examples: ['Balance description'], readOnly: true }),
  ),
  status: v.pipe(BalanceStatusSchema, v.metadata({ readOnly: true })),
  transferFrequency: v.optional(
    v.pipe(BalanceTransferFrequencySchema, v.metadata({ readOnly: true })),
  ),
  transferThreshold: v.optional(
    v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
  ),
  transferReference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The transfer reference set to be included in all the transfers for this balance.',
      ),
      v.metadata({ examples: ['RF12-3456-7890-1234'], readOnly: true }),
    ),
  ),
  transferDestination: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            type: BalanceTransferDestinationTypeSchema,
            bankAccount: v.pipe(
              v.string(),
              v.description(
                'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
              ),
              v.metadata({ examples: [123456] }),
            ),
            beneficiaryName: v.pipe(
              v.string(),
              v.description(
                'The full name of the beneficiary the balance amount is to be transferred to.',
              ),
              v.metadata({ examples: ['John Doe'] }),
            ),
          }),
        ),
      ),
      v.description(
        'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  availableAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  pendingAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema })),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityBalance = v.InferOutput<typeof ListEntityBalanceSchema>

export const ListEntityPaymentSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      ),
      v.metadata({ examples: ['payment'], readOnly: true }),
    ),
    id: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
      ),
      v.metadata({ examples: ['Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
      ),
    ),
    amountRefunded: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountRemaining: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountCaptured: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that is already captured for this payment. Only available when this payment supports captures.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    amountChargedBack: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
          ),
        ),
      ]),
      v.metadata({ readOnly: true }),
    ),
    redirectUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      ),
      v.metadata({ examples: ['https://example.org/redirect'] }),
    ),
    cancelUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      ),
      v.metadata({ examples: ['https://example.org/cancel'] }),
    ),
    webhookUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      ),
      v.metadata({ examples: ['https://example.org/webhooks'] }),
    ),
    lines: v.pipe(
      v.nullable(
        v.array(
          v.intersect([
            PaymentLineItemResponseSchema,
            v.partial(
              v.object({
                recurring: v.pipe(
                  RecurringLineItemSchema,
                  v.description(
                    'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
                  ),
                ),
              }),
            ),
          ]),
        ),
      ),
      v.description(
        'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
      ),
    ),
    billingAddress: v.pipe(
      v.intersect([
        PaymentAddressSchema,
        v.partial(
          v.object({
            organizationName: v.pipe(
              v.any(),
              v.description(
                'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
              ),
            ),
          }),
        ),
      ]),
      v.description(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
      ),
    ),
    shippingAddress: v.pipe(
      PaymentAddressSchema,
      v.description(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
    ),
    locale: v.pipe(
      v.nullable(LocaleResponseSchema),
      v.description(
        'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
      ),
    ),
    countryCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(2))),
      v.description(
        "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
      ),
      v.metadata({ examples: ['BE'], readOnly: true }),
    ),
    method: v.any(),
    issuer: v.pipe(
      v.nullable(v.string()),
      v.description(
        '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
      ),
      v.metadata({ examples: ['ideal_INGBNL2A'], writeOnly: true }),
    ),
    restrictPaymentMethodsToCountry: v.pipe(
      v.nullable(v.string()),
      v.description(
        "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      ),
      v.metadata({ examples: ['NL'] }),
    ),
    metadata: MetadataSchema,
    captureMode: CaptureModeResponseSchema,
    captureDelay: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+ (hours?|days?)$/))),
      v.description(
        "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      ),
      v.metadata({ examples: ['8 hours'] }),
    ),
    captureBefore: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    applicationFee: v.pipe(
      v.nullable(
        v.object({
          amount: v.pipe(
            AmountSchema,
            v.description(
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
            ),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
            v.metadata({ examples: ['Platform fee'] }),
          ),
        }),
      ),
      v.description(
        "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
      ),
    ),
    routing: v.pipe(
      v.nullable(v.array(EntityPaymentRouteResponseSchema)),
      v.description(
        "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      ),
    ),
    sequenceType: v.pipe(
      SequenceTypeResponseSchema,
      v.description(
        "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
      ),
    ),
    subscriptionId: v.pipe(
      v.nullable(SubscriptionTokenSchema),
      v.description(
        'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mandateId: v.pipe(
      v.nullable(MandateTokenSchema),
      v.description(
        "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
      ),
    ),
    customerId: v.pipe(
      v.nullable(CustomerTokenSchema),
      v.description(
        'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
      ),
    ),
    profileId: v.pipe(
      ProfileTokenSchema,
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
      ),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
      ),
      v.metadata({ readOnly: true }),
    ),
    orderId: v.pipe(
      v.nullable(OrderTokenSchema),
      v.description(
        'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(PaymentStatusSchema, v.metadata({ readOnly: true })),
    statusReason: StatusReasonSchema,
    isCancelable: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
      ),
      v.metadata({ examples: [true], readOnly: true }),
    ),
    details: PaymentDetailsSchema,
    createdAt: CreatedAtSchema,
    authorizedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    canceledAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiresAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    expiredAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    failedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
    dueDate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
      ),
      v.metadata({ examples: ['2025-01-01'], writeOnly: true }),
    ),
    storeCredentials: v.pipe(
      v.boolean(),
      v.description(
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      ),
      v.metadata({ examples: [true], writeOnly: true }),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        checkout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
            ),
          ),
        ),
        mobileAppCheckout: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
            ),
          ),
        ),
        changePaymentState: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
            ),
          ),
        ),
        dashboard: v.pipe(
          UrlSchema,
          v.description('Direct link to the payment in the Mollie Dashboard.'),
        ),
        refunds: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
            ),
          ),
        ),
        chargebacks: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
            ),
          ),
        ),
        captures: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
            ),
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
            ),
          ),
        ),
        customer: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [customer](get-customer).')),
        ),
        mandate: v.optional(
          v.pipe(UrlSchema, v.description('The API resource URL of the [mandate](get-mandate).')),
        ),
        subscription: v.optional(
          v.pipe(
            UrlSchema,
            v.description('The API resource URL of the [subscription](get-subscription).'),
          ),
        ),
        order: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
            ),
          ),
        ),
        terminal: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
            ),
          ),
        ),
        payOnline: v.optional(
          v.pipe(
            UrlSchema,
            v.description(
              'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityPayment = v.InferOutput<typeof ListEntityPaymentSchema>

export const ListPaymentResponseSchema = v.intersect([
  ListEntityPaymentSchema,
  v.partial(
    v.object({
      method: v.pipe(
        MethodResponseSchema,
        v.description(
          'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
        ),
      ),
    }),
  ),
])

export type ListPaymentResponse = v.InferOutput<typeof ListPaymentResponseSchema>

export const ListSettlementPaymentResponseSchema = v.intersect([
  ListPaymentResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementPaymentStatusSchema,
      settlementAmount: v.pipe(
        v.intersect([
          AmountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
            ),
          ),
        ]),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListSettlementPaymentResponse = v.InferOutput<
  typeof ListSettlementPaymentResponseSchema
>

export const ListEntityCaptureSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      ),
      v.metadata({ examples: ['capture'], readOnly: true }),
    ),
    id: v.pipe(
      CaptureTokenSchema,
      v.description(
        'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The description of the capture.'),
      v.metadata({ examples: ['Capture for cart #12345'] }),
    ),
    amount: v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount captured. If no amount is provided, the full authorized amount is captured.',
      ),
    ),
    status: v.pipe(CaptureStatusResponseSchema, v.metadata({ readOnly: true })),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    shipmentId: v.pipe(
      v.nullable(ShipmentTokenSchema),
      v.description(
        'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this capture belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
            ),
          ),
        ),
        shipment: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityCapture = v.InferOutput<typeof ListEntityCaptureSchema>

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export type ListCaptureResponse = v.InferOutput<typeof ListCaptureResponseSchema>

export const ListSettlementCaptureResponseSchema = v.intersect([
  ListCaptureResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementCaptureStatusSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount settled to your account for this capture, converted to the currency your account is settled in.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListSettlementCaptureResponse = v.InferOutput<
  typeof ListSettlementCaptureResponseSchema
>

export const ListEntityRefundSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      ),
      v.metadata({ examples: ['refund'], readOnly: true }),
    ),
    id: v.pipe(
      RefundTokenSchema,
      v.description(
        'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'The description of the refund that may be shown to your customer, depending on the payment method used.',
      ),
      v.metadata({ examples: ['Refunding a Chess Board'] }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
      ),
    ),
    metadata: MetadataSchema,
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    settlementId: v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(RefundStatusResponseSchema, v.metadata({ readOnly: true })),
    createdAt: CreatedAtSchema,
    externalReference: v.pipe(
      v.partial(
        v.object({
          type: RefundExternalReferenceTypeResponseSchema,
          id: v.pipe(
            v.string(),
            v.description('Unique reference from the payment provider'),
            v.metadata({ examples: [123456789012345] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    reverseRouting: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
      ),
      v.metadata({ examples: [false], writeOnly: true }),
    ),
    routingReversals: v.pipe(
      v.nullable(
        v.array(
          v.partial(
            v.object({
              amount: v.pipe(AmountSchema, v.description('The amount that will be pulled back.')),
              source: v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      RefundRoutingReversalsSourceTypeResponseSchema,
                      v.metadata({ writeOnly: true }),
                    ),
                    organizationId: v.pipe(
                      OrganizationTokenSchema,
                      v.description(
                        'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
                      ),
                    ),
                  }),
                ),
                v.description('Where the funds will be pulled back from.'),
              ),
            }),
          ),
        ),
      ),
      v.description(
        '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
      ),
    ),
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        payment: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [payment](get-payment) that this refund belongs to.',
          ),
        ),
        settlement: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityRefund = v.InferOutput<typeof ListEntityRefundSchema>

export const ListRefundResponseSchema = ListEntityRefundSchema

export type ListRefundResponse = v.InferOutput<typeof ListRefundResponseSchema>

export const ListSettlementRefundResponseSchema = v.intersect([
  ListRefundResponseSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      status: SettlementRefundStatusSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListSettlementRefundResponse = v.InferOutput<typeof ListSettlementRefundResponseSchema>

export const ListEntityChargebackSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
    ),
    v.metadata({ examples: ['chargeback'], readOnly: true }),
  ),
  id: v.pipe(
    ChargebackTokenSchema,
    v.description('The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.'),
    v.metadata({ readOnly: true }),
  ),
  amount: v.pipe(AmountSchema, v.description('The amount charged back by the customer.')),
  reason: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          code: v.pipe(
            v.string(),
            v.description('Technical code provided by the bank.'),
            v.metadata({ examples: ['AC01'] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('A more detailed human-friendly description.'),
            v.metadata({ examples: ['Account identifier incorrect (i.e. invalid IBAN)'] }),
          ),
        }),
      ),
      v.description(
        'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  paymentId: v.pipe(
    PaymentTokenSchema,
    v.description(
      'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
    ),
    v.metadata({ readOnly: true }),
  ),
  settlementId: v.optional(
    v.pipe(
      v.nullable(SettlementTokenSchema),
      v.description(
        'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  createdAt: CreatedAtSchema,
  reversedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      ),
      v.metadata({ examples: ['2024-03-21T09:13:37+00:00'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      payment: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
        ),
      ),
      settlement: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
          ),
        ),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityChargeback = v.InferOutput<typeof ListEntityChargebackSchema>

export const ListSettlementChargebackResponseSchema = v.intersect([
  ListEntityChargebackSchema,
  v.partial(
    v.object({
      mode: SettlementModeSchema,
      settlementAmount: v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListSettlementChargebackResponse = v.InferOutput<
  typeof ListSettlementChargebackResponseSchema
>

export const ListEntityInvoiceSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
    ),
    v.metadata({ examples: ['invoice'], readOnly: true }),
  ),
  id: v.pipe(InvoiceTokenSchema, v.metadata({ readOnly: true })),
  reference: v.pipe(
    v.string(),
    v.description('The reference number of the invoice. An example value would be: `2024.10000`.'),
    v.metadata({ examples: ['2024.10000'], readOnly: true }),
  ),
  vatNumber: v.pipe(
    v.nullable(v.string()),
    v.description('The VAT number to which the invoice was issued to, if applicable.'),
    v.metadata({ examples: ['NL123456789B01'], readOnly: true }),
  ),
  status: v.pipe(InvoiceStatusSchema, v.metadata({ readOnly: true })),
  netAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(v.any(), v.description('Total amount of the invoice, excluding VAT.')),
    ]),
    v.metadata({ readOnly: true }),
  ),
  vatAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
        ),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  grossAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(v.any(), v.description('Total amount of the invoice, including VAT.')),
    ]),
    v.metadata({ readOnly: true }),
  ),
  lines: v.pipe(
    v.array(
      v.object({
        period: v.pipe(
          v.string(),
          v.description(
            'The administrative period in `YYYY-MM` on which the line should be booked.',
          ),
          v.metadata({ examples: ['2024-01'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Description of the product.'),
          v.metadata({ examples: ['Product #1'] }),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of products invoiced. For example, the number of payments.'),
          v.metadata({ examples: [3] }),
        ),
        vatPercentage: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('VAT percentage rate that applies to this product.'),
          v.metadata({ examples: [21] }),
        ),
        amount: v.pipe(AmountSchema, v.description('Line item amount excluding VAT.')),
      }),
    ),
    v.description('The collection of products which make up the invoice.'),
    v.metadata({ readOnly: true }),
  ),
  issuedAt: v.pipe(
    v.string(),
    v.description('The invoice date in `YYYY-MM-DD` format.'),
    v.metadata({ examples: ['2024-01-15'], readOnly: true }),
  ),
  paidAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
      ),
      v.metadata({ examples: ['2024-01-20'], readOnly: true }),
    ),
  ),
  dueAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2024-01-30'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(
      v.object({
        self: v.pipe(UrlSchema, v.description('URL to the current invoice resource.')),
        pdf: v.pipe(UrlSchema, v.description('URL to a downloadable PDF of the invoice.')),
      }),
    ),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityInvoice = v.InferOutput<typeof ListEntityInvoiceSchema>

export const ListEntityPermissionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
    ),
    v.metadata({ examples: ['permission'], readOnly: true }),
  ),
  id: v.pipe(
    PermissionTokenSchema,
    v.description(
      'The identifier uniquely referring to this permission. Example: `payments.read`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description('A short description of what kind of access the permission enables.'),
    v.metadata({ examples: ['View your payments'], readOnly: true }),
  ),
  granted: v.pipe(
    v.boolean(),
    v.description('Whether this permission is granted to the app by the organization.'),
    v.metadata({ examples: [true], readOnly: true }),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityPermission = v.InferOutput<typeof ListEntityPermissionSchema>

export const ListEntityProfileSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      ),
      v.metadata({ examples: ['profile'], readOnly: true }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'], readOnly: true }),
    ),
    mode: v.pipe(ModeSchema, v.metadata({ examples: ['live'] })),
    name: v.pipe(
      v.string(),
      v.description(
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      ),
      v.metadata({ examples: ['My website name'] }),
    ),
    website: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
      ),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      ),
      v.metadata({ examples: ['test@mollie.com'] }),
    ),
    phone: v.pipe(
      v.string(),
      v.description("The phone number associated with the profile's trade name or brand."),
      v.metadata({ examples: ['+31208202070'] }),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(500)),
      v.description("The products or services offered by the profile's website or application."),
      v.metadata({ examples: ['My website description'] }),
    ),
    countriesOfActivity: v.pipe(
      v.array(v.string()),
      v.description(
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      ),
      v.metadata({ examples: [['NL', 'GB']] }),
    ),
    businessCategory: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      ),
      v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
    ),
    status: v.pipe(ProfileStatusResponseSchema, v.metadata({ readOnly: true })),
    review: v.pipe(
      v.partial(v.object({ status: ProfileReviewStatusResponseSchema })),
      v.description(
        'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
      ),
      v.metadata({ examples: [{ status: 'pending' }], readOnly: true }),
    ),
    createdAt: v.pipe(CreatedAtSchema, v.metadata({ examples: ['2022-01-19T12:30:22+00:00'] })),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          dashboard: v.pipe(
            UrlSchema,
            v.description('Link to the profile in the Mollie dashboard.'),
          ),
          chargebacks: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the chargebacks that belong to this profile.'),
          ),
          methods: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the methods that are enabled for this profile.'),
          ),
          payments: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the payments that belong to this profile.'),
          ),
          refunds: v.pipe(
            UrlSchema,
            v.description('The API resource URL of the refunds that belong to this profile.'),
          ),
          checkoutPreviewUrl: v.pipe(
            UrlSchema,
            v.description(
              'The hosted checkout preview URL. You need to be logged in to access this page.',
            ),
          ),
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({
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
      }),
    ),
  }),
)

export type ListEntityProfile = v.InferOutput<typeof ListEntityProfileSchema>

export const ListProfileResponseSchema = v.intersect([
  ListEntityProfileSchema,
  v.pipe(
    v.looseObject({ businessCategory: v.nullable(BusinessCategorySchema) }),
    v.check((input) =>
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
  ),
])

export type ListProfileResponse = v.InferOutput<typeof ListProfileResponseSchema>

export const ListEntityClientSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
    ),
    v.metadata({ examples: ['client'], readOnly: true }),
  ),
  id: v.pipe(
    OrganizationTokenSchema,
    v.description('The identifier uniquely referring to this client. Example: `org_12345678`.'),
    v.metadata({ readOnly: true }),
  ),
  commission: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The commission count.'),
              v.metadata({ examples: [10] }),
            ),
          }),
        ),
      ),
      v.description('The commission object.'),
    ),
  ),
  organizationCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2023-01-15T13:45:30+00:00'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      organization: v.optional(
        v.pipe(UrlSchema, v.description("The API resource URL of the client's organization.")),
      ),
      onboarding: v.optional(
        v.pipe(UrlSchema, v.description("The API resource URL of the client's onboarding status.")),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityClient = v.InferOutput<typeof ListEntityClientSchema>

export const ListEntityWebhookSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
    ),
    v.metadata({ examples: ['webhook'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The identifier uniquely referring to this subscription.'),
    v.metadata({ examples: ['hook_tNP6fpF9fLJpFWziRcgiH'], readOnly: true }),
  ),
  url: v.pipe(
    v.string(),
    v.description("The subscription's events destination."),
    v.metadata({ examples: ['https://example.com/webhook-endpoint'] }),
  ),
  profileId: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The identifier uniquely referring to the profile that created the subscription.',
    ),
    v.metadata({ examples: ['pfl_YyoaNFjtHc'], readOnly: true }),
  ),
  createdAt: v.pipe(
    v.string(),
    v.description("The subscription's date time of creation."),
    v.metadata({ examples: ['2023-03-15T10:00:00+00:00'], readOnly: true }),
  ),
  name: v.pipe(
    v.string(),
    v.description("The subscription's name."),
    v.metadata({ examples: ['Profile Updates Webhook'] }),
  ),
  eventTypes: v.pipe(
    v.array(WebhookEventTypesResponseSchema),
    v.description('The events types that are subscribed.'),
    v.metadata({ examples: [['profile.create', 'profile.blocked']] }),
  ),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: v.pipe(
    v.object({ self: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityWebhook = v.InferOutput<typeof ListEntityWebhookSchema>

export const ListEntityUnmatchedCreditTransferSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
    ),
    v.metadata({ examples: ['unmatched-credit-transfer'], readOnly: true }),
  ),
  id: v.pipe(
    UnmatchedCreditTransferTokenSchema,
    v.description('The identifier uniquely referring to this unmatched credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  profileId: v.pipe(ProfileTokenSchema, v.metadata({ readOnly: true })),
  amount: AmountSchema,
  source: v.pipe(
    v.object({
      format: v.pipe(
        v.string(),
        v.description('The format of the source account. Currently always `iban`.'),
        v.metadata({ examples: ['iban'] }),
      ),
      accountHolderName: v.pipe(
        v.string(),
        v.description('The name of the account holder who sent the unmatched credit transfer.'),
        v.metadata({ examples: ['Jan Jansen'] }),
      ),
      iban: v.pipe(
        v.string(),
        v.description("The IBAN of the sender's bank account."),
        v.metadata({ examples: ['NL91ABNA0417164300'] }),
      ),
      bic: v.pipe(
        v.string(),
        v.description("The BIC of the sender's bank."),
        v.metadata({ examples: ['ABNANL2A'] }),
      ),
    }),
    v.description('Details about the sender of the credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  remittanceInformation: v.pipe(
    v.partial(
      v.object({
        unstructured: v.pipe(
          v.string(),
          v.description(
            'Unstructured remittance information, such as a free-text payment description.',
          ),
          v.metadata({ examples: [''] }),
        ),
        references: v.pipe(
          v.partial(
            v.object({
              creditorReference: v.pipe(
                v.nullable(v.string()),
                v.description('The creditor reference.'),
                v.metadata({ examples: ['RF33678094651239'] }),
              ),
              endToEndId: v.pipe(
                v.string(),
                v.description('The end-to-end identifier.'),
                v.metadata({ examples: ['NOTPROVIDED'] }),
              ),
            }),
          ),
          v.description('Structured references provided with the unmatched credit transfer.'),
        ),
      }),
    ),
    v.description('Remittance information provided with the unmatched credit transfer.'),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(
    UnmatchedCreditTransferStatusSchema,
    v.description('The status of the unmatched credit transfer.'),
  ),
  createdAt: CreatedAtSchema,
  expiresAt: v.pipe(
    v.string(),
    v.description(
      'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2024-03-22T09:13:37+00:00'], readOnly: true }),
  ),
  paymentIds: v.optional(
    v.pipe(
      v.array(PaymentTokenSchema),
      v.description(
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(
      v.object({
        self: v.pipe(
          v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                  ],
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['application/hal+json'] })),
            }),
          ),
          v.description('The URL to this unmatched credit transfer.'),
        ),
      }),
    ),
    v.description('Links to related resources.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityUnmatchedCreditTransfer = v.InferOutput<
  typeof ListEntityUnmatchedCreditTransferSchema
>

export const ListEntityMethodSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
    ),
    v.metadata({ examples: ['method'], readOnly: true }),
  ),
  id: v.pipe(
    MethodIdSchema,
    v.description(
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    ),
    v.metadata({ examples: ['ideal'], readOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
    ),
    v.metadata({ examples: ['iDeal'], readOnly: true }),
  ),
  minimumAmount: v.pipe(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description('The minimum payment amount required to use this payment method.'),
      ),
    ]),
    v.metadata({ readOnly: true }),
  ),
  maximumAmount: v.pipe(
    AmountNullableSchema,
    v.description(
      'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
    ),
    v.metadata({ readOnly: true }),
  ),
  image: v.pipe(
    v.object({
      size1x: v.pipe(
        v.string(),
        v.description('The URL pointing to an icon of 32 by 24 pixels.'),
        v.metadata({ examples: ['https://...'] }),
      ),
      size2x: v.pipe(
        v.string(),
        v.description('The URL pointing to an icon of 64 by 48 pixels.'),
        v.metadata({ examples: ['https://...'] }),
      ),
      svg: v.pipe(
        v.string(),
        v.description(
          'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        ),
        v.metadata({ examples: ['https://...'] }),
      ),
    }),
    v.description('URLs of images representing the payment method.'),
    v.metadata({ readOnly: true }),
  ),
  status: MethodStatusSchema,
  issuers: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.object({
            resource: v.pipe(v.string(), v.metadata({ examples: ['issuer'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['ideal_ABNANL2A'] })),
            name: v.pipe(
              v.string(),
              v.description('The full name of the issuer.'),
              v.metadata({ examples: ['ING Bank'] }),
            ),
            image: v.pipe(
              v.partial(
                v.object({
                  size1x: v.pipe(
                    v.string(),
                    v.description('The URL pointing to an icon of 32 by 24 pixels.'),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                  size2x: v.pipe(
                    v.string(),
                    v.description('The URL pointing to an icon of 64 by 48 pixels.'),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                  svg: v.pipe(
                    v.string(),
                    v.description(
                      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
                    ),
                    v.metadata({ examples: ['https://...'] }),
                  ),
                }),
              ),
              v.description(
                'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
              ),
            ),
          }),
          v.metadata({ readOnly: true }),
        ),
      ),
      v.description(
        "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
      ),
    ),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityMethod = v.InferOutput<typeof ListEntityMethodSchema>

export const ListEntityMethodAllSchema = v.intersect([
  ListEntityMethodSchema,
  v.partial(
    v.object({
      pricing: v.pipe(
        v.array(
          v.object({
            description: v.pipe(
              v.string(),
              v.description(
                'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
              ),
              v.metadata({ examples: ['The Netherlands'] }),
            ),
            fixed: v.pipe(AmountSchema, v.description('The fixed price charged per payment.')),
            variable: v.pipe(
              v.string(),
              v.description('The variable price charged per payment, as a percentage string.'),
              v.metadata({ examples: [0] }),
            ),
            feeRegion: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
                ),
                v.metadata({ examples: ['other'] }),
              ),
            ),
          }),
        ),
        v.description(
          '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListEntityMethodAll = v.InferOutput<typeof ListEntityMethodAllSchema>

export const ListEntityTerminalSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
    ),
    v.metadata({ examples: ['terminal'], readOnly: true }),
  ),
  id: v.pipe(
    TerminalTokenSchema,
    v.description(
      'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    ),
    v.metadata({ examples: ['Main Terminal'] }),
  ),
  status: v.pipe(TerminalStatusSchema, v.metadata({ readOnly: true })),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The serial number of the terminal. The serial number is provided at terminal creation time.',
    ),
    v.metadata({ examples: ['1234567890'] }),
  ),
  currency: v.pipe(
    v.string(),
    v.description(
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  profileId: v.pipe(
    ProfileTokenSchema,
    v.description(
      'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    ),
  ),
  createdAt: CreatedAtSchema,
  updatedAt: v.pipe(
    v.string(),
    v.description(
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    ),
    v.metadata({ examples: ['2025-03-20T09:13:37+00:00'] }),
  ),
  _links: v.pipe(
    v.object({ self: UrlSchema }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityTerminal = v.InferOutput<typeof ListEntityTerminalSchema>

export const ListEntityDisputeSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
    ),
    v.metadata({ examples: ['dispute'], readOnly: true }),
  ),
  id: v.pipe(DisputeTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp of the latest accepted update to the dispute.'),
    v.metadata({ examples: ['2026-01-15T10:30:00Z'], readOnly: true }),
  ),
  responseDueBefore: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
    ),
    v.metadata({ examples: ['2024-02-12T12:13:35.0Z'], readOnly: true }),
  ),
  reason: v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('The reason code received from the payment method provider.'),
          v.metadata({ examples: ['4855'], readOnly: true }),
        ),
        description: v.pipe(
          v.string(),
          v.description('A human-readable description of the dispute reason.'),
          v.metadata({
            examples: ['Goods or services not provided or not as described'],
            readOnly: true,
          }),
        ),
      }),
    ),
    v.description('Details about the dispute reason.'),
    v.metadata({ readOnly: true }),
  ),
  status: v.pipe(DisputeStatusSchema, v.metadata({ readOnly: true })),
  amount: AmountSchema,
  paymentId: v.pipe(PaymentTokenSchema, v.metadata({ readOnly: true })),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema, payment: UrlSchema, defenses: UrlSchema })),
    v.description(
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityDispute = v.InferOutput<typeof ListEntityDisputeSchema>

export const ListEntityDisputeDefenseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
    ),
    v.metadata({ examples: ['dispute-defense'], readOnly: true }),
  ),
  id: v.pipe(DisputeDefenseTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: v.pipe(DefenseSubmitterSchema, v.metadata({ readOnly: true })),
  status: v.pipe(DefenseStatusSchema, v.metadata({ readOnly: true })),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
      v.description('Additional information provided with the defense.'),
      v.metadata({ examples: ['Customer received the product and used it for several weeks'] }),
    ),
  ),
  evidence: v.pipe(
    v.pipe(
      v.array(
        v.object({
          fileId: v.intersect([
            FileTokenSchema,
            v.pipe(v.any(), v.description('The ID of the uploaded file.')),
          ]),
          description: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
              v.description('Description of the evidence.'),
              v.metadata({ examples: ['Shipping confirmation'] }),
            ),
          ),
          type: EvidenceTypeResponseSchema,
        }),
      ),
      v.maxLength(50),
    ),
    v.description('Evidence files attached to the defense. A defense can contain up to 50 items.'),
    v.metadata({
      examples: [
        [
          {
            fileId: 'file_1A2B3C4D5E',
            description: 'Shipping confirmation',
            type: 'shipping-proof',
          },
        ],
      ],
    }),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema })),
    v.description(
      'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityDisputeDefense = v.InferOutput<typeof ListEntityDisputeDefenseSchema>

export const ListEntityFileSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
    ),
    v.metadata({ examples: ['file'], readOnly: true }),
  ),
  id: v.pipe(FileTokenSchema, v.metadata({ readOnly: true })),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: v.pipe(
    v.string(),
    v.description(
      "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
    ),
    v.metadata({ examples: ['2024-02-12T12:13:35.0Z'], readOnly: true }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('The original filename.'),
    v.metadata({ examples: ['shipping-receipt.pdf'], readOnly: true }),
  ),
  sizeInBytes: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('File size in bytes.'),
    v.metadata({ examples: [8429], readOnly: true }),
  ),
  purpose: v.pipe(FilePurposeResponseSchema, v.metadata({ readOnly: true })),
  profileId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.',
      ),
      v.metadata({ examples: ['pfl_5B8cwPMGnU'], readOnly: true }),
    ),
  ),
  status: v.pipe(FileStatusSchema, v.metadata({ readOnly: true })),
  statusReason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
      ),
      v.metadata({ examples: ['The file has been accepted as valid evidence.'], readOnly: true }),
    ),
  ),
  _links: v.pipe(
    v.partial(v.object({ self: UrlSchema })),
    v.description(
      'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntityFile = v.InferOutput<typeof ListEntityFileSchema>

export const ListEntityRouteSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      ),
      v.metadata({ examples: ['route'], readOnly: true }),
    ),
    id: v.pipe(
      ConnectRouteTokenSchema,
      v.description(
        'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    paymentId: v.pipe(
      PaymentTokenSchema,
      v.description(
        'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
      ),
      v.metadata({ readOnly: true }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The amount of the route.\nThat amount that will be routed to the specified destination.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description('The description of the route. This description is shown in the reports.'),
      v.metadata({ examples: ['Payment for Order #12345'] }),
    ),
    destination: v.pipe(
      v.object({
        type: RouteDestinationTypeResponseSchema,
        organizationId: v.pipe(
          OrganizationTokenSchema,
          v.description(
            'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
          ),
        ),
      }),
      v.description('The destination of the route.'),
    ),
    testmode: TestmodeCreateSchema,
    createdAt: CreatedAtSchema,
    _links: v.pipe(
      v.object({ self: UrlSchema, payment: UrlSchema }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityRoute = v.InferOutput<typeof ListEntityRouteSchema>

export const ListRouteGetResponseSchema = v.intersect([
  ListEntityRouteSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type ListRouteGetResponse = v.InferOutput<typeof ListRouteGetResponseSchema>

export const ListEntityCustomerSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      ),
      v.metadata({ examples: ['customer'], readOnly: true }),
    ),
    id: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The full name of the customer.'),
      v.metadata({ examples: ['John Doe'] }),
    ),
    email: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      ),
      v.metadata({ examples: ['example@email.com'] }),
    ),
    locale: v.pipe(
      v.nullable(LocaleResponseSchema),
      v.description(
        'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
      ),
    ),
    metadata: MetadataSchema,
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
            ),
          ),
        ),
        mandates: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
            ),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(
            UrlNullableSchema,
            v.description(
              'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
            ),
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityCustomer = v.InferOutput<typeof ListEntityCustomerSchema>

export const ListCustomerResponseSchema = v.intersect([
  ListEntityCustomerSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type ListCustomerResponse = v.InferOutput<typeof ListCustomerResponseSchema>

export const ListEntityMandateSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      ),
      v.metadata({ examples: ['mandate'], readOnly: true }),
    ),
    id: v.pipe(
      MandateTokenSchema,
      v.description(
        'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
      ),
    ),
    mode: ModeSchema,
    method: MandateMethodResponseSchema,
    consumerName: v.pipe(
      v.string(),
      v.description("The customer's name."),
      v.metadata({ examples: ['John Doe'], writeOnly: true }),
    ),
    consumerAccount: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's IBAN. Required for SEPA Direct Debit mandates."),
      v.metadata({ examples: ['NL55INGB0000000000'], writeOnly: true }),
    ),
    consumerBic: v.pipe(
      v.nullable(v.string()),
      v.description("The BIC of the customer's bank."),
      v.metadata({ examples: ['BANKBIC'], writeOnly: true }),
    ),
    consumerEmail: v.pipe(
      v.nullable(v.string()),
      v.description("The customer's email address. Required for PayPal mandates."),
      v.metadata({ examples: ['example@email.com'], writeOnly: true }),
    ),
    details: v.pipe(
      v.partial(
        v.object({
          consumerName: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['John Doe'] }),
          ),
          consumerAccount: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            ),
            v.metadata({ examples: ['NL55INGB0000000000'] }),
          ),
          consumerBic: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            ),
            v.metadata({ examples: ['BANKBIC'] }),
          ),
          cardHolder: v.pipe(
            v.nullable(v.string()),
            v.description("The card holder's name. Available for card mandates."),
            v.metadata({ examples: ['John Doe'] }),
          ),
          cardNumber: v.pipe(
            v.nullable(v.string()),
            v.description('The last four digits of the card number. Available for card mandates.'),
            v.metadata({ examples: [3240] }),
          ),
          cardExpiryDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
          cardLabel: MandateDetailsCardLabelResponseSchema,
          cardFingerprint: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            ),
            v.metadata({ examples: ['d3290e932k02f'] }),
          ),
        }),
      ),
      v.metadata({ readOnly: true }),
    ),
    signatureDate: v.pipe(
      v.nullable(v.string()),
      v.description('The date when the mandate was signed in `YYYY-MM-DD` format.'),
      v.metadata({ examples: ['2025-01-01'] }),
    ),
    mandateReference: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      ),
      v.metadata({ examples: ['ID-1023892'] }),
    ),
    paypalBillingAgreementId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
      ),
      v.metadata({ examples: ['B-12A34567B8901234CD'], writeOnly: true }),
    ),
    payPalVaultId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
      ),
      v.metadata({ examples: ['8kk8451t'], writeOnly: true }),
    ),
    scopes: v.pipe(
      v.nullable(v.array(MandateScopesResponseSchema)),
      v.description(
        'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
      ),
      v.metadata({ readOnly: true }),
    ),
    status: v.pipe(MandateStatusResponseSchema, v.metadata({ readOnly: true })),
    customerId: v.pipe(
      CustomerTokenSchema,
      v.description(
        'The identifier referring to the [customer](get-customer) this mandate was linked to.',
      ),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    testmode: TestmodeCreateSchema,
    _links: v.pipe(
      v.object({
        self: UrlSchema,
        customer: v.pipe(
          UrlSchema,
          v.description(
            'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
          ),
        ),
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type ListEntityMandate = v.InferOutput<typeof ListEntityMandateSchema>

export const ListMandateResponseSchema = v.intersect([
  ListEntityMandateSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type ListMandateResponse = v.InferOutput<typeof ListMandateResponseSchema>

export const ListEntitySubscriptionSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
    ),
    v.metadata({ examples: ['subscription'], readOnly: true }),
  ),
  id: v.pipe(
    SubscriptionTokenSchema,
    v.description(
      'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  mode: ModeSchema,
  status: v.pipe(SubscriptionStatusResponseSchema, v.metadata({ readOnly: true })),
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
    ),
  ),
  times: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      ),
      v.metadata({ examples: [6] }),
    ),
  ),
  timesRemaining: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of payments left for the subscription.'),
      v.metadata({ examples: [5], readOnly: true }),
    ),
  ),
  interval: v.pipe(
    v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
    v.description(
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
    v.metadata({ examples: ['2 days'] }),
  ),
  startDate: v.pipe(
    v.string(),
    v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
    v.metadata({ examples: ['2025-01-01'] }),
  ),
  nextPaymentDate: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
      ),
      v.metadata({ examples: ['2025-01-01'], readOnly: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      ),
      v.metadata({ examples: ['Subscription of streaming channel'] }),
    ),
  ),
  method: v.optional(SubscriptionMethodResponseSchema),
  applicationFee: v.optional(
    v.pipe(
      v.object({
        amount: AmountSchema,
        description: v.pipe(v.string(), v.metadata({ examples: ['Platform fee'] })),
      }),
      v.description(
        'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      MetadataSchema,
      v.description(
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
      ),
    ),
  ),
  webhookUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      ),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
  ),
  customerId: v.pipe(
    CustomerTokenSchema,
    v.description('The customer this subscription belongs to.'),
    v.metadata({ readOnly: true }),
  ),
  mandateId: v.optional(
    v.pipe(
      v.nullable(MandateTokenSchema),
      v.description('The mandate used for this subscription, if any.'),
    ),
  ),
  createdAt: CreatedAtSchema,
  canceledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
      ),
      v.metadata({ examples: ['2025-01-01T13:10:19+00:00'], readOnly: true }),
    ),
  ),
  profileId: v.optional(
    v.pipe(
      v.pipe(
        ProfileTokenSchema,
        v.description(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
        ),
      ),
      v.metadata({ writeOnly: true }),
    ),
  ),
  testmode: v.optional(TestmodeCreateSchema),
  _links: v.pipe(
    v.object({
      self: UrlSchema,
      customer: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [customer](get-customer) this subscription was created for.',
        ),
      ),
      mandate: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
          ),
        ),
      ),
      profile: v.pipe(
        UrlSchema,
        v.description(
          'The API resource URL of the [profile](get-profile) this subscription was created for.',
        ),
      ),
      payments: v.optional(
        v.pipe(
          UrlNullableSchema,
          v.description(
            'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
          ),
        ),
      ),
    }),
    v.description(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type ListEntitySubscription = v.InferOutput<typeof ListEntitySubscriptionSchema>

export const ListSubscriptionResponseSchema = v.intersect([
  ListEntitySubscriptionSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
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
  ),
])

export type ListSubscriptionResponse = v.InferOutput<typeof ListSubscriptionResponseSchema>

export const ListEntitySalesInvoiceSchema = v.partial(
  v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      ),
      v.metadata({ examples: ['sales-invoice'], readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      SalesInvoiceTokenSchema,
      v.description(
        'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    mode: ModeSchema,
    testmode: TestmodeCreateSchema,
    invoiceNumber: v.pipe(
      v.nullable(v.string()),
      v.description('When issued, an invoice number will be set for the sales invoice.'),
      v.metadata({ examples: ['INV-0000001'], readOnly: true }),
    ),
    profileId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      ),
      v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['draft'] })),
    eInvoiceStatus: SalesInvoiceEInvoiceStatusSchema,
    vatScheme: SalesInvoiceVatSchemeResponseSchema,
    vatMode: SalesInvoiceVatModeResponseSchema,
    memo: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      ),
      v.metadata({ examples: ['This is a memo!'] }),
    ),
    metadata: v.pipe(
      v.nullable(v.partial(v.looseObject({}))),
      v.description(
        'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
      ),
    ),
    paymentTerm: SalesInvoicePaymentTermResponseSchema,
    paymentDetails: v.pipe(
      v.any(),
      v.description(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
    ),
    emailDetails: v.pipe(
      SalesInvoiceEmailDetailsSchema,
      v.description(
        'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
      ),
    ),
    customerId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['cst_8wmqcHMN4U'] }),
    ),
    mandateId: v.pipe(
      v.string(),
      v.description(
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
      ),
      v.metadata({ examples: ['mdt_pWUnw6pkBN'] }),
    ),
    recipientIdentifier: v.pipe(
      v.string(),
      v.description(
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
      ),
      v.metadata({ examples: ['customer-xyz-0123'] }),
    ),
    recipient: SalesInvoiceRecipientResponseSchema,
    lines: v.pipe(
      v.nullable(v.array(SalesInvoiceLineItemResponseSchema)),
      v.description(
        'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      ),
    ),
    discount: v.pipe(
      SalesInvoiceDiscountResponseSchema,
      v.description(
        'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
      ),
    ),
    isEInvoice: v.pipe(
      v.boolean(),
      v.description(
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
      ),
      v.metadata({ examples: [false] }),
    ),
    amountDue: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The amount that is left to be paid.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    subtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT before discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    totalAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total amount with VAT.'))]),
      v.metadata({ readOnly: true }),
    ),
    totalVatAmount: v.pipe(
      v.intersect([AmountSchema, v.pipe(v.any(), v.description('The total VAT amount.'))]),
      v.metadata({ readOnly: true }),
    ),
    discountedSubtotalAmount: v.pipe(
      v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The total amount without VAT after discounts.')),
      ]),
      v.metadata({ readOnly: true }),
    ),
    createdAt: CreatedAtSchema,
    issuedAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-03T10:47:38+00:00'], readOnly: true }),
    ),
    paidAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-10-04T10:47:38+00:00'], readOnly: true }),
    ),
    dueAt: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      ),
      v.metadata({ examples: ['2024-11-01T10:47:38+00:00'], readOnly: true }),
    ),
    _links: v.pipe(
      v.partial(
        v.object({
          self: UrlSchema,
          invoicePayment: v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
            ),
          ),
          pdfLink: v.pipe(
            v.nullable(UrlSchema),
            v.description('The URL the invoice is available at, if generated.'),
          ),
          next: v.nullable(UrlSchema),
          previous: v.nullable(UrlSchema),
        }),
      ),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ListEntitySalesInvoice = v.InferOutput<typeof ListEntitySalesInvoiceSchema>

export const ListSalesInvoiceResponseSchema = v.intersect([
  ListEntitySalesInvoiceSchema,
  v.partial(
    v.object({
      status: SalesInvoiceStatusResponseSchema,
      paymentDetails: v.pipe(
        v.array(SalesInvoicePaymentDetailsResponseSchema),
        v.description(
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
        ),
      ),
    }),
  ),
])

export type ListSalesInvoiceResponse = v.InferOutput<typeof ListSalesInvoiceResponseSchema>

export const ListBusinessAccountResponseSchema = v.intersect([
  EntityBusinessAccountSchema,
  v.partial(
    v.object({
      _links: v.pipe(
        v.object({
          self: v.pipe(UrlSchema, v.description('The URL to this business account.')),
          documentation: v.pipe(
            UrlSchema,
            v.description('The URL to the business account endpoint documentation.'),
          ),
        }),
        v.description(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
])

export type ListBusinessAccountResponse = v.InferOutput<typeof ListBusinessAccountResponseSchema>

export const ListEntityPayoutSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
    ),
    v.metadata({ examples: ['payout'], readOnly: true }),
  ),
  id: v.pipe(
    v.string(),
    v.description(
      'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
    ),
    v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'], readOnly: true }),
  ),
  balanceId: v.pipe(
    v.string(),
    v.description(
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
    ),
    v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
  ),
  amount: v.optional(
    v.pipe(
      AmountNullableSchema,
      v.description(
        'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('The description that will appear on the bank statement for this payout.'),
      v.metadata({ examples: ['My payout description'] }),
    ),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
      ),
      v.metadata({ examples: ['2024-03-20T09:13:40+00:00'], readOnly: true }),
    ),
  ),
  completedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
      ),
      v.metadata({ examples: ['2024-03-20T14:00:00+00:00'], readOnly: true }),
    ),
  ),
  canceledAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
      ),
      v.metadata({ examples: [null], readOnly: true }),
    ),
  ),
  mode: ModeSchema,
  testmode: v.optional(TestmodeCreateSchema),
  _links: v.optional(
    v.pipe(
      v.object({ self: v.pipe(UrlSchema, v.description('The URL to the current resource.')) }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type ListEntityPayout = v.InferOutput<typeof ListEntityPayoutSchema>

export const BalanceTransferPartyTypeResponseSchema = v.pipe(
  v.literal('organization'),
  v.description('Defines the type of the party. At the moment, only `organization` is supported.'),
  v.metadata({ examples: ['organization'] }),
)

export type BalanceTransferPartyTypeResponse = v.InferOutput<
  typeof BalanceTransferPartyTypeResponseSchema
>

export const EntityBalanceTransferPartyResponseSchema = v.pipe(
  v.object({
    type: BalanceTransferPartyTypeResponseSchema,
    id: v.pipe(
      OrganizationTokenSchema,
      v.description(
        'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
      ),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
      ),
      v.metadata({ examples: ['Invoice fee'] }),
    ),
  }),
  v.description('A party involved in the balance transfer, either the sender or the receiver.'),
)

export type EntityBalanceTransferPartyResponse = v.InferOutput<
  typeof EntityBalanceTransferPartyResponseSchema
>

export const BalanceTransferStatusReasonResponseSchema = v.pipe(
  v.picklist([
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ]),
  v.description("A machine-readable code that indicates the reason for the transfer's status."),
  v.metadata({ examples: ['insufficient_funds'] }),
)

export type BalanceTransferStatusReasonResponse = v.InferOutput<
  typeof BalanceTransferStatusReasonResponseSchema
>

export const BalanceTransferCategoryResponseSchema = v.pipe(
  v.picklist([
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ]),
  v.description(
    'The type of the transfer. Different fees may apply to different types of transfers.',
  ),
  v.metadata({ examples: ['invoice_collection'] }),
)

export type BalanceTransferCategoryResponse = v.InferOutput<
  typeof BalanceTransferCategoryResponseSchema
>

export const EntityBalanceTransferResponseSchema = v.object({
  resource: v.pipe(
    v.string(),
    v.description(
      'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
    ),
    v.metadata({ examples: ['connect-balance-transfer'], readOnly: true }),
  ),
  id: v.pipe(
    ConnectBalanceTransferTokenSchema,
    v.description(
      'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description(
      'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
    ),
  ),
  source: EntityBalanceTransferPartyResponseSchema,
  destination: EntityBalanceTransferPartyResponseSchema,
  description: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description('The transfer description for initiating party.'),
    v.metadata({ examples: ['Invoice fee'] }),
  ),
  status: BalanceTransferStatusSchema,
  statusReason: v.pipe(
    v.object({
      code: BalanceTransferStatusReasonResponseSchema,
      message: v.pipe(
        v.string(),
        v.description('A description of the status reason, localized according to the transfer.'),
        v.metadata({ examples: ['Insufficient funds in the source balance.'] }),
      ),
    }),
    v.description('The reason for the current status of the transfer, if applicable.'),
    v.metadata({ readOnly: true }),
  ),
  category: v.optional(BalanceTransferCategoryResponseSchema),
  metadata: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      ),
      v.metadata({ examples: [{ order_id: 12345, customer_id: 9876 }] }),
    ),
  ),
  createdAt: CreatedAtSchema,
  executedAt: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
      ),
      v.metadata({ examples: ['2024-03-20T09:28:37+00:00'], readOnly: true }),
    ),
  ),
  testmode: v.optional(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})

export type EntityBalanceTransferResponse = v.InferOutput<
  typeof EntityBalanceTransferResponseSchema
>

export const ListFromParamsSchema = v.nullable(v.string())
export const ListLimitParamsSchema = v.pipe(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === 'null' ? null : input)),
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
    ),
  ),
  v.metadata({ examples: [50] }),
)
export const OauthTestmodeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  v.metadata({ examples: [false] }),
)
export const ParentBalanceIdParamsSchema = BalanceTokenSchema
export const ParentReportIdParamsSchema = ReportTokenSchema
export const ParentSettlementIdParamsSchema = SettlementTokenSchema
export const ListSortParamsSchema = SortingSchema
export const ProfileIdParamsSchema = ProfileTokenSchema
export const EmbedParamsSchema = v.nullable(v.string())
export const TestmodeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  v.metadata({ examples: [false] }),
)
export const ParentInvoiceIdParamsSchema = InvoiceTokenSchema
export const ParentPermissionIdParamsSchema = PermissionTokenSchema
export const ParentOrganizationIdParamsSchema = OrganizationTokenSchema
export const ParentProfileIdParamsSchema = ProfileTokenSchema
export const ParentWebhookIdParamsSchema = WebhookTokenSchema
export const ParentWebhookEventIdParamsSchema = WebhookEventTokenSchema
export const ParentConnectBalanceTransferIdParamsSchema = ConnectBalanceTransferTokenSchema
export const IncludeParamsSchema = v.nullable(v.string())
export const ParentPaymentIdParamsSchema = PaymentTokenSchema
export const ParentUnmatchedCreditTransferIdParamsSchema = UnmatchedCreditTransferTokenSchema
export const ParentSessionIdParamsSchema = SessionTokenSchema
export const LocaleParamsSchema = LocaleSchema
export const ParentMethodIdParamsSchema = MethodIdSchema
export const ParentProfileAndMeIdParamsSchema = ProfileTokenSchema
export const ParentMethodWithIssuerIdParamsSchema = MethodIdWithIssuerSchema
export const ParentIssuerIdParamsSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ examples: ['edenred-france-sports'] }),
)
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
export const BalanceIdParamsSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^bal_.+/))),
  v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
)
export const ParentPayoutIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }),
)
export const IdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
)
export const XClientSignatureParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
)
export const XClientSignedAtParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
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
  header: v.object({
    authorization: v.string(),
    'content-type': v.optional(v.string()),
    'idempotency-key': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] })),
    ),
  }),
  json: v.object({
    grant_type: v.pipe(
      OauthGrantTypeSchema,
      v.description(
        'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
        ),
        v.metadata({ examples: ['auth_...'] }),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
        ),
        v.metadata({ examples: ['refresh_...'] }),
      ),
    ),
    redirect_uri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
        ),
        v.metadata({ examples: ['https://example.com/redirect'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description(
          "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
        ),
        v.metadata({ examples: ['access_...'] }),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
        ),
        v.metadata({ examples: ['refresh_...'] }),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
        ),
        v.metadata({ examples: [3600] }),
      ),
      token_type: v.pipe(
        v.string(),
        v.description(
          'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
        ),
        v.metadata({ examples: ['bearer'] }),
      ),
      scope: v.pipe(
        v.string(),
        v.description(
          'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
        ),
        v.metadata({ examples: ['payments.read'] }),
      ),
    }),
  ),
})

export const deleteOauth2TokensHandler = defineHandler({
  header: v.object({
    authorization: v.string(),
    'content-type': v.optional(v.string()),
    'idempotency-key': v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] })),
    ),
  }),
  json: v.object({
    token_type_hint: v.pipe(
      OauthTokenTypeHintSchema,
      v.description('The type of token you want to revoke.'),
    ),
    token: v.pipe(
      v.string(),
      v.description('The token you want to revoke.'),
      v.metadata({ examples: ['access_...'] }),
    ),
  }),
})

export const getV2BalancesHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EUR'] })),
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      balances: v.pipe(
        v.array(ListEntityBalanceSchema),
        v.description(
          'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
        ),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2BalancesBalanceIdHandler = defineHandler({
  param: v.object({ balanceId: BalanceTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityBalanceSchema,
})

export const getV2BalancesPrimaryHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityBalanceSchema,
})

export const getV2BalancesBalanceIdReportHandler = defineHandler({
  param: v.object({ balanceId: BalanceTokenSchema }),
  query: v.object({
    from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
    until: v.pipe(v.string(), v.metadata({ examples: ['2024-02-01'] })),
    grouping: v.optional(BalanceReportGroupingSchema),
    testmode: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityBalanceReportSchema,
})

export const getV2BalancesBalanceIdTransactionsHandler = defineHandler({
  param: v.object({ balanceId: BalanceTokenSchema }),
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      balance_transactions: v.pipe(
        v.array(EntityBalanceTransactionSchema),
        v.description('An array of balance transaction objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ReportsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: CreateReportRequestSchema,
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: v.object({ reportId: ReportTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityReportSchema,
})

export const getV2SettlementsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      balanceId: v.nullable(BalanceTokenSchema),
      year: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2025'] })),
      month: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] })),
      currencies: v.pipe(
        v.nullable(CurrenciesSchema),
        v.metadata({ examples: ['EUR', 'EUR,GBP'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      settlements: v.pipe(
        v.array(EntitySettlementSchema),
        v.description(
          'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
        ),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdHandler = defineHandler({
  param: v.object({ settlementId: SettlementTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntitySettlementSchema,
})

export const getV2SettlementsOpenHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.intersect([
    EntitySettlementBaseSchema,
    v.partial(v.object({ id: OpenSettlementIdSchema, _links: SettlementConvenienceLinksSchema })),
  ]),
})

export const getV2SettlementsNextHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.intersect([
    EntitySettlementBaseSchema,
    v.partial(v.object({ id: NextSettlementIdSchema, _links: SettlementConvenienceLinksSchema })),
  ]),
})

export const getV2SettlementsSettlementIdPaymentsHandler = defineHandler({
  param: v.object({ settlementId: SettlementTokenSchema }),
  query: v.partial(
    v.object({
      from: PaymentTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      profileId: ProfileTokenSchema,
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payments: v.pipe(
          v.array(ListSettlementPaymentResponseSchema),
          v.description('An array of payment objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdCapturesHandler = defineHandler({
  param: v.object({ settlementId: SettlementTokenSchema }),
  query: v.partial(
    v.object({
      from: CaptureTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      captures: v.pipe(
        v.array(ListSettlementCaptureResponseSchema),
        v.description('An array of capture objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdRefundsHandler = defineHandler({
  param: v.object({ settlementId: SettlementTokenSchema }),
  query: v.partial(
    v.object({
      from: RefundTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      refunds: v.pipe(
        v.array(ListSettlementRefundResponseSchema),
        v.description('An array of refund objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2SettlementsSettlementIdChargebacksHandler = defineHandler({
  param: v.object({ settlementId: SettlementTokenSchema }),
  query: v.partial(
    v.object({
      from: ChargebackTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      chargebacks: v.pipe(
        v.array(ListSettlementChargebackResponseSchema),
        v.description('A list of chargeback objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2InvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      reference: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2024.10000'] })),
      year: v.pipe(v.nullable(v.string()), v.metadata({ examples: [2024] })),
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      invoices: v.pipe(
        v.array(ListEntityInvoiceSchema),
        v.description(
          'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
        ),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2InvoicesInvoiceIdHandler = defineHandler({
  param: v.object({ invoiceId: InvoiceTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityInvoiceSchema,
})

export const getV2PermissionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      permissions: v.pipe(
        v.array(ListEntityPermissionSchema),
        v.description('An array of permission objects.'),
      ),
    }),
    _links: v.pipe(
      v.object({
        self: v.pipe(UrlSchema, v.description('The URL to the current set of items.')),
        documentation: UrlSchema,
      }),
      v.description(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
    ),
  }),
})

export const getV2PermissionsPermissionIdHandler = defineHandler({
  param: v.object({ permissionId: PermissionTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityPermissionSchema,
})

export const getV2OrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: OrganizationTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityOrganizationSchema,
})

export const getV2OrganizationsMeHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityOrganizationSchema,
})

export const getV2OrganizationsMePartnerHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    resource: v.pipe(
      v.string(),
      v.description(
        'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
      ),
      v.metadata({ examples: ['partner'], readOnly: true }),
    ),
    partnerType: v.pipe(
      v.nullable(v.picklist(['oauth', 'signuplink', 'useragent'])),
      v.description(
        'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
      ),
      v.metadata({ examples: ['oauth'], readOnly: true }),
    ),
    isCommissionPartner: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the current organization is receiving commissions.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
    ),
    userAgentTokens: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              token: v.pipe(
                v.string(),
                v.description('The unique User-Agent token.'),
                v.metadata({ examples: ['...'] }),
              ),
              startsAt: v.pipe(
                v.string(),
                v.description('The date from which the token is active, in ISO 8601 format.'),
                v.metadata({ examples: ['2024-01-01T00:00:00+00:00'] }),
              ),
              endsAt: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
                ),
                v.metadata({ examples: ['2024-12-31T23:59:59+00:00'] }),
              ),
            }),
          ),
        ),
        v.description(
          'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    partnerContractSignedAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
        ),
        v.metadata({ examples: ['2024-01-15T10:00:00+00:00'], readOnly: true }),
      ),
    ),
    partnerContractUpdateAvailable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether an update to the partner contract is available and requiring the organization's agreement.",
        ),
        v.metadata({ examples: [false], readOnly: true }),
      ),
    ),
    partnerContractExpiresAt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
        ),
        v.metadata({ examples: ['2025-01-15T10:00:00+00:00'], readOnly: true }),
      ),
    ),
    _links: v.optional(
      v.pipe(
        v.partial(
          v.object({
            self: UrlSchema,
            signuplink: v.pipe(
              UrlSchema,
              v.description(
                'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
              ),
            ),
            documentation: UrlSchema,
          }),
        ),
        v.description(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      ),
    ),
  }),
})

export const getV2ProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      profiles: v.pipe(
        v.array(ListProfileResponseSchema),
        v.description('An array of profile objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ProfilesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: ProfileRequestSchema,
  response: ProfileResponseSchema,
})

export const getV2ProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: ProfileTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: ProfileResponseSchema,
})

export const deleteV2ProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: ProfileTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
})

export const patchV2ProfilesProfileIdHandler = defineHandler({
  param: v.object({ profileId: ProfileTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        ),
        v.metadata({ examples: ['My new website name'] }),
      ),
      website: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        ),
        v.metadata({ examples: ['test@mollie.com'] }),
      ),
      phone: v.pipe(
        v.nullable(v.string()),
        v.description("The phone number associated with the profile's trade name or brand."),
        v.metadata({ examples: ['+31208202071'] }),
      ),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        v.description("The products or services offered by the profile's website or application."),
        v.metadata({ examples: ['My website description'] }),
      ),
      countriesOfActivity: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        ),
        v.metadata({ examples: [['NL', 'GB']] }),
      ),
      businessCategory: v.pipe(
        v.nullable(v.string()),
        v.description(
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        ),
        v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
      ),
      mode: v.pipe(
        ModeSchema,
        v.description(
          'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        ),
      ),
    }),
  ),
  response: ProfileResponseSchema,
})

export const getV2ProfilesMeHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: ProfileResponseSchema,
})

export const getV2OnboardingMeHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityOnboardingStatusSchema,
})

export const postV2OnboardingMeHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      organization: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the organization.'),
            v.metadata({ examples: ['Mollie B.V.'] }),
          ),
          address: v.pipe(AddressSchema, v.description('The address of the organization.')),
          registrationNumber: v.pipe(
            v.string(),
            v.description(
              'The registration number of the organization at their local chamber of commerce.',
            ),
            v.metadata({ examples: ['30204462'] }),
          ),
          vatNumber: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
            ),
            v.metadata({ examples: ['NL815839091B01'] }),
          ),
          vatRegulation: OnboardingVatRegulationSchema,
        }),
      ),
      profile: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
            ),
            v.metadata({ examples: ['Mollie'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
            ),
            v.metadata({ examples: ['https://www.mollie.com'] }),
          ),
          email: v.pipe(
            v.string(),
            v.description(
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
            ),
            v.metadata({ examples: ['info@mollie.com'] }),
          ),
          phone: v.pipe(
            v.string(),
            v.description("The phone number associated with the profile's trade name or brand."),
            v.metadata({ examples: ['+31208202070'] }),
          ),
          description: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The products or services offered by the profile's website or application.",
            ),
            v.metadata({ examples: ['Payment service provider'] }),
          ),
          businessCategory: v.pipe(
            v.string(),
            v.description(
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
            ),
            v.metadata({ examples: ['MONEY_SERVICES'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getV2CapabilitiesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items in this result set.'),
      v.metadata({ examples: [2] }),
    ),
    _embedded: v.object({ capabilities: v.array(EntityCapabilitySchema) }),
    _links: v.partial(v.object({ documentation: UrlSchema })),
  }),
})

export const getV2ClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      embed: v.nullable(v.string()),
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      _embedded: v.partial(
        v.object({
          clients: v.pipe(
            v.array(
              v.intersect([
                ListEntityClientSchema,
                v.partial(
                  v.object({
                    _embedded: v.partial(
                      v.object({
                        organization: EntityOrganizationSchema,
                        onboarding: EntityOnboardingStatusSchema,
                        capabilities: v.array(EntityCapabilitySchema),
                      }),
                    ),
                  }),
                ),
              ]),
            ),
            v.description(
              'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
            ),
          ),
        }),
      ),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2ClientsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: OrganizationTokenSchema }),
  query: v.partial(v.object({ embed: v.nullable(v.string()) })),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.intersect([
    EntityClientSchema,
    v.partial(
      v.object({
        _embedded: v.partial(
          v.object({
            organization: EntityOrganizationSchema,
            onboarding: EntityOnboardingStatusSchema,
            capabilities: v.array(EntityCapabilitySchema),
          }),
        ),
      }),
    ),
  ]),
})

export const postV2ClientLinksHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: ClientLinkRequestSchema,
  response: ClientLinkResponseSchema,
})

export const getV2WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      eventTypes: WebhookEventTypesSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      webhooks: v.pipe(v.array(ListEntityWebhookSchema), v.description('A list of webhooks.')),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2WebhooksHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('A name that identifies the webhook.'),
      v.metadata({ examples: ['Webhook #1'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The URL Mollie will send the events to. This URL must be publicly accessible.',
      ),
      v.metadata({ examples: ['https://mollie.com/'] }),
    ),
    eventTypes: v.union([
      v.pipe(
        v.array(WebhookEventTypesSchema),
        v.description(
          "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
        ),
      ),
      WebhookEventTypesSchema,
    ]),
    testmode: v.optional(OauthTestmodeCreateSchema),
  }),
  response: CreateWebhookSchema,
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: WebhookTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityWebhookSchema,
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: WebhookTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: OauthTestmodeSchema })),
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: WebhookTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('A name that identifies the webhook.'),
        v.metadata({ examples: ['Webhook #1'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        ),
        v.metadata({ examples: ['https://mollie.com/'] }),
      ),
      eventTypes: v.union([
        v.pipe(
          v.array(WebhookEventTypesSchema),
          v.description(
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          ),
        ),
        WebhookEventTypesSchema,
      ]),
      testmode: TestmodePatchSchema,
    }),
  ),
  response: EntityWebhookSchema,
})

export const postV2WebhooksWebhookIdPingHandler = defineHandler({
  param: v.object({ webhookId: WebhookTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: OauthTestmodeSchema })),
})

export const getV2EventsWebhookEventIdHandler = defineHandler({
  param: v.object({ webhookEventId: WebhookEventTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityWebhookEventSchema,
})

export const getV2ConnectBalanceTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      connect_balance_transfers: v.pipe(
        v.array(EntityBalanceTransferResponseSchema),
        v.description('A list of Connect balance transfers.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2ConnectBalanceTransfersHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: EntityBalanceTransferSchema,
  response: EntityBalanceTransferResponseSchema,
})

export const getV2ConnectBalanceTransfersBalanceTransferIdHandler = defineHandler({
  param: v.object({ balanceTransferId: ConnectBalanceTransferTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityBalanceTransferResponseSchema,
})

export const getV2PaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: PaymentTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      profileId: ProfileTokenSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payments: v.pipe(
          v.array(ListPaymentResponseSchema),
          v.description('An array of payment objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsHandler = defineHandler({
  query: v.partial(v.object({ include: v.nullable(v.string()) })),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: PaymentRequestSchema,
  response: PaymentResponseSchema,
})

export const getV2PaymentsPaymentIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      include: v.nullable(v.string()),
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: PaymentResponseSchema,
})

export const deleteV2PaymentsPaymentIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeCreateSchema })),
  response: PaymentResponseSchema,
})

export const patchV2PaymentsPaymentIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      description: DescriptionSchema,
      redirectUrl: RedirectUrlSchema,
      cancelUrl: CancelUrlSchema,
      webhookUrl: WebhookUrlSchema,
      metadata: MetadataSchema,
      method: MethodRequestSchema,
      locale: Locale2Schema,
      dueDate: DueDateSchema,
      restrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema,
      testmode: TestmodePatchSchema,
      issuer: IssuerSchema,
      billingAddress: BillingAddressSchema,
      shippingAddress: ShippingAddressSchema,
      billingEmail: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
    }),
  ),
  response: PaymentResponseSchema,
})

export const postV2PaymentsPaymentIdReleaseAuthorizationHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ profileId: ProfileIdSchema, testmode: TestmodeCreateSchema })),
})

export const getV2UnmatchedCreditTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      'unmatched-credit-transfers': v.pipe(
        v.array(ListEntityUnmatchedCreditTransferSchema),
        v.description('An array of unmatched credit transfer objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler = defineHandler({
  param: v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityUnmatchedCreditTransferSchema,
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler = defineHandler({
  param: v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: UnmatchedCreditTransferMatchRequestSchema,
  response: UnmatchedCreditTransferActionResponseSchema,
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler = defineHandler({
  param: v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: UnmatchedCreditTransferActionResponseSchema,
})

export const postV2SessionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: SessionRequestSchema,
  response: SessionResponseSchema,
})

export const getV2SessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: SessionTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: SessionResponseSchema,
})

export const getV2MethodsHandler = defineHandler({
  query: v.partial(
    v.object({
      sequenceType: SequenceTypeSchema,
      locale: LocaleSchema,
      amount: AmountSchema,
      resource: MethodResourceParameterSchema,
      billingCountry: v.pipe(v.string(), v.metadata({ examples: ['DE'] })),
      includeWallets: MethodIncludeWalletsParameterSchema,
      orderLineCategories: LineCategoriesSchema,
      profileId: ProfileTokenSchema,
      include: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of payment method objects in this result set.\nResults are **not** paginated.',
      ),
      v.metadata({ examples: [5] }),
    ),
    _embedded: v.object({
      methods: v.pipe(
        v.array(ListEntityMethodSchema),
        v.description(
          'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
        ),
      ),
    }),
    _links: v.object({ self: UrlSchema, documentation: UrlSchema }),
  }),
})

export const getV2MethodsAllHandler = defineHandler({
  query: v.partial(
    v.object({
      locale: LocaleSchema,
      amount: AmountSchema,
      include: v.nullable(v.string()),
      sequenceType: SequenceTypeSchema,
      profileId: ProfileTokenSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of payment method objects in this result set. Results are **not** paginated.',
      ),
      v.metadata({ examples: [5] }),
    ),
    _embedded: v.object({
      methods: v.pipe(
        v.array(ListEntityMethodAllSchema),
        v.description(
          'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
        ),
      ),
    }),
    _links: v.object({ self: UrlSchema, documentation: UrlSchema }),
  }),
})

export const getV2MethodsMethodIdHandler = defineHandler({
  param: v.object({ methodId: MethodIdSchema }),
  query: v.partial(
    v.object({
      locale: LocaleSchema,
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      profileId: ProfileTokenSchema,
      include: v.nullable(v.string()),
      sequenceType: SequenceTypeSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityMethodGetSchema,
})

export const postV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityMethodGetSchema,
})

export const deleteV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
})

export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: v.object({
    profileId: ProfileTokenSchema,
    methodId: MethodIdWithIssuerSchema,
    issuerId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['edenred-france-sports'] }),
    ),
  }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      contractId: v.pipe(
        v.nullable(v.string()),
        v.description(
          'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
        ),
        v.metadata({ examples: ['ideal'] }),
      ),
    }),
  ),
  response: v.union([GiftcardSchema, VoucherSchema]),
})

export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: v.object({
    profileId: ProfileTokenSchema,
    methodId: MethodIdWithIssuerSchema,
    issuerId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['edenred-france-sports'] }),
    ),
  }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
})

export const getV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      from: RefundTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      refunds: v.pipe(
        v.array(ListRefundResponseSchema),
        v.description('An array of refund objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: RefundRequestSchema,
  response: RefundResponseSchema,
})

export const getV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  query: v.partial(
    v.object({
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: RefundResponseSchema,
})

export const deleteV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
})

export const getV2RefundsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: RefundTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      embed: v.nullable(v.string()),
      profileId: ProfileTokenSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      refunds: v.pipe(
        v.array(ListRefundResponseSchema),
        v.description('An array of refund objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdChargebacksHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      from: ChargebackTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      chargebacks: v.pipe(
        v.array(ListEntityChargebackSchema),
        v.description('A list of chargeback objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdChargebacksChargebackIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
  query: v.partial(
    v.object({
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityChargebackSchema,
})

export const getV2ChargebacksHandler = defineHandler({
  query: v.partial(
    v.object({
      from: ChargebackTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
      sort: SortingSchema,
      profileId: v.nullable(ProfileTokenSchema),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      chargebacks: v.pipe(
        v.array(ListEntityChargebackSchema),
        v.description('A list of chargeback objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const getV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      from: CaptureTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      captures: v.pipe(
        v.array(ListCaptureResponseSchema),
        v.description('An array of capture objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: EntityCaptureSchema,
  response: CaptureResponseSchema,
})

export const getV2PaymentsPaymentIdCapturesCaptureIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema }),
  query: v.partial(
    v.object({
      embed: v.nullable(v.string()),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: CaptureResponseSchema,
})

export const postV2WalletsApplepaySessionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({
    validationUrl: v.pipe(
      v.string(),
      v.description(
        'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
      ),
      v.metadata({
        examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
      }),
    ),
    domain: v.pipe(
      v.string(),
      v.description(
        "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
      ),
      v.metadata({ examples: ['pay.myshop.com'] }),
    ),
    profileId: v.optional(
      v.pipe(
        v.nullable(ProfileTokenSchema),
        v.description(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
        ),
      ),
    ),
  }),
  response: EntitySession2Schema,
})

export const getV2PaymentLinksHandler = defineHandler({
  query: v.partial(
    v.object({
      from: PaymentLinkTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payment_links: v.pipe(
          v.array(PaymentLinkResponseSchema),
          v.description('An array of payment link objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const postV2PaymentLinksHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({
    resource: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        ),
        v.metadata({ examples: ['payment-link'], readOnly: true }),
      ),
    ),
    id: v.optional(
      v.pipe(
        PaymentLinkTokenSchema,
        v.description(
          'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    mode: v.optional(ModeSchema),
    description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
      ),
      v.metadata({ examples: ['Chess Board'] }),
    ),
    amount: v.optional(
      v.pipe(
        AmountNullableSchema,
        v.description(
          'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
        ),
      ),
    ),
    minimumAmount: v.optional(
      v.pipe(
        AmountNullableSchema,
        v.description(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
      ),
    ),
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        ),
        v.metadata({ examples: [false], readOnly: true }),
      ),
    ),
    redirectUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
        ),
        v.metadata({ examples: ['https://webshop.example.org/payment-links/redirect/'] }),
      ),
    ),
    webhookUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
        ),
        v.metadata({ examples: ['https://webshop.example.org/payment-links/webhook/'] }),
      ),
    ),
    lines: v.optional(
      v.pipe(
        v.nullable(v.array(PaymentLineItemSchema)),
        v.description(
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        ),
      ),
    ),
    billingAddress: v.optional(
      v.pipe(
        PaymentAddressSchema,
        v.description(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
      ),
    ),
    shippingAddress: v.optional(
      v.pipe(
        PaymentAddressSchema,
        v.description(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
      ),
    ),
    profileId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        ),
        v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
      ),
    ),
    reusable: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    createdAt: v.optional(CreatedAtSchema),
    paidAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the payment link became paid, in ISO 8601 format.'),
        v.metadata({ examples: ['2025-12-24T11:00:16+00:00'], readOnly: true }),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
        ),
        v.metadata({ examples: ['2025-12-24T11:00:16+00:00'] }),
      ),
    ),
    allowedMethods: v.optional(PaymentLinkMethodsSchema),
    applicationFee: v.optional(
      v.pipe(
        v.object({
          amount: v.pipe(
            AmountSchema,
            v.description(
              "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
            ),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
            v.metadata({ examples: ['Platform fee'] }),
          ),
        }),
        v.description(
          "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        ),
      ),
    ),
    sequenceType: v.optional(
      v.pipe(
        PaymentLinkSequenceTypeSchema,
        v.description(
          'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
        ),
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
        ),
        v.metadata({ examples: ['cst_XimFHuaEzd'] }),
      ),
    ),
    testmode: v.optional(TestmodeCreateSchema),
    _links: v.optional(
      v.pipe(
        v.object({
          self: UrlSchema,
          paymentLink: v.pipe(
            UrlSchema,
            v.description(
              'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
            ),
          ),
        }),
        v.description(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  response: PaymentLinkResponseSchema,
})

export const getV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: v.object({ paymentLinkId: PaymentLinkTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: PaymentLinkResponseSchema,
})

export const deleteV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: v.object({ paymentLinkId: PaymentLinkTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeSchema })),
})

export const patchV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: v.object({ paymentLinkId: PaymentLinkTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
        ),
        v.metadata({ examples: ['Chess Board'] }),
      ),
      minimumAmount: v.pipe(
        AmountSchema,
        v.description(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
        ),
        v.metadata({ examples: [false] }),
      ),
      allowedMethods: PaymentLinkMethodsSchema,
      lines: v.pipe(
        v.nullable(v.array(PaymentLineItemSchema)),
        v.description(
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        ),
      ),
      billingAddress: v.pipe(
        PaymentAddressSchema,
        v.description(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
      ),
      shippingAddress: v.pipe(
        PaymentAddressSchema,
        v.description(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
      ),
      testmode: TestmodePatchSchema,
    }),
  ),
  response: PaymentLinkResponseSchema,
})

export const getV2PaymentLinksPaymentLinkIdPaymentsHandler = defineHandler({
  param: v.object({ paymentLinkId: PaymentLinkTokenSchema }),
  query: v.partial(
    v.object({
      from: PaymentTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payments: v.pipe(
          v.array(ListPaymentResponseSchema),
          v.description('An array of payment objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const getV2TerminalsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: TerminalTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        terminals: v.pipe(
          v.array(ListEntityTerminalSchema),
          v.description('An array of terminal objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const getV2TerminalsTerminalIdHandler = defineHandler({
  param: v.object({ terminalId: TerminalTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityTerminalSchema,
})

export const getV2TerminalsPairingCodesHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      profileId: v.pipe(v.string(), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      _embedded: v.partial(
        v.object({
          'terminal-pairing-codes': v.pipe(
            v.array(v.object({})),
            v.description(
              'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
            ),
          ),
        }),
      ),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2TerminalsPairingCodesHandler = defineHandler({
  query: v.partial(v.object({ include: v.nullable(v.string()) })),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({
    profileId: v.pipe(
      v.string(),
      v.description('The ID of the profile to pair the terminal with.'),
      v.metadata({ examples: ['pfl_jA9bC4DkFj3G'] }),
    ),
  }),
  response: EntityPairingCodeSchema,
})

export const getV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: v.object({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  query: v.partial(v.object({ include: v.nullable(v.string()) })),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityPairingCodeSchema,
})

export const deleteV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: v.object({ pairingCodeId: TerminalPairingCodeTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityPairingCodeSchema,
})

export const getV2PaymentsPaymentIdDisputesHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      from: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      _embedded: v.partial(v.object({ disputes: v.array(EntityDisputeEmbeddedSchema) })),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2DisputesHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [10] }),
      ),
      status: DisputeStatusSchema,
      paymentId: PaymentTokenSchema,
      'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema,
      'sort[updatedAt]': DisputeSortUpdatedAtSchema,
      updatedSince: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.metadata({ examples: ['2026-01-15T10:30:00Z'] }),
      ),
      cursor: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['opaque-cursor-value'] })),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      updatedUntil: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
        ),
        v.metadata({ examples: ['2026-01-15T11:00:00Z'], readOnly: true }),
      ),
      _embedded: v.partial(
        v.object({
          disputes: v.pipe(
            v.array(ListEntityDisputeSchema),
            v.description('An array of dispute objects.'),
          ),
        }),
      ),
      _links: ListLinksSchema,
    }),
  ),
})

export const getV2DisputesDisputeIdHandler = defineHandler({
  param: v.object({ disputeId: DisputeTokenSchema }),
  query: v.partial(
    v.object({
      embed: DisputeEmbedSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityDisputeEmbeddedSchema,
})

export const getV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: v.object({ disputeId: DisputeTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
      from: v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      _embedded: v.partial(
        v.object({
          disputeDefenses: v.pipe(
            v.array(ListEntityDisputeDefenseSchema),
            v.description('An array of dispute defense objects.'),
          ),
        }),
      ),
      _links: ListLinksSchema,
    }),
  ),
})

export const postV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: v.object({ disputeId: DisputeTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: CreateDefenseRequestSchema,
})

export const postV2DisputesDisputeIdResolutionsHandler = defineHandler({
  param: v.object({ disputeId: DisputeTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({ type: ResolutionTypeSchema }),
})

export const getV2DisputesDisputeIdDefensesDefenseIdHandler = defineHandler({
  param: v.object({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityDisputeDefenseSchema,
})

export const getV2FilesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      from: v.nullable(v.string()),
      purpose: FilePurposeSchema,
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      _embedded: v.partial(v.object({ files: v.array(ListEntityFileSchema) })),
      count: ListCountSchema,
      _links: v.partial(v.object({ self: UrlSchema, documentation: UrlSchema })),
    }),
  ),
})

export const postV2FilesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  form: v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
      ),
      v.metadata({ examples: ['shipping-receipt.pdf'] }),
    ),
    purpose: FilePurposeSchema,
    profileId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The identifier referring to the [profile](get-profile) this entity will belong to.',
        ),
        v.metadata({ examples: ['pfl_5B8cwPMGnU'] }),
      ),
    ),
  }),
  response: EntityFileSchema,
})

export const getV2FilesFileIdHandler = defineHandler({
  param: v.object({ fileId: FileTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityFileSchema,
})

export const getV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      routes: v.pipe(
        v.array(ListRouteGetResponseSchema),
        v.description('An array of route objects.'),
      ),
    }),
    _links: v.pipe(
      v.partial(
        v.object({
          self: v.pipe(UrlSchema, v.description('The URL to the current set of items.')),
          documentation: UrlSchema,
        }),
      ),
      v.description(
        'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
      ),
    ),
  }),
})

export const postV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: RouteCreateRequestSchema,
  response: RouteCreateResponseSchema,
})

export const getV2PaymentsPaymentIdRoutesRouteIdHandler = defineHandler({
  param: v.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: RouteGetResponseSchema,
})

export const getV2CustomersHandler = defineHandler({
  query: v.partial(
    v.object({
      from: CustomerTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      customers: v.pipe(
        v.array(ListCustomerResponseSchema),
        v.description('An array of customer objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: EntityCustomerSchema,
  response: CustomerResponseSchema,
})

export const getV2CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: CustomerResponseSchema,
})

export const deleteV2CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeSchema })),
})

export const patchV2CustomersCustomerIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.intersect([EntityCustomerSchema, v.partial(v.object({ testmode: TestmodePatchSchema }))]),
  response: CustomerResponseSchema,
})

export const getV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  query: v.partial(
    v.object({
      from: PaymentTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      profileId: ProfileTokenSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payments: v.pipe(
          v.array(ListPaymentResponseSchema),
          v.description('An array of payment objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: PaymentRequestSchema,
  response: PaymentResponseSchema,
})

export const getV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  query: v.partial(
    v.object({
      from: MandateTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      scopes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(MandateScopesSchema),
      ),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      mandates: v.pipe(
        v.array(ListMandateResponseSchema),
        v.description('An array of mandate objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: MandateRequestSchema,
  response: MandateResponseSchema,
})

export const getV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: MandateResponseSchema,
})

export const deleteV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeSchema })),
})

export const getV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  query: v.partial(
    v.object({
      from: SubscriptionTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        subscriptions: v.pipe(
          v.array(ListSubscriptionResponseSchema),
          v.description('An array of subscription objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const postV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: SubscriptionRequestSchema,
  response: SubscriptionResponseSchema,
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: SubscriptionResponseSchema,
})

export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeSchema })),
  response: SubscriptionResponseSchema,
})

export const patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('Update the amount for future payments of this subscription.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        ),
        v.metadata({ examples: ['Subscription of streaming channel'] }),
      ),
      interval: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
        v.description(
          'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
        ),
        v.metadata({ examples: ['1 months'] }),
      ),
      startDate: v.pipe(
        v.string(),
        v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
        v.metadata({ examples: ['2025-01-01'] }),
      ),
      times: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
        ),
        v.metadata({ examples: [6] }),
      ),
      metadata: v.pipe(
        MetadataSchema,
        v.description(
          'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        ),
      ),
      webhookUrl: v.pipe(
        v.string(),
        v.description(
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
        ),
        v.metadata({ examples: ['https://example.com/webhook'] }),
      ),
      mandateId: v.pipe(
        MandateTokenSchema,
        v.description('The mandate used for this subscription, if any.'),
      ),
      testmode: TestmodePatchSchema,
    }),
  ),
  response: SubscriptionResponseSchema,
})

export const getV2SubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      profileId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        subscriptions: v.pipe(
          v.array(ListSubscriptionResponseSchema),
          v.description('A list of subscription objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler = defineHandler({
  param: v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
  query: v.partial(
    v.object({
      from: PaymentTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      profileId: ProfileTokenSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        payments: v.pipe(
          v.array(ListPaymentResponseSchema),
          v.description('An array of payment objects.'),
        ),
      }),
    ),
    _links: ListLinksSchema,
  }),
})

export const getV2SalesInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.partial(
    v.object({
      count: ListCountSchema,
      _embedded: v.partial(
        v.object({
          invoices: v.pipe(
            v.array(ListSalesInvoiceResponseSchema),
            v.description(
              'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
            ),
          ),
        }),
      ),
      _links: v.pipe(ListLinksSchema, v.metadata({ readOnly: true, writeOnly: false })),
    }),
  ),
})

export const postV2SalesInvoicesHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: SalesInvoiceRequestSchema,
  response: SalesInvoiceResponseSchema,
})

export const getV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: v.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: SalesInvoiceResponseSchema,
})

export const deleteV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: v.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: DeleteValuesSalesInvoiceSchema,
})

export const patchV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: v.object({ salesInvoiceId: SalesInvoiceTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.intersect([
    UpdateValuesSalesInvoiceSchema,
    v.partial(v.object({ testmode: TestmodePatchSchema })),
  ]),
  response: SalesInvoiceResponseSchema,
})

export const getV2BusinessAccountsAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      iban: v.pipe(v.string(), v.metadata({ examples: ['NL95MLLE1234567890'] })),
      from: BusinessAccountTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        businessAccounts: v.pipe(
          v.array(ListBusinessAccountResponseSchema),
          v.description('An array of business account objects.'),
        ),
      }),
    ),
  }),
})

export const postV2BusinessAccountsAccountsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.string(),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
      v.description('The name of the business account, as shown to the account holder.'),
      v.metadata({ examples: ['Main Checking Account'] }),
    ),
    currency: AccountCurrencySchema,
    testmode: v.optional(OauthTestmodeCreateSchema),
  }),
  response: BusinessAccountResponseSchema,
})

export const getV2BusinessAccountsAccountsBusinessAccountIdHandler = defineHandler({
  param: v.object({ businessAccountId: BusinessAccountTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: BusinessAccountResponseSchema,
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler = defineHandler({
  param: v.object({ businessAccountId: BusinessAccountTokenSchema }),
  query: v.partial(
    v.object({
      creditDebitIndicator: CreditDebitIndicatorSchema,
      processedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-02-01T00:00:00+00:00'] }),
      ),
      processedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-02-26T23:59:59+00:00'] }),
      ),
      from: BusinessAccountTransactionTokenSchema,
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.partial(
      v.object({
        transactions: v.pipe(
          v.array(TransactionResponseSchema),
          v.description('An array of transaction objects.'),
        ),
      }),
    ),
  }),
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: v.object({
      businessAccountId: BusinessAccountTokenSchema,
      transactionId: BusinessAccountTransactionTokenSchema,
    }),
    query: v.partial(
      v.object({
        testmode: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    header: v.partial(
      v.object({
        'idempotency-key': v.pipe(
          v.string(),
          v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': v.pipe(
          v.string(),
          v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
        ),
      }),
    ),
    response: TransactionResponseSchema,
  })

export const postV2BusinessAccountsTransfersHandler = defineHandler({
  header: v.object({
    'x-client-signature': v.string(),
    'x-client-signed-at': v.string(),
    'idempotency-key': v.string(),
  }),
  json: TransferRequestSchema,
  response: TransferResponseSchema,
})

export const getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler = defineHandler({
  param: v.object({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: TransferResponseSchema,
})

export const postV2BusinessAccountsPayeeVerificationsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: VerificationOfPayeeRequestSchema,
  response: VerificationOfPayeeResponseSchema,
})

export const getV2BusinessAccountsDraftTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      status: DraftTransferStatusSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      draft_transfers: v.pipe(
        v.array(DraftTransferResponseSchema),
        v.description('An array of draft transfer objects.'),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2BusinessAccountsDraftTransfersHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: CreateDraftTransferRequestSchema,
  response: DraftTransferResponseSchema,
})

export const getV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: v.object({ draftTransferId: DraftTransferTokenSchema }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: DraftTransferResponseSchema,
})

export const deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: v.object({ draftTransferId: DraftTransferTokenSchema }),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: v.partial(v.object({ testmode: TestmodeSchema })),
  response: DraftTransferResponseSchema,
})

export const getV2PayoutsHandler = defineHandler({
  query: v.partial(
    v.object({
      balanceId: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^bal_.+/))),
        v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
      ),
      from: v.nullable(v.string()),
      limit: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
          ),
        ),
        v.metadata({ examples: [50] }),
      ),
      sort: SortingSchema,
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: v.object({
    count: ListCountSchema,
    _embedded: v.object({
      payouts: v.pipe(
        v.array(ListEntityPayoutSchema),
        v.description(
          'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
        ),
      ),
    }),
    _links: ListLinksSchema,
  }),
})

export const postV2PayoutsHandler = defineHandler({
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  json: PayoutRequestSchema,
  response: EntityPayoutResponseSchema,
})

export const getV2PayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
  }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityPayoutResponseSchema,
})

export const deleteV2PayoutsPayoutIdHandler = defineHandler({
  param: v.object({
    payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
  }),
  query: v.partial(
    v.object({
      testmode: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.string(),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
      ),
      'x-client-signature': v.pipe(v.string(), v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] })),
      'x-client-signed-at': v.pipe(v.string(), v.metadata({ examples: ['2025-01-01T12:00:00Z'] })),
    }),
  ),
  response: EntityPayoutResponseSchema,
})
