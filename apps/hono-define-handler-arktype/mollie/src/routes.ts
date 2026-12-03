import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OauthGrantTypeSchema = type("'authorization_code' | 'refresh_token'")

export type OauthGrantType = typeof OauthGrantTypeSchema.infer

export const OauthTokenTypeHintSchema = type("'access_token' | 'refresh_token'")

export type OauthTokenTypeHint = typeof OauthTokenTypeHintSchema.infer

export const ListCountSchema = type('number.integer >= 0 & number.integer <= 250').describe(
  'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
)

export type ListCount = typeof ListCountSchema.infer

export const BalanceTokenSchema = type('string').and(/^bal_.+$/)

export type BalanceToken = typeof BalanceTokenSchema.infer

export const ModeSchema = type("'live' | 'test'").describe(
  'Whether this entity was created in live mode or in test mode.',
)

export type Mode = typeof ModeSchema.infer

export const CreatedAtSchema = type('string').describe(
  "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
)

export type CreatedAt = typeof CreatedAtSchema.infer

export const CurrenciesSchema = type(
  "'EUR' | 'GBP' | 'CHF' | 'DKK' | 'NOK' | 'PLN' | 'SEK' | 'USD' | 'CZK' | 'HUF' | 'AUD' | 'CAD' | 'RON'",
)

export type Currencies = typeof CurrenciesSchema.infer

export const BalanceStatusSchema = type("'active' | 'inactive'").describe(
  'The status of the balance.',
)

export type BalanceStatus = typeof BalanceStatusSchema.infer

export const BalanceTransferFrequencySchema = type(
  "'every-day' | 'daily' | 'every-monday' | 'every-tuesday' | 'every-wednesday' | 'every-thursday' | 'every-friday' | 'monthly' | 'revenue-day' | 'never'",
).describe(
  'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
)

export type BalanceTransferFrequency = typeof BalanceTransferFrequencySchema.infer

export const AmountSchema = type({
  currency: type('string').describe('A three-character ISO 4217 currency code.'),
  value: type('string').describe(
    'A string containing an exact monetary amount in the given currency.',
  ),
}).describe(
  'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
)

export type Amount = typeof AmountSchema.infer

export const BalanceTransferDestinationTypeSchema = type("'bank-account'").describe(
  'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
)

export type BalanceTransferDestinationType = typeof BalanceTransferDestinationTypeSchema.infer

export const UrlSchema = type({
  href: type('string').describe('The actual URL string.'),
  type: type('string').describe('The content type of the page or endpoint the URL points to.'),
}).describe(
  'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
)

export type Url = typeof UrlSchema.infer

export const EntityBalanceSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
  ),
  id: BalanceTokenSchema.describe('The identifier uniquely referring to this balance.'),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.describe("The balance's ISO 4217 currency code."),
  description: type('string').describe(
    'The description or name of the balance. Can be used to denote the purpose of the balance.',
  ),
  status: BalanceStatusSchema,
  'transferFrequency?': BalanceTransferFrequencySchema,
  'transferThreshold?': type(AmountSchema).and(
    type('unknown').describe(
      'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
    ),
  ),
  'transferReference?': type('string | null').describe(
    'The transfer reference set to be included in all the transfers for this balance.',
  ),
  'transferDestination?': type(
    type({
      'type?': BalanceTransferDestinationTypeSchema,
      'bankAccount?': type('string').describe(
        'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
      ),
      'beneficiaryName?': type('string').describe(
        'The full name of the beneficiary the balance amount is to be transferred to.',
      ),
    }),
  )
    .or('null')
    .describe(
      'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
    ),
  availableAmount: type(AmountSchema).and(
    type('unknown').describe(
      'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
    ),
  ),
  pendingAmount: type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
    ),
  ),
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityBalance = typeof EntityBalanceSchema.infer

export const UrlNullableSchema = type(
  type({
    'href?': type('string').describe('The actual URL string.'),
    'type?': type('string').describe('The content type of the page or endpoint the URL points to.'),
  }),
)
  .or('null')
  .describe(
    'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  )

export type UrlNullable = typeof UrlNullableSchema.infer

export const ListLinksSchema = type({
  self: UrlSchema.describe('The URL to the current set of items.'),
  previous: UrlNullableSchema.describe('The previous set of items, if available.'),
  next: UrlNullableSchema.describe('The next set of items, if available.'),
  documentation: UrlSchema,
}).describe(
  'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
)

export type ListLinks = typeof ListLinksSchema.infer

export const ErrorResponseSchema = type({
  status: type('number.integer >= 400 & number.integer <= 599').describe(
    'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
  ),
  title: type('string').describe(
    'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
  ),
  detail: type('string').describe(
    'A detailed human-readable description of the error that occurred.',
  ),
  'field?': type('string').describe(
    'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
  ),
  _links: type({
    documentation: type({ href: 'string', type: 'string' }).describe(
      'The URL to the generic Mollie API error handling guide.',
    ),
  }),
}).describe('An error response object.')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const BalanceReportGroupingSchema = type("'status-balances' | 'transaction-categories'")

export type BalanceReportGrouping = typeof BalanceReportGroupingSchema.infer

export const PaymentMethodSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('The payment method, if applicable')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const BalanceCardIssuerSchema = type("'amex' | 'maestro' | 'carte-bancaire' | 'other'")

export type BalanceCardIssuer = typeof BalanceCardIssuerSchema.infer

export const BalanceCardAudienceSchema = type("'corporate' | 'other'")

export type BalanceCardAudience = typeof BalanceCardAudienceSchema.infer

export const BalanceCardRegionSchema = type("'intra-eea' | 'intra-eu' | 'domestic' | 'other'")

export type BalanceCardRegion = typeof BalanceCardRegionSchema.infer

export const BalanceFeeTypeSchema = type.enumerated(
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
)

export type BalanceFeeType = typeof BalanceFeeTypeSchema.infer

export const BalancePrepaymentPartTypeSchema = type(
  "'fee' | 'fee-reimbursement' | 'fee-discount' | 'fee-vat' | 'fee-rounding-compensation'",
)

export type BalancePrepaymentPartType = typeof BalancePrepaymentPartTypeSchema.infer

export const BalanceTransactionTypeSchema = type.enumerated(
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
)

export type BalanceTransactionType = typeof BalanceTransactionTypeSchema.infer

export const SubTotalsSchema = type({
  'count?': type('number.integer').describe('Number of transactions of this type'),
  'method?': PaymentMethodSchema.describe('Payment type of the transactions'),
  'cardIssuer?': type(BalanceCardIssuerSchema)
    .or('null')
    .describe('In case of payments transactions with card, the card issuer will be available'),
  'cardAudience?': type(BalanceCardAudienceSchema)
    .or('null')
    .describe('In case of payments trnsactions with card, the card audience will be available.'),
  'cardRegion?': type(BalanceCardRegionSchema)
    .or('null')
    .describe('In case of payments transactions with card, the card region will be available.'),
  'feeType?': type(BalanceFeeTypeSchema)
    .or('null')
    .describe('Present when the transaction represents a fee.'),
  'prepaymentPartType?': type(BalancePrepaymentPartTypeSchema)
    .or('null')
    .describe(
      'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    ),
  'transactionType?': type(BalanceTransactionTypeSchema)
    .or('null')
    .describe('Represents the transaction type'),
})

export type SubTotals = typeof SubTotalsSchema.infer

export const SubTotals2Schema = type({
  'sub-totals?': type(type(SubTotalsSchema).array()).or('null'),
  'count?': type('number.integer').describe('Number of transactions of this type'),
  'method?': PaymentMethodSchema.describe('Payment type of the transactions'),
  'cardIssuer?': type(BalanceCardIssuerSchema)
    .or('null')
    .describe('In case of payments transactions with card, the card issuer will be available'),
  'cardAudience?': type(BalanceCardAudienceSchema)
    .or('null')
    .describe('In case of payments trnsactions with card, the card audience will be available.'),
  'cardRegion?': type(BalanceCardRegionSchema)
    .or('null')
    .describe('In case of payments transactions with card, the card region will be available.'),
  'feeType?': type(BalanceFeeTypeSchema)
    .or('null')
    .describe('Present when the transaction represents a fee.'),
  'prepaymentPartType?': type(BalancePrepaymentPartTypeSchema)
    .or('null')
    .describe(
      'Prepayment part: fee itself, reimbursement, discount, VAT or rounding compensation.',
    ),
  'transactionType?': type(BalanceTransactionTypeSchema)
    .or('null')
    .describe('Represents the transaction type'),
})

export type SubTotals2 = typeof SubTotals2Schema.infer

export const SubGroupSchema = type({
  'amount?': AmountSchema,
  'subtotals?': type(type(SubTotals2Schema).array()).or('null'),
})

export type SubGroup = typeof SubGroupSchema.infer

export const EntityBalanceReportSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
  ),
  balanceId: BalanceTokenSchema.describe('The ID of the balance this report is generated for.'),
  timeZone: type('string').describe(
    'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
  ),
  from: type('string').describe(
    "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
  ),
  until: type('string').describe(
    "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
  ),
  grouping: BalanceReportGroupingSchema,
  totals: type({
    'pendingBalance?': type(
      type({
        'open?': SubGroupSchema,
        'close?': SubGroupSchema,
        'pending?': SubGroupSchema,
        'movedToAvailable?': SubGroupSchema,
      }),
    )
      .or('null')
      .describe('The pending balance. Only available if grouping is `status-balances`.'),
    'availableBalance?': type(
      type({
        'open?': SubGroupSchema,
        'movedFromPending?': SubGroupSchema,
        'immediatelyAvailable?': SubGroupSchema,
        'close?': SubGroupSchema,
      }),
    )
      .or('null')
      .describe('The available balance. Only available if grouping is `status-balances`.'),
    'open?': type({ 'pending?': SubGroupSchema, 'available?': SubGroupSchema }).describe(
      'Only available on `transaction-categories` grouping.',
    ),
    'close?': type({ 'pending?': SubGroupSchema, 'available?': SubGroupSchema }).describe(
      'Only available on `transaction-categories` grouping.',
    ),
    'payments?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'refunds?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'chargebacks?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'capital?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'transfers?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'fee-prepayments?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'corrections?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
    'topups?': type({
      'pending?': SubGroupSchema,
      'movedToAvailable?': SubGroupSchema,
      'immediatelyAvailable?': SubGroupSchema,
    }).describe('Only available on `transaction-categories` grouping.'),
  }).describe(
    "Totals are grouped according to the chosen grouping rule. The example response should give a good idea of what a\ntypical grouping looks like.\n\nIf grouping `status-balances` is chosen, the main grouping is as follows:\n\n* `pendingBalance` containing an `open`, `pending`, `movedToAvailable`, and `close` sub-group\n* `availableBalance` containing an `open`, `movedFromPending`, `immediatelyAvailable`, and `close` sub-group\n\nIf grouping `transaction-categories` is chosen, the main grouping is as follows:\n\n* `open` and `close` groups, each containing a `pending` and `available` sub-group\n* Transaction type groups such as `payments`, `refunds`, `chargebacks`, `capital`, `transfers`, `fee-prepayments`, `corrections`, `topups`\neach containing a `pending`, `movedToAvailable`, and\n`immediatelyAvailable` sub-group\n\nEach sub-group typically has:\n\n* An `amount` object containing the group's total amount\n* A `count` integer if relevant (for example, counting the number of refunds)\n* A `subtotals` array containing more sub-group objects if applicable",
  ),
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityBalanceReport = typeof EntityBalanceReportSchema.infer

export const BalanceTransactionTokenSchema = type('string').and(/^baltr_.+$/)

export type BalanceTransactionToken = typeof BalanceTransactionTokenSchema.infer

export const AmountNullableSchema = type(
  type({
    currency: type('string').describe('A three-character ISO 4217 currency code.'),
    value: type('string').describe(
      'A string containing an exact monetary amount in the given currency.',
    ),
  }),
)
  .or('null')
  .describe(
    'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  )

export type AmountNullable = typeof AmountNullableSchema.infer

export const PaymentTokenSchema = type('string').and(/^tr_.+$/)

export type PaymentToken = typeof PaymentTokenSchema.infer

export const CaptureTokenSchema = type('string').and(/^cpt_.+$/)

export type CaptureToken = typeof CaptureTokenSchema.infer

export const RefundTokenSchema = type('string').and(/^re_.+$/)

export type RefundToken = typeof RefundTokenSchema.infer

export const ChargebackTokenSchema = type('string').and(/^chb_.+$/)

export type ChargebackToken = typeof ChargebackTokenSchema.infer

export const TransferTokenSchema = type('string').and(/^trf_.+$/)

export type TransferToken = typeof TransferTokenSchema.infer

export const SettlementTokenSchema = type('string').and(/^stl_.+$/)

export type SettlementToken = typeof SettlementTokenSchema.infer

export const InvoiceTokenSchema = type('string').and(/^inv_.+$/)

export type InvoiceToken = typeof InvoiceTokenSchema.infer

export const OrganizationTokenSchema = type('string').and(/^org_.+$/)

export type OrganizationToken = typeof OrganizationTokenSchema.infer

export const EntityBalanceTransactionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
  ),
  id: BalanceTransactionTokenSchema.describe(
    'The identifier uniquely referring to this balance transaction.',
  ),
  type: BalanceTransactionTypeSchema.describe(
    'The type of transaction, for example `payment` or `refund`. Values include the below examples, although this list\nis not definitive.\n\n* Regular payment processing: `payment` `capture` `unauthorized-direct-debit` `failed-payment`\n* Refunds and chargebacks: `refund` `returned-refund` `chargeback` `chargeback-reversal`\n* Settlements: `outgoing-transfer` `canceled-outgoing-transfer` `returned-transfer`\n* Invoicing: `invoice-compensation` `balance-correction`\n* Mollie Connect: `application-fee` `split-payment` `platform-payment-refund` `platform-payment-chargeback`',
  ),
  resultAmount: AmountSchema.describe(
    'The final amount that was moved to or from the balance. If the transaction moves funds away from the balance, for\nexample when it concerns a refund, the amount will be negative.',
  ),
  initialAmount: AmountSchema.describe(
    'The amount that was to be moved to or from the balance, excluding deductions. If the transaction moves funds away\nfrom the balance, for example when it concerns a refund, the amount will be negative.',
  ),
  'deductions?': AmountNullableSchema.describe(
    'The total amount of deductions withheld from the movement. For example, if we charge a €0.29 fee on a €10 payment,\nthe deductions amount will be `{"currency":"EUR", "value":"-0.29"}`.\n\nWhen moving funds to a balance, we always round the deduction to a \'real\' amount. Any differences between these\nreal-time rounded amounts and the final invoice will be compensated when the invoice is generated.',
  ),
  'deductionDetails?': type(
    type({
      'fees?': AmountNullableSchema.describe('The amount deducted for all transaction fees.'),
      'commissions?': AmountNullableSchema.describe(
        'The amount deducted for commissions (e.g Application fees).',
      ),
      'repayments?': AmountNullableSchema.describe(
        'The amount deducted for Mollie Capital repayments.',
      ),
      'reservations?': AmountNullableSchema.describe(
        'The amount deducted for rolling reservations.',
      ),
    }),
  )
    .or('null')
    .describe(
      'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
    ),
  'context?': type(
    type({
      'paymentId?': PaymentTokenSchema,
      'paymentDescription?': 'string',
      'captureId?': CaptureTokenSchema,
      'captureDescription?': 'string',
      'refundId?': RefundTokenSchema,
      'refundDescription?': 'string',
      'chargebackId?': ChargebackTokenSchema,
      'chargebackDescription?': 'string',
      'transferId?': TransferTokenSchema,
      'settlementId?': SettlementTokenSchema,
      'invoiceId?': InvoiceTokenSchema,
      'payingOwner?': OrganizationTokenSchema,
      'paymentOwner?': OrganizationTokenSchema,
      'organizationId?': OrganizationTokenSchema,
      'feeType?': 'string',
      'feeId?': 'string',
    }),
  )
    .or('null')
    .describe(
      'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
    ),
  createdAt: CreatedAtSchema,
})

export type EntityBalanceTransaction = typeof EntityBalanceTransactionSchema.infer

export const ReportTypeSchema = type("'transaction-margin'").describe(
  'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
)

export type ReportType = typeof ReportTypeSchema.infer

export const CreateReportRequestSchema = type({
  reportType: ReportTypeSchema,
  fromDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
  ),
  untilDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
  ),
}).describe('Generate a transaction margin report for your organization over a date range.')

export type CreateReportRequest = typeof CreateReportRequestSchema.infer

export const ReportTokenSchema = type('string').and(/^rpt_.+$/)

export type ReportToken = typeof ReportTokenSchema.infer

export const ReportStatusSchema = type("'pending' | 'completed' | 'failed'").describe(
  "The report's current status.",
)

export type ReportStatus = typeof ReportStatusSchema.infer

export const ReportTypeResponseSchema = type("'transaction-margin'").describe(
  'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
)

export type ReportTypeResponse = typeof ReportTypeResponseSchema.infer

export const CreateReportResponseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
  ),
  id: type(ReportTokenSchema).and(
    type('unknown').describe(
      'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
    ),
  ),
  reportType: ReportTypeResponseSchema,
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the report period. Only present for date-range report types.'),
  'untilDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the report period. Only present for date-range report types.'),
  status: ReportStatusSchema,
  createdAt: CreatedAtSchema,
  _links: type({ self: UrlSchema, documentation: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type CreateReportResponse = typeof CreateReportResponseSchema.infer

export const ReportStatusReasonCodeSchema = type(
  "'generation-failed' | 'validation-failed' | 'empty-report'",
).describe('A machine-readable code for the failure reason.')

export type ReportStatusReasonCode = typeof ReportStatusReasonCodeSchema.infer

export const ReportStatusReasonSchema = type({
  code: ReportStatusReasonCodeSchema,
  message: type('string').describe('A human-readable explanation of why the report failed.'),
}).describe('Present when `status` is `failed`. Explains what went wrong.')

export type ReportStatusReason = typeof ReportStatusReasonSchema.infer

export const EntityReportSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
  ),
  id: type(ReportTokenSchema).and(
    type('unknown').describe(
      'The identifier uniquely referring to this report. Mollie assigns this identifier when you create the\nreport. Example: `rpt_XRAG3v9EUyCDcX99pJ2Vc`.',
    ),
  ),
  reportType: ReportTypeResponseSchema,
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the report period. Only present for date-range report types.'),
  'untilDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the report period. Only present for date-range report types.'),
  status: ReportStatusSchema,
  'statusReason?': ReportStatusReasonSchema,
  createdAt: CreatedAtSchema,
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
  ),
  'failedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
  ),
  'downloadExpiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
  ),
  _links: type({
    self: UrlSchema,
    'download?': type(UrlSchema).and(
      type('unknown').describe(
        'A time-limited, pre-signed download link for the report file. Only present when `status` is\n`completed`.',
      ),
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityReport = typeof EntityReportSchema.infer

export const SettlementStatusSchema = type(
  "'open' | 'pending' | 'processing' | 'processing-at-bank' | 'paidout' | 'failed'",
).describe('The status of the settlement.')

export type SettlementStatus = typeof SettlementStatusSchema.infer

export const SettlementMethodSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe(
    'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
  )

export type SettlementMethod = typeof SettlementMethodSchema.infer

export const EntitySettlementBaseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
  ),
  id: type('string').describe('The identifier uniquely referring to this settlement.'),
  'createdAt?': CreatedAtSchema,
  'reference?': type('string | null').describe(
    "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
  ),
  'settledAt?': type('string | null').describe(
    'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
  ),
  status: SettlementStatusSchema,
  amount: type(AmountSchema).and(type('unknown').describe('The total amount of the settlement.')),
  balanceId: BalanceTokenSchema.describe('The balance token that the settlement was settled to.'),
  'invoiceId?': type(InvoiceTokenSchema)
    .or('null')
    .describe(
      'The ID of the oldest invoice created for all the periods, if the invoice has been created yet.',
    ),
  'periods?': type({
    '[string]': type({
      '[string]': type({
        'costs?': type(
          type({
            description: type('string').describe('A description of the cost subtotal'),
            method: SettlementMethodSchema,
            count: type('number.integer').describe('The number of fees'),
            rate: type({ fixed: AmountNullableSchema, percentage: 'string | null' }).describe(
              'The service rates, further divided into `fixed` and `percentage` costs.\n\nFor pass-through fees, which are charged by an external party rather than at an agreed Mollie\nrate, both `fixed` and `percentage` are `null`.',
            ),
            amountNet: AmountSchema.describe('The net total cost, i.e. excluding VAT'),
            amountVat: AmountNullableSchema.describe('The applicable VAT'),
            amountGross: AmountSchema.describe('The gross total cost, i.e. including VAT'),
          }),
        )
          .array()
          .describe(
            'An array of cost objects, describing the fees withheld for each payment method during this period.',
          ),
        'revenue?': type(
          type({
            description: type('string').describe('A description of the revenue subtotal'),
            method: SettlementMethodSchema,
            count: type('number.integer').describe('The number of payments'),
            amountNet: AmountSchema.describe('The net total of received funds, i.e. excluding VAT'),
            amountVat: AmountNullableSchema.describe('The applicable VAT'),
            amountGross: AmountSchema.describe(
              'The gross total of received funds, i.e. including VAT',
            ),
          }),
        )
          .array()
          .describe(
            'An array of revenue objects containing the total revenue for each payment method during this period.',
          ),
        'invoiceId?': type(InvoiceTokenSchema)
          .or('null')
          .describe(
            'The ID of the invoice created for this period, if the invoice has been created already.',
          ),
        'invoiceReference?': type('string | null').describe(
          'The invoice reference, if the invoice has been created already.',
        ),
      }),
    }),
  }).describe(
    'For bookkeeping purposes, the settlement includes an overview of transactions included in the settlement. These\ntransactions are grouped into \'period\' objects — one for each calendar month.\n\nFor example, if a settlement includes funds from 15 April until 4 May, it will include two period objects. One for\nall transactions processed between 15 April and 30 April, and one for all transactions between 1 May and 4 May.\n\nPeriod objects are grouped by year, and then by month. So in the above example, the full `periods` collection will\nlook as follows: `{"2024": {"04": {...}, "05": {...}}}`. The year and month in this documentation are referred as `<year>` and `<month>`.\n\nThe example response should give a good idea of what this looks like in practise.',
  ),
  _links: type({}).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySettlementBase = typeof EntitySettlementBaseSchema.infer

export const SettlementIdSchema = SettlementTokenSchema.describe(
  'The identifier uniquely referring to this settlement.',
)

export type SettlementId = typeof SettlementIdSchema.infer

export const SettlementLinksSchema = type({
  self: UrlSchema,
  'payments?': UrlSchema.describe(
    'The API resource URL of the [payments](list-payments) included in this settlement.',
  ),
  'captures?': UrlSchema.describe(
    'The API resource URL of the [captures](list-captures) included in this settlement.',
  ),
  'refunds?': UrlSchema.describe(
    'The API resource URL of the [refunds](list-refunds) deducted from this settlement.',
  ),
  'chargebacks?': UrlSchema.describe(
    'The API resource URL of the [chargebacks](list-chargebacks) deducted from this settlement.',
  ),
  'invoice?': UrlNullableSchema.describe('The API resource URL of the [invoice](list-invoices).'),
  'documentation?': UrlSchema,
}).describe(
  'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
)

export type SettlementLinks = typeof SettlementLinksSchema.infer

export const EntitySettlementSchema = type(EntitySettlementBaseSchema).and(
  type({ 'id?': SettlementIdSchema, '_links?': SettlementLinksSchema }),
)

export type EntitySettlement = typeof EntitySettlementSchema.infer

export const OpenSettlementIdSchema = type("'open'")

export type OpenSettlementId = typeof OpenSettlementIdSchema.infer

export const SettlementConvenienceLinksSchema = type({
  self: UrlSchema,
  'documentation?': UrlSchema,
}).describe(
  "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
)

export type SettlementConvenienceLinks = typeof SettlementConvenienceLinksSchema.infer

export const NextSettlementIdSchema = type("'next'")

export type NextSettlementId = typeof NextSettlementIdSchema.infer

export const SortingSchema = type("'asc' | 'desc'")

export type Sorting = typeof SortingSchema.infer

export const ProfileTokenSchema = type('string')
  .and(/^pfl_.+$/)
  .describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  )

export type ProfileToken = typeof ProfileTokenSchema.infer

export const PaymentLineTypeSchema = type(
  "'physical' | 'digital' | 'shipping_fee' | 'discount' | 'store_credit' | 'gift_card' | 'surcharge' | 'tip'",
).describe(
  'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
)

export type PaymentLineType = typeof PaymentLineTypeSchema.infer

export const LineCategoriesSchema = type(
  "'eco' | 'gift' | 'meal' | 'sport_culture' | 'additional' | 'consume'",
)

export type LineCategories = typeof LineCategoriesSchema.infer

export const PaymentLineItemSchema = type({
  'type?': PaymentLineTypeSchema,
  description: type('string').describe(
    'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  ),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  'quantityUnit?': type('string').describe(
    'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
  ),
  unitPrice: AmountSchema.describe(
    'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  ),
  'discountAmount?': AmountSchema.describe(
    'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  ),
  totalAmount: AmountSchema.describe(
    'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  ),
  'vatRate?': type('string').describe(
    'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
  ),
  'vatAmount?': AmountSchema.describe(
    'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  ),
  'sku?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The SKU, EAN, ISBN or UPC of the product sold.'),
  'categories?': type(LineCategoriesSchema)
    .array()
    .describe(
      'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
    ),
  'imageUrl?': type('string').describe('A link pointing to an image of the product sold.'),
  'productUrl?': type('string').describe(
    'A link pointing to the product page in your web shop of the product sold.',
  ),
})

export type PaymentLineItem = typeof PaymentLineItemSchema.infer

export const RecurringLineItemSchema = type({
  'description?': type('string').describe(
    'A description of the recurring item. If not present, the main description of the item will be used.',
  ),
  interval: type('string')
    .and(/^(\d+) (days?|weeks?|months?)$/)
    .describe(
      'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
  'amount?': AmountSchema.describe('Total amount and currency of the recurring item.'),
  'times?': type('number.integer').describe(
    'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
  ),
  'startDate?': type('string | null').describe(
    'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
  ),
})

export type RecurringLineItem = typeof RecurringLineItemSchema.infer

export const PaymentAddressSchema = type({
  'title?': type('string').describe('The title of the person, for example *Mr.* or *Mrs.*.'),
  'givenName?': type('string').describe(
    'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
  'familyName?': type('string').describe(
    'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
  'organizationName?': type('string').describe(
    'The name of the organization, in case the addressee is an organization.',
  ),
  'streetAndNumber?': type('string').describe(
    'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
  'streetAdditional?': type('string').describe(
    'Any additional addressing details, for example an apartment number.',
  ),
  'postalCode?': type('string').describe(
    'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
  'email?': type('string').describe(
    'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
  ),
  'phone?': type('string').describe(
    'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
  ),
  'city?': type('string').describe(
    'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
  'region?': type('string').describe(
    'The top-level administrative subdivision of the country. For example: Noord-Holland.',
  ),
  'country?': type('string').describe(
    'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
  ),
})

export type PaymentAddress = typeof PaymentAddressSchema.infer

export const LocaleSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('Sets the language for customer-facing content and communications.')

export type Locale = typeof LocaleSchema.infer

export const MetadataSchema = type(
  type(type(type('string').or('number')).or(type({ '+': 'delete' }))).or('string[]'),
)
  .or('null')
  .describe(
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
  )

export type Metadata = typeof MetadataSchema.infer

export const CaptureModeSchema = type("'automatic' | 'manual' | null").describe(
  'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
)

export type CaptureMode = typeof CaptureModeSchema.infer

export const RouteTokenSchema = type('string').and(/^rt_.+$/)

export type RouteToken = typeof RouteTokenSchema.infer

export const RouteDestinationTypeSchema = type("'organization'").describe(
  'The type of destination. Currently only the destination type `organization` is supported.',
)

export type RouteDestinationType = typeof RouteDestinationTypeSchema.infer

export const EntityPaymentRouteSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
  ),
  id: RouteTokenSchema.describe(
    'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  mode: ModeSchema,
  amount: AmountSchema.describe(
    'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  ),
  destination: type({
    type: RouteDestinationTypeSchema,
    organizationId: OrganizationTokenSchema.describe(
      'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    ),
  }).describe('The destination of this portion of the payment.'),
  createdAt: type('string').describe(
    'The date and time when the route was created. The date is given in ISO 8601 format.',
  ),
  'releaseDate?': type('string | null').describe(
    'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
  ),
  _links: type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that belong to this route.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPaymentRoute = typeof EntityPaymentRouteSchema.infer

export const SequenceTypeSchema = type("'oneoff' | 'first' | 'recurring'")

export type SequenceType = typeof SequenceTypeSchema.infer

export const SubscriptionTokenSchema = type('string').and(/^sub_.+$/)

export type SubscriptionToken = typeof SubscriptionTokenSchema.infer

export const MandateTokenSchema = type('string').and(/^mdt_.+$/)

export type MandateToken = typeof MandateTokenSchema.infer

export const CustomerTokenSchema = type('string').and(/^cst_.+$/)

export type CustomerToken = typeof CustomerTokenSchema.infer

export const OrderTokenSchema = type('string').and(/^ord_.+$/)

export type OrderToken = typeof OrderTokenSchema.infer

export const PaymentStatusSchema = type(
  "'open' | 'pending' | 'authorized' | 'paid' | 'canceled' | 'expired' | 'failed'",
).describe(
  "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
)

export type PaymentStatus = typeof PaymentStatusSchema.infer

export const StatusReasonCardSchemeSchema = type.enumerated(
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
)

export type StatusReasonCardScheme = typeof StatusReasonCardSchemeSchema.infer

export const StatusReasonMerchantSchema = type(
  "'merchant_id_not_found' | 'merchant_account_closed' | 'terminal_id_not_found' | 'terminal_closed' | 'invalid_category_code' | 'invalid_currency' | 'missing_cvv2_cvc2' | 'cvv2_not_allowed' | 'merchant_not_registered_vbv' | 'merchant_not_registered_for_amex' | 'transaction_not_permitted_at_terminal' | 'agreement_terminal_not_related' | 'invalid_processor_id' | 'invalid_merchant_data' | 'sub_merchant_account_closed'",
)

export type StatusReasonMerchant = typeof StatusReasonMerchantSchema.infer

export const StatusReasonTerminalSchema = type("'terminal_busy' | 'terminal_unreachable'")

export type StatusReasonTerminal = typeof StatusReasonTerminalSchema.infer

export const StatusReasonVoucherSchema = type.enumerated(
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
)

export type StatusReasonVoucher = typeof StatusReasonVoucherSchema.infer

export const StatusReasonCardSchemeResponseSchema = type.enumerated(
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
)

export type StatusReasonCardSchemeResponse = typeof StatusReasonCardSchemeResponseSchema.infer

export const StatusReasonMerchantResponseSchema = type(
  "'merchant_id_not_found' | 'merchant_account_closed' | 'terminal_id_not_found' | 'terminal_closed' | 'invalid_category_code' | 'invalid_currency' | 'missing_cvv2_cvc2' | 'cvv2_not_allowed' | 'merchant_not_registered_vbv' | 'merchant_not_registered_for_amex' | 'transaction_not_permitted_at_terminal' | 'agreement_terminal_not_related' | 'invalid_processor_id' | 'invalid_merchant_data' | 'sub_merchant_account_closed'",
)

export type StatusReasonMerchantResponse = typeof StatusReasonMerchantResponseSchema.infer

export const StatusReasonTerminalResponseSchema = type("'terminal_busy' | 'terminal_unreachable'")

export type StatusReasonTerminalResponse = typeof StatusReasonTerminalResponseSchema.infer

export const StatusReasonVoucherResponseSchema = type.enumerated(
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
)

export type StatusReasonVoucherResponse = typeof StatusReasonVoucherResponseSchema.infer

export const StatusReasonSchema = type(
  type({
    code: type(
      type('string').describe(
        "A machine-readable code that indicates the reason for the payment's status.",
      ),
    ).and(
      type(
        type(type(StatusReasonCardSchemeResponseSchema).or(StatusReasonMerchantResponseSchema)).or(
          StatusReasonTerminalResponseSchema,
        ),
      ).or(StatusReasonVoucherResponseSchema),
    ),
    message: type('string').describe(
      'A description of the status reason, localized according to the payment `locale`.',
    ),
  }),
)
  .or('null')
  .describe(
    'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
  )

export type StatusReason = typeof StatusReasonSchema.infer

export const PaymentDetailsCardAuditionSchema = type("'consumer' | 'business' | null").describe(
  "The card's target audience, if known.",
)

export type PaymentDetailsCardAudition = typeof PaymentDetailsCardAuditionSchema.infer

export const PaymentDetailsCardLabelSchema = type(
  "'American Express' | 'Carta Si' | 'Carte Bleue' | 'Cartes Bancaires' | 'Dankort' | 'Diners Club' | 'Discover' | 'JCB' | 'Laser' | 'Maestro' | 'Mastercard' | 'Unionpay' | 'Visa' | 'Vpay'",
)
  .or('null')
  .describe("The card's label, if known.")

export type PaymentDetailsCardLabel = typeof PaymentDetailsCardLabelSchema.infer

export const PaymentDetailsCardFundingSchema = type(
  "'debit' | 'credit' | 'prepaid' | 'deferred-debit' | null",
).describe('The card type.')

export type PaymentDetailsCardFunding = typeof PaymentDetailsCardFundingSchema.infer

export const PaymentDetailsCardSecuritySchema = type("'normal' | '3dsecure' | null").describe(
  'The level of security applied during card processing.',
)

export type PaymentDetailsCardSecurity = typeof PaymentDetailsCardSecuritySchema.infer

export const PaymentDetailsFeeRegionSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('The applicable card fee region.')

export type PaymentDetailsFeeRegion = typeof PaymentDetailsFeeRegionSchema.infer

export const PaymentDetailsFailureReasonSchema = type(
  "'authentication_abandoned' | 'authentication_failed' | 'authentication_required' | 'authentication_unavailable_acs' | 'card_declined' | 'card_expired' | 'inactive_card' | 'insufficient_funds' | 'invalid_cvv' | 'invalid_card_holder_name' | 'invalid_card_number' | 'invalid_card_type' | 'possible_fraud' | 'refused_by_issuer' | 'unknown_reason'",
)
  .or('null')
  .describe('A failure code to help understand why the payment failed.')

export type PaymentDetailsFailureReason = typeof PaymentDetailsFailureReasonSchema.infer

export const PaymentDetailsWalletSchema = type("'applepay' | 'googlepay' | null").describe(
  'The wallet used when creating the payment.',
)

export type PaymentDetailsWallet = typeof PaymentDetailsWalletSchema.infer

export const PaymentDetailsSellerProtectionSchema = type(
  "'ELIGIBLE' | 'PARTIALLY_ELIGIBLE' | 'NOT_ELIGIBLE' | null",
).describe(
  "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
)

export type PaymentDetailsSellerProtection = typeof PaymentDetailsSellerProtectionSchema.infer

export const PaymentDetailsCardAuditionResponseSchema = type(
  "'consumer' | 'business' | null",
).describe("The card's target audience, if known.")

export type PaymentDetailsCardAuditionResponse =
  typeof PaymentDetailsCardAuditionResponseSchema.infer

export const PaymentDetailsCardLabelResponseSchema = type(
  "'American Express' | 'Carta Si' | 'Carte Bleue' | 'Cartes Bancaires' | 'Dankort' | 'Diners Club' | 'Discover' | 'JCB' | 'Laser' | 'Maestro' | 'Mastercard' | 'Unionpay' | 'Visa' | 'Vpay'",
)
  .or('null')
  .describe("The card's label, if known.")

export type PaymentDetailsCardLabelResponse = typeof PaymentDetailsCardLabelResponseSchema.infer

export const PaymentDetailsCardFundingResponseSchema = type(
  "'debit' | 'credit' | 'prepaid' | 'deferred-debit' | null",
).describe('The card type.')

export type PaymentDetailsCardFundingResponse = typeof PaymentDetailsCardFundingResponseSchema.infer

export const PaymentDetailsCardSecurityResponseSchema = type(
  "'normal' | '3dsecure' | null",
).describe('The level of security applied during card processing.')

export type PaymentDetailsCardSecurityResponse =
  typeof PaymentDetailsCardSecurityResponseSchema.infer

export const PaymentDetailsFeeRegionResponseSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('The applicable card fee region.')

export type PaymentDetailsFeeRegionResponse = typeof PaymentDetailsFeeRegionResponseSchema.infer

export const PaymentDetailsFailureReasonResponseSchema = type(
  "'authentication_abandoned' | 'authentication_failed' | 'authentication_required' | 'authentication_unavailable_acs' | 'card_declined' | 'card_expired' | 'inactive_card' | 'insufficient_funds' | 'invalid_cvv' | 'invalid_card_holder_name' | 'invalid_card_number' | 'invalid_card_type' | 'possible_fraud' | 'refused_by_issuer' | 'unknown_reason'",
)
  .or('null')
  .describe('A failure code to help understand why the payment failed.')

export type PaymentDetailsFailureReasonResponse =
  typeof PaymentDetailsFailureReasonResponseSchema.infer

export const PaymentDetailsWalletResponseSchema = type("'applepay' | 'googlepay' | null").describe(
  'The wallet used when creating the payment.',
)

export type PaymentDetailsWalletResponse = typeof PaymentDetailsWalletResponseSchema.infer

export const PaymentDetailsSellerProtectionResponseSchema = type(
  "'ELIGIBLE' | 'PARTIALLY_ELIGIBLE' | 'NOT_ELIGIBLE' | 'Eligible' | 'Ineligible' | 'Partially Eligible - INR Only' | 'Partially Eligible - Unauth Only' | 'Partially Eligible' | 'None' | 'Active' | 'Fraud Control - Unauth Premium Eligible' | null",
).describe(
  "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
)

export type PaymentDetailsSellerProtectionResponse =
  typeof PaymentDetailsSellerProtectionResponseSchema.infer

export const PaymentDetailsSchema = type(
  type({
    'consumerName?': type('string | null').describe(
      "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
    ),
    'consumerAccount?': type('string | null').describe(
      "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
    ),
    'consumerBic?': type('string | null').describe(
      "The BIC of the customer's bank account, if applicable.",
    ),
    'shippingAddress?': type(type({ '+': 'delete' }))
      .or('null')
      .describe(
        'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
      ),
    'cardNumber?': type('string | null').describe("The customer's masked card number."),
    'bankName?': type('string').describe(
      'The name of the bank that the customer will need to make the bank transfer payment towards.',
    ),
    'bankAccount?': type('string').describe(
      'The bank account number the customer will need to make the bank transfer payment towards.',
    ),
    'bankBic?': type('string').describe(
      'The BIC of the bank the customer will need to make the bank transfer payment towards.',
    ),
    'transferReference?': type('string | null').describe(
      'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
    ),
    'bizumReference?': type('string | null').describe(
      'Bizum payment reference of the transaction.',
    ),
    'cardFingerprint?': type('string | null').describe(
      'A unique fingerprint for this specific card. Can be used to identify returning customers.',
    ),
    'cardHolder?': type('string | null').describe("The customer's name as shown on their card."),
    'cardAudience?': PaymentDetailsCardAuditionResponseSchema,
    'cardLabel?': PaymentDetailsCardLabelResponseSchema,
    'cardCountryCode?': type('string | null').describe(
      'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
    ),
    'cardExpiryDate?': type('string | null').describe(
      'The expiry date (`MM/YY`) of the card as displayed on the card.',
    ),
    'cardFunding?': PaymentDetailsCardFundingResponseSchema,
    'cardSecurity?': type(PaymentDetailsCardSecurityResponseSchema)
      .or('null')
      .describe(
        'The level of security applied during card processing.\n\nPossible values: `normal` `3dsecure`',
      ),
    'feeRegion?': PaymentDetailsFeeRegionResponseSchema,
    'cardMaskedNumber?': type('string | null').describe(
      'The first6 and last4 digits of the card number.',
    ),
    'card3dsEci?': type('string | null').describe(
      'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
    ),
    'cardBin?': type('string | null').describe(
      'The first6 digit of the card bank identification number.',
    ),
    'cardIssuer?': type('string | null').describe('The issuer of the Card.'),
    'failureReason?': PaymentDetailsFailureReasonResponseSchema.describe(
      'A failure code to help understand why the payment failed.',
    ),
    'failureMessage?': type('string | null').describe(
      "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
    ),
    'wallet?': PaymentDetailsWalletResponseSchema.describe(
      'The wallet used when creating the payment.',
    ),
    'multibancoReference?': type('string | null').describe(
      'Multibanco payment reference of the transaction.',
    ),
    'multibancoEntity?': type('string | null').describe(
      'Multibanco entity reference of the transaction.',
    ),
    'paypalReference?': type('string | null').describe("PayPal's reference for the payment."),
    'paypalPayerId?': type('string | null').describe("ID of the customer's PayPal account."),
    'sellerProtection?': PaymentDetailsSellerProtectionResponseSchema.describe(
      "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, if the information is made available by PayPal.\n\nClassic values: `Eligible` `Ineligible` `Partially Eligible - INR Only`\n`Partially Eligible - Unauth Only` `PartiallyEligible` `None` `Active`\n`Fraud Control - Unauth Premium Eligible`\n\nCurrent values: `ELIGIBLE` `PARTIALLY_ELIGIBLE` `NOT_ELIGIBLE`\n\n_Note:_ Classic values are legacy and may still appear in older payments.",
    ),
    'paypalFee?': AmountNullableSchema.describe(
      'An amount object containing the fee PayPal will charge for this transaction. The field may be omitted if\nPayPal will not charge a fee for this transaction.',
    ),
    'customerReference?': type('string').describe(
      'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
    ),
    'terminalId?': type('string').describe(
      'The ID of the terminal device where the payment took place on.',
    ),
    'maskedNumber?': type('string | null').describe(
      "The first 6 digits & last 4 digits of the customer's masked card number.",
    ),
    'creditorIdentifier?': type('string | null').describe(
      'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
    ),
    'dueDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
      ),
    'signatureDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe(
        'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
      ),
    'bankReasonCode?': type('string | null').describe(
      'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
    ),
    'bankReason?': type('string | null').describe(
      'A human-friendly description of the failure reason.',
    ),
    'endToEndIdentifier?': type('string | null').describe(
      'The end-to-end identifier you provided in the batch file.',
    ),
    'mandateReference?': type('string | null').describe(
      'The mandate reference you provided in the batch file.',
    ),
    'batchReference?': type('string | null').describe(
      'The batch reference you provided in the batch file.',
    ),
    'fileReference?': type('string | null').describe(
      'The file reference you provided in the batch file.',
    ),
    'qrCode?': type({
      'height?': type('number.integer').describe('The height of the QR code image in pixels.'),
      'width?': type('number.integer').describe('The width of the QR code image in pixels.'),
      'src?': type('string').describe('The URL to the QR code image.'),
    }).describe(
      '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
    ),
    'voucherNumber?': type('string').describe(
      'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
    ),
    'giftcards?': type(type({ '+': 'delete' }))
      .array()
      .describe(
        'An array of detail objects for each gift card that was used on this payment, if any.',
      ),
    'issuer?': type('string').describe(
      'For payments with vouchers: the brand name of the first voucher applied.',
    ),
    'vouchers?': type(type({ '+': 'delete' }))
      .array()
      .describe(
        'An array of detail objects for each voucher that was used on this payment, if any.',
      ),
    'remainderAmount?': AmountSchema.describe(
      'An amount object for the amount that remained after all gift cards or vouchers were applied.',
    ),
    'remainderMethod?': type('string').describe(
      'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
    ),
    'remainderDetails?': type({ '+': 'delete' }).describe(
      '**Optional include.** The full payment method details of the remainder payment.',
    ),
  }),
)
  .or('null')
  .describe(
    "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
  )

export type PaymentDetails = typeof PaymentDetailsSchema.infer

export const TestmodeCreateSchema = type('boolean | null').describe(
  'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
)

export type TestmodeCreate = typeof TestmodeCreateSchema.infer

export const EntityPaymentSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
  ),
  'id?': PaymentTokenSchema.describe(
    'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    ),
  'amount?': AmountSchema.describe(
    'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  ),
  'amountRefunded?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
    ),
  ),
  'amountRemaining?': type(AmountSchema).and(
    type('unknown').describe(
      'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
    ),
  ),
  'amountCaptured?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already captured for this payment. Only available when this payment supports captures.',
    ),
  ),
  'amountChargedBack?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
    ),
  ),
  'redirectUrl?': type('string | null').describe(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  ),
  'cancelUrl?': type('string | null').describe(
    'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  ),
  'webhookUrl?': type('string | null').describe(
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  ),
  'lines?': type(
    type(
      type(PaymentLineItemSchema).and(
        type({
          'recurring?': RecurringLineItemSchema.describe(
            'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          ),
        }),
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    ),
  'billingAddress?': type(PaymentAddressSchema)
    .and(
      type({
        'organizationName?': type('unknown').describe(
          'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
        ),
      }),
    )
    .describe(
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  ),
  'locale?': type(LocaleSchema)
    .or('null')
    .describe(
      'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    ),
  'countryCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe(
      "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
    ),
  'method?': 'unknown',
  'issuer?': type('string | null').describe(
    '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
  ),
  'restrictPaymentMethodsToCountry?': type('string | null').describe(
    "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  ),
  'metadata?': MetadataSchema,
  'captureMode?': CaptureModeSchema,
  'captureDelay?': type(type('string').and(/^\d+ (hours?|days?)$/))
    .or('null')
    .describe(
      "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
    ),
  'captureBefore?': type('string | null').describe(
    'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
  ),
  'applicationFee?': type(
    type({
      amount: AmountSchema.describe(
        "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      ),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
        ),
    }),
  )
    .or('null')
    .describe(
      "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    ),
  'routing?': type(type(EntityPaymentRouteSchema).array())
    .or('null')
    .describe(
      "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    ),
  'sequenceType?': SequenceTypeSchema.describe(
    "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  ),
  'subscriptionId?': type(SubscriptionTokenSchema)
    .or('null')
    .describe(
      'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
    ),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe(
      "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    ),
  'customerId?': type(CustomerTokenSchema)
    .or('null')
    .describe(
      'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
    ),
  'orderId?': type(OrderTokenSchema)
    .or('null')
    .describe(
      'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
    ),
  'status?': PaymentStatusSchema,
  'statusReason?': StatusReasonSchema,
  'isCancelable?': type('boolean | null').describe(
    'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
  ),
  'details?': PaymentDetailsSchema,
  'createdAt?': CreatedAtSchema,
  'authorizedAt?': type('string | null').describe(
    'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
  ),
  'paidAt?': type('string | null').describe(
    'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
  ),
  'expiresAt?': type('string | null').describe(
    'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
  ),
  'expiredAt?': type('string | null').describe(
    'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
  ),
  'failedAt?': type('string | null').describe(
    'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
  ),
  'dueDate?': type('string | null').describe(
    'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
  ),
  'storeCredentials?': type('boolean').describe(
    'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    'checkout?': UrlSchema.describe(
      'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
    ),
    'mobileAppCheckout?': UrlSchema.describe(
      'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
    ),
    'changePaymentState?': UrlNullableSchema.describe(
      'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
    ),
    dashboard: UrlSchema.describe('Direct link to the payment in the Mollie Dashboard.'),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
    ),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
    ),
    'captures?': UrlSchema.describe(
      'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
    ),
    'settlement?': UrlSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
    ),
    'customer?': UrlSchema.describe('The API resource URL of the [customer](get-customer).'),
    'mandate?': UrlSchema.describe('The API resource URL of the [mandate](get-mandate).'),
    'subscription?': UrlSchema.describe(
      'The API resource URL of the [subscription](get-subscription).',
    ),
    'order?': UrlSchema.describe(
      'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
    ),
    'terminal?': UrlSchema.describe(
      'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
    ),
    'documentation?': UrlSchema,
    'status?': UrlSchema.describe(
      'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
    ),
    'payOnline?': UrlSchema.describe(
      'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPayment = typeof EntityPaymentSchema.infer

export const MethodSchema = type(
  type.enumerated(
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
  ),
).or('null')

export type Method = typeof MethodSchema.infer

export const PaymentLineTypeResponseSchema = type(
  "'physical' | 'digital' | 'shipping_fee' | 'discount' | 'store_credit' | 'gift_card' | 'surcharge' | 'tip'",
).describe(
  'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
)

export type PaymentLineTypeResponse = typeof PaymentLineTypeResponseSchema.infer

export const LineCategoriesResponseSchema = type(
  "'eco' | 'gift' | 'meal' | 'sport_culture' | 'additional' | 'consume'",
)

export type LineCategoriesResponse = typeof LineCategoriesResponseSchema.infer

export const PaymentLineItemResponseSchema = type({
  'type?': PaymentLineTypeResponseSchema,
  description: type('string').describe(
    'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  ),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  'quantityUnit?': type('string').describe(
    'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
  ),
  unitPrice: AmountSchema.describe(
    'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  ),
  'discountAmount?': AmountSchema.describe(
    'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  ),
  totalAmount: AmountSchema.describe(
    'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  ),
  'vatRate?': type('string').describe(
    'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
  ),
  'vatAmount?': AmountSchema.describe(
    'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  ),
  'sku?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The SKU, EAN, ISBN or UPC of the product sold.'),
  'categories?': type(LineCategoriesResponseSchema)
    .array()
    .describe(
      'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
    ),
  'imageUrl?': type('string').describe('A link pointing to an image of the product sold.'),
  'productUrl?': type('string').describe(
    'A link pointing to the product page in your web shop of the product sold.',
  ),
})

export type PaymentLineItemResponse = typeof PaymentLineItemResponseSchema.infer

export const LocaleResponseSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe('Sets the language for customer-facing content and communications.')

export type LocaleResponse = typeof LocaleResponseSchema.infer

export const CaptureModeResponseSchema = type("'automatic' | 'manual' | null").describe(
  'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
)

export type CaptureModeResponse = typeof CaptureModeResponseSchema.infer

export const RouteDestinationTypeResponseSchema = type("'organization'").describe(
  'The type of destination. Currently only the destination type `organization` is supported.',
)

export type RouteDestinationTypeResponse = typeof RouteDestinationTypeResponseSchema.infer

export const EntityPaymentRouteResponseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
  ),
  id: RouteTokenSchema.describe(
    'The identifier uniquely referring to this route. Mollie will always refer to the route by this ID.\nExample: `rt_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  mode: ModeSchema,
  amount: AmountSchema.describe(
    'The portion of the total payment amount being routed. Currently only `EUR` payments can be routed.',
  ),
  destination: type({
    type: RouteDestinationTypeResponseSchema,
    organizationId: OrganizationTokenSchema.describe(
      'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    ),
  }).describe('The destination of this portion of the payment.'),
  createdAt: type('string').describe(
    'The date and time when the route was created. The date is given in ISO 8601 format.',
  ),
  'releaseDate?': type('string | null').describe(
    'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
  ),
  _links: type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that belong to this route.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPaymentRouteResponse = typeof EntityPaymentRouteResponseSchema.infer

export const SequenceTypeResponseSchema = type("'oneoff' | 'first' | 'recurring'")

export type SequenceTypeResponse = typeof SequenceTypeResponseSchema.infer

export const EntityPaymentResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
  ),
  'id?': PaymentTokenSchema.describe(
    'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    ),
  'amount?': AmountSchema.describe(
    'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  ),
  'amountRefunded?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
    ),
  ),
  'amountRemaining?': type(AmountSchema).and(
    type('unknown').describe(
      'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
    ),
  ),
  'amountCaptured?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already captured for this payment. Only available when this payment supports captures.',
    ),
  ),
  'amountChargedBack?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
    ),
  ),
  'redirectUrl?': type('string | null').describe(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  ),
  'cancelUrl?': type('string | null').describe(
    'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  ),
  'webhookUrl?': type('string | null').describe(
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  ),
  'lines?': type(
    type(
      type(PaymentLineItemResponseSchema).and(
        type({
          'recurring?': RecurringLineItemSchema.describe(
            'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          ),
        }),
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    ),
  'billingAddress?': type(PaymentAddressSchema)
    .and(
      type({
        'organizationName?': type('unknown').describe(
          'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
        ),
      }),
    )
    .describe(
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  ),
  'locale?': type(LocaleResponseSchema)
    .or('null')
    .describe(
      'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    ),
  'countryCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe(
      "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
    ),
  'method?': 'unknown',
  'issuer?': type('string | null').describe(
    '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
  ),
  'restrictPaymentMethodsToCountry?': type('string | null').describe(
    "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  ),
  'metadata?': MetadataSchema,
  'captureMode?': CaptureModeResponseSchema,
  'captureDelay?': type(type('string').and(/^\d+ (hours?|days?)$/))
    .or('null')
    .describe(
      "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
    ),
  'captureBefore?': type('string | null').describe(
    'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
  ),
  'applicationFee?': type(
    type({
      amount: AmountSchema.describe(
        "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      ),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
        ),
    }),
  )
    .or('null')
    .describe(
      "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    ),
  'routing?': type(type(EntityPaymentRouteResponseSchema).array())
    .or('null')
    .describe(
      "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    ),
  'sequenceType?': SequenceTypeResponseSchema.describe(
    "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  ),
  'subscriptionId?': type(SubscriptionTokenSchema)
    .or('null')
    .describe(
      'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
    ),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe(
      "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    ),
  'customerId?': type(CustomerTokenSchema)
    .or('null')
    .describe(
      'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
    ),
  'orderId?': type(OrderTokenSchema)
    .or('null')
    .describe(
      'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
    ),
  'status?': PaymentStatusSchema,
  'statusReason?': StatusReasonSchema,
  'isCancelable?': type('boolean | null').describe(
    'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
  ),
  'details?': PaymentDetailsSchema,
  'createdAt?': CreatedAtSchema,
  'authorizedAt?': type('string | null').describe(
    'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
  ),
  'paidAt?': type('string | null').describe(
    'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
  ),
  'expiresAt?': type('string | null').describe(
    'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
  ),
  'expiredAt?': type('string | null').describe(
    'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
  ),
  'failedAt?': type('string | null').describe(
    'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
  ),
  'dueDate?': type('string | null').describe(
    'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
  ),
  'storeCredentials?': type('boolean').describe(
    'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    'checkout?': UrlSchema.describe(
      'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
    ),
    'mobileAppCheckout?': UrlSchema.describe(
      'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
    ),
    'changePaymentState?': UrlNullableSchema.describe(
      'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
    ),
    dashboard: UrlSchema.describe('Direct link to the payment in the Mollie Dashboard.'),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
    ),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
    ),
    'captures?': UrlSchema.describe(
      'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
    ),
    'settlement?': UrlSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
    ),
    'customer?': UrlSchema.describe('The API resource URL of the [customer](get-customer).'),
    'mandate?': UrlSchema.describe('The API resource URL of the [mandate](get-mandate).'),
    'subscription?': UrlSchema.describe(
      'The API resource URL of the [subscription](get-subscription).',
    ),
    'order?': UrlSchema.describe(
      'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
    ),
    'terminal?': UrlSchema.describe(
      'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
    ),
    'documentation?': UrlSchema,
    'status?': UrlSchema.describe(
      'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
    ),
    'payOnline?': UrlSchema.describe(
      'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPaymentResponse = typeof EntityPaymentResponseSchema.infer

export const MethodResponseSchema = type(
  type.enumerated(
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
  ),
).or('null')

export type MethodResponse = typeof MethodResponseSchema.infer

export const PaymentResponseSchema = type(EntityPaymentResponseSchema).and(
  type({
    'method?': MethodResponseSchema.describe(
      'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
    ),
  }),
)

export type PaymentResponse = typeof PaymentResponseSchema.infer

export const SettlementModeSchema = type("'live'").describe(
  'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
)

export type SettlementMode = typeof SettlementModeSchema.infer

export const SettlementPaymentStatusSchema = type("'paid'").describe(
  "The payment's status. Settlement payments always have a status of `paid`.",
)

export type SettlementPaymentStatus = typeof SettlementPaymentStatusSchema.infer

export const SettlementPaymentResponseSchema = type(PaymentResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementPaymentStatusSchema,
    'settlementAmount?': type(AmountSchema).and(
      type('unknown').describe(
        'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
      ),
    ),
  }),
)

export type SettlementPaymentResponse = typeof SettlementPaymentResponseSchema.infer

export const CaptureStatusSchema = type("'pending' | 'succeeded' | 'failed'").describe(
  "The capture's status.",
)

export type CaptureStatus = typeof CaptureStatusSchema.infer

export const ShipmentTokenSchema = type('string').and(/^shp_.+$/)

export type ShipmentToken = typeof ShipmentTokenSchema.infer

export const EntityCaptureSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
  ),
  'id?': CaptureTokenSchema.describe(
    'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the capture.'),
  'amount?': AmountNullableSchema.describe(
    'The amount captured. If no amount is provided, the full authorized amount is captured.',
  ),
  'status?': CaptureStatusSchema,
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'shipmentId?': type(ShipmentTokenSchema)
    .or('null')
    .describe(
      'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
    ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
    ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this capture belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
    ),
    'shipment?': UrlNullableSchema.describe(
      "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityCapture = typeof EntityCaptureSchema.infer

export const CaptureStatusResponseSchema = type("'pending' | 'succeeded' | 'failed'").describe(
  "The capture's status.",
)

export type CaptureStatusResponse = typeof CaptureStatusResponseSchema.infer

export const EntityCaptureResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
  ),
  'id?': CaptureTokenSchema.describe(
    'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the capture.'),
  'amount?': AmountNullableSchema.describe(
    'The amount captured. If no amount is provided, the full authorized amount is captured.',
  ),
  'status?': CaptureStatusResponseSchema,
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'shipmentId?': type(ShipmentTokenSchema)
    .or('null')
    .describe(
      'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
    ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
    ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this capture belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
    ),
    'shipment?': UrlNullableSchema.describe(
      "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityCaptureResponse = typeof EntityCaptureResponseSchema.infer

export const CaptureResponseSchema = EntityCaptureResponseSchema

export type CaptureResponse = typeof CaptureResponseSchema.infer

export const SettlementCaptureStatusSchema = type("'succeeded'").describe(
  "The capture's status. Settlement captures always have a status of `succeeded`.",
)

export type SettlementCaptureStatus = typeof SettlementCaptureStatusSchema.infer

export const SettlementCaptureResponseSchema = type(CaptureResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementCaptureStatusSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount settled to your account for this capture, converted to the currency your account is settled in.',
    ),
  }),
)

export type SettlementCaptureResponse = typeof SettlementCaptureResponseSchema.infer

export const RefundStatusSchema = type(
  "'queued' | 'pending' | 'processing' | 'refunded' | 'failed' | 'canceled'",
)

export type RefundStatus = typeof RefundStatusSchema.infer

export const RefundExternalReferenceTypeSchema = type("'acquirer-reference'").describe(
  'Specifies the reference type',
)

export type RefundExternalReferenceType = typeof RefundExternalReferenceTypeSchema.infer

export const RefundRoutingReversalsSourceTypeSchema = type("'organization'").describe(
  'The type of source. Currently only the source type `organization` is supported.',
)

export type RefundRoutingReversalsSourceType = typeof RefundRoutingReversalsSourceTypeSchema.infer

export const EntityRefundSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
  ),
  'id?': RefundTokenSchema.describe(
    'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
  ),
  'mode?': ModeSchema,
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The description of the refund that may be shown to your customer, depending on the payment method used.',
    ),
  'amount?': AmountSchema.describe(
    'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  ),
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
    ),
  'status?': RefundStatusSchema,
  'createdAt?': CreatedAtSchema,
  'externalReference?': type({
    'type?': RefundExternalReferenceTypeSchema,
    'id?': type('string').describe('Unique reference from the payment provider'),
  }),
  'reverseRouting?': type('boolean | null').describe(
    '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
  ),
  'routingReversals?': type(
    type(
      type({
        'amount?': AmountSchema.describe('The amount that will be pulled back.'),
        'source?': type({
          'type?': RefundRoutingReversalsSourceTypeSchema,
          'organizationId?': OrganizationTokenSchema.describe(
            'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
          ),
        }).describe('Where the funds will be pulled back from.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this refund belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityRefund = typeof EntityRefundSchema.infer

export const RefundStatusResponseSchema = type(
  "'queued' | 'pending' | 'processing' | 'refunded' | 'failed' | 'canceled'",
)

export type RefundStatusResponse = typeof RefundStatusResponseSchema.infer

export const RefundExternalReferenceTypeResponseSchema = type("'acquirer-reference'").describe(
  'Specifies the reference type',
)

export type RefundExternalReferenceTypeResponse =
  typeof RefundExternalReferenceTypeResponseSchema.infer

export const RefundRoutingReversalsSourceTypeResponseSchema = type("'organization'").describe(
  'The type of source. Currently only the source type `organization` is supported.',
)

export type RefundRoutingReversalsSourceTypeResponse =
  typeof RefundRoutingReversalsSourceTypeResponseSchema.infer

export const EntityRefundResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
  ),
  'id?': RefundTokenSchema.describe(
    'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
  ),
  'mode?': ModeSchema,
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The description of the refund that may be shown to your customer, depending on the payment method used.',
    ),
  'amount?': AmountSchema.describe(
    'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  ),
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
    ),
  'status?': RefundStatusResponseSchema,
  'createdAt?': CreatedAtSchema,
  'externalReference?': type({
    'type?': RefundExternalReferenceTypeResponseSchema,
    'id?': type('string').describe('Unique reference from the payment provider'),
  }),
  'reverseRouting?': type('boolean | null').describe(
    '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
  ),
  'routingReversals?': type(
    type(
      type({
        'amount?': AmountSchema.describe('The amount that will be pulled back.'),
        'source?': type({
          'type?': RefundRoutingReversalsSourceTypeResponseSchema,
          'organizationId?': OrganizationTokenSchema.describe(
            'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
          ),
        }).describe('Where the funds will be pulled back from.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this refund belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityRefundResponse = typeof EntityRefundResponseSchema.infer

export const RefundResponseSchema = EntityRefundResponseSchema

export type RefundResponse = typeof RefundResponseSchema.infer

export const SettlementRefundStatusSchema = type("'refunded' | 'failed'").describe(
  "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
)

export type SettlementRefundStatus = typeof SettlementRefundStatusSchema.infer

export const SettlementRefundResponseSchema = type(RefundResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementRefundStatusSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
    ),
  }),
)

export type SettlementRefundResponse = typeof SettlementRefundResponseSchema.infer

export const EntityChargebackSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
  ),
  id: ChargebackTokenSchema.describe(
    'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
  ),
  amount: AmountSchema.describe('The amount charged back by the customer.'),
  'reason?': type(
    type({
      code: type('string').describe('Technical code provided by the bank.'),
      description: type('string').describe('A more detailed human-friendly description.'),
    }),
  )
    .or('null')
    .describe(
      'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
    ),
  paymentId: PaymentTokenSchema.describe(
    'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
    ),
  createdAt: CreatedAtSchema,
  'reversedAt?': type('string | null').describe(
    'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  _links: type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityChargeback = typeof EntityChargebackSchema.infer

export const SettlementChargebackResponseSchema = type(EntityChargebackSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
    ),
  }),
)

export type SettlementChargebackResponse = typeof SettlementChargebackResponseSchema.infer

export const InvoiceStatusSchema = type("'open' | 'paid' | 'overdue'").describe(
  'Status of the invoice.',
)

export type InvoiceStatus = typeof InvoiceStatusSchema.infer

export const EntityInvoiceSchema = type({
  resource: type('string').describe(
    'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
  ),
  id: InvoiceTokenSchema,
  reference: type('string').describe(
    'The reference number of the invoice. An example value would be: `2024.10000`.',
  ),
  vatNumber: type('string | null').describe(
    'The VAT number to which the invoice was issued to, if applicable.',
  ),
  status: InvoiceStatusSchema,
  netAmount: type(AmountSchema).and(
    type('unknown').describe('Total amount of the invoice, excluding VAT.'),
  ),
  vatAmount: type(AmountSchema).and(
    type('unknown').describe(
      'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
    ),
  ),
  grossAmount: type(AmountSchema).and(
    type('unknown').describe('Total amount of the invoice, including VAT.'),
  ),
  lines: type(
    type({
      period: type('string').describe(
        'The administrative period in `YYYY-MM` on which the line should be booked.',
      ),
      description: type('string').describe('Description of the product.'),
      count: type('number.integer').describe(
        'Number of products invoiced. For example, the number of payments.',
      ),
      vatPercentage: type('number.integer').describe(
        'VAT percentage rate that applies to this product.',
      ),
      amount: AmountSchema.describe('Line item amount excluding VAT.'),
    }),
  )
    .array()
    .describe('The collection of products which make up the invoice.'),
  issuedAt: type('string').describe('The invoice date in `YYYY-MM-DD` format.'),
  'paidAt?': type('string | null').describe(
    'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
  ),
  'dueAt?': type('string | null').describe(
    'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
  ),
  _links: type({
    'self?': UrlSchema.describe('URL to the current invoice resource.'),
    'pdf?': UrlSchema.describe('URL to a downloadable PDF of the invoice.'),
    'documentation?': UrlSchema.describe('URL to the API documentation.'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityInvoice = typeof EntityInvoiceSchema.infer

export const PermissionTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type PermissionToken = typeof PermissionTokenSchema.infer

export const EntityPermissionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
  ),
  id: PermissionTokenSchema.describe(
    'The identifier uniquely referring to this permission. Example: `payments.read`.',
  ),
  description: type('string').describe(
    'A short description of what kind of access the permission enables.',
  ),
  granted: type('boolean').describe(
    'Whether this permission is granted to the app by the organization.',
  ),
  _links: type({ self: UrlSchema, documentation: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPermission = typeof EntityPermissionSchema.infer

export const AddressSchema = type({
  streetAndNumber: type('string').describe('A street and street number.'),
  postalCode: type('string').describe(
    'A postal code. This field may be required if the provided country has a postal code system.',
  ),
  city: 'string',
  country: type('string').describe(
    'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  ),
})

export type Address = typeof AddressSchema.infer

export const OrganizationVatRegulationSchema = type(
  "'dutch' | 'british' | 'shifted' | null",
).describe(
  'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
)

export type OrganizationVatRegulation = typeof OrganizationVatRegulationSchema.infer

export const EntityOrganizationSchema = type({
  resource: type('string').describe(
    'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
  ),
  id: OrganizationTokenSchema,
  name: type('string').describe('The name of the organization.'),
  email: type('string').describe(
    'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
  ),
  locale: LocaleResponseSchema.describe(
    'The preferred locale of the merchant, as set in their Mollie dashboard.',
  ),
  'address?': AddressSchema.describe('The address of the organization.'),
  'registrationNumber?': type('string | null').describe(
    'The registration number of the organization at their local chamber of commerce.',
  ),
  'vatNumber?': type('string | null').describe(
    'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
  ),
  'vatRegulation?': OrganizationVatRegulationSchema,
  _links: type({
    'self?': UrlSchema,
    'dashboard?': UrlSchema.describe("Direct link to the organization's Mollie dashboard."),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityOrganization = typeof EntityOrganizationSchema.infer

export const ProfileStatusSchema = type("'unverified' | 'verified' | 'blocked'").describe(
  'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
)

export type ProfileStatus = typeof ProfileStatusSchema.infer

export const ProfileReviewStatusSchema = type("'pending' | 'rejected'").describe(
  'The status of the requested changes.',
)

export type ProfileReviewStatus = typeof ProfileReviewStatusSchema.infer

export const EntityProfileSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
  ),
  'id?': type('string').describe(
    'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string').describe(
    "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
  ),
  'website?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    ),
  'email?': type('string').describe(
    "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
  ),
  'phone?': type('string').describe(
    "The phone number associated with the profile's trade name or brand.",
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The products or services offered by the profile's website or application."),
  'countriesOfActivity?': type('string[]').describe(
    "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
  ),
  'businessCategory?': type('string | null').describe(
    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  ),
  'status?': ProfileStatusSchema,
  'review?': type({ 'status?': ProfileReviewStatusSchema }).describe(
    'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
  ),
  'createdAt?': CreatedAtSchema,
  '_links?': type({
    'self?': UrlSchema,
    'dashboard?': UrlSchema.describe('Link to the profile in the Mollie dashboard.'),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the chargebacks that belong to this profile.',
    ),
    'methods?': UrlSchema.describe(
      'The API resource URL of the methods that are enabled for this profile.',
    ),
    'payments?': UrlSchema.describe(
      'The API resource URL of the payments that belong to this profile.',
    ),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the refunds that belong to this profile.',
    ),
    'checkoutPreviewUrl?': UrlSchema.describe(
      'The hosted checkout preview URL. You need to be logged in to access this page.',
    ),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityProfile = typeof EntityProfileSchema.infer

export const BusinessCategorySchema = type('string | null').describe(
  "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
)

export type BusinessCategory = typeof BusinessCategorySchema.infer

export const ProfileStatusResponseSchema = type("'unverified' | 'verified' | 'blocked'").describe(
  'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
)

export type ProfileStatusResponse = typeof ProfileStatusResponseSchema.infer

export const ProfileReviewStatusResponseSchema = type("'pending' | 'rejected'").describe(
  'The status of the requested changes.',
)

export type ProfileReviewStatusResponse = typeof ProfileReviewStatusResponseSchema.infer

export const EntityProfileResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
  ),
  'id?': type('string').describe(
    'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string').describe(
    "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
  ),
  'website?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    ),
  'email?': type('string').describe(
    "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
  ),
  'phone?': type('string').describe(
    "The phone number associated with the profile's trade name or brand.",
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The products or services offered by the profile's website or application."),
  'countriesOfActivity?': type('string[]').describe(
    "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
  ),
  'businessCategory?': type('string | null').describe(
    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  ),
  'status?': ProfileStatusResponseSchema,
  'review?': type({ 'status?': ProfileReviewStatusResponseSchema }).describe(
    'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
  ),
  'createdAt?': CreatedAtSchema,
  '_links?': type({
    'self?': UrlSchema,
    'dashboard?': UrlSchema.describe('Link to the profile in the Mollie dashboard.'),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the chargebacks that belong to this profile.',
    ),
    'methods?': UrlSchema.describe(
      'The API resource URL of the methods that are enabled for this profile.',
    ),
    'payments?': UrlSchema.describe(
      'The API resource URL of the payments that belong to this profile.',
    ),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the refunds that belong to this profile.',
    ),
    'checkoutPreviewUrl?': UrlSchema.describe(
      'The hosted checkout preview URL. You need to be logged in to access this page.',
    ),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityProfileResponse = typeof EntityProfileResponseSchema.infer

export const ProfileResponseSchema = type(EntityProfileResponseSchema).and(
  type({
    businessCategory: type(BusinessCategorySchema).or('null'),
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    name: 'unknown',
    website: 'unknown',
    email: 'unknown',
    phone: 'unknown',
    status: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type ProfileResponse = typeof ProfileResponseSchema.infer

export const ProfileRequestSchema = type(EntityProfileSchema).and(
  type({ name: 'unknown', website: 'unknown', email: 'unknown', phone: 'unknown' }),
)

export type ProfileRequest = typeof ProfileRequestSchema.infer

export const OnboardingStatusSchema = type("'needs-data' | 'in-review' | 'completed'").describe(
  "The current status of the organization's onboarding process.",
)

export type OnboardingStatus = typeof OnboardingStatusSchema.infer

export const EntityOnboardingStatusSchema = type({
  resource: type('string').describe(
    'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
  ),
  name: type('string').describe('The name of the organization.'),
  status: OnboardingStatusSchema,
  canReceivePayments: type('boolean').describe('Whether the organization can receive payments.'),
  canReceiveSettlements: type('boolean').describe(
    'Whether the organization can receive settlements to their external bank account.',
  ),
  signedUpAt: type('string').describe(
    'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  _links: type({
    'self?': UrlSchema,
    'dashboard?': UrlSchema.describe(
      'Direct link to the onboarding process in the Mollie dashboard. The merchant can be redirected to this page to\ncomplete their onboarding.',
    ),
    'organization?': UrlSchema.describe('The API resource URL of the organization.'),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityOnboardingStatus = typeof EntityOnboardingStatusSchema.infer

export const OnboardingVatRegulationSchema = type(
  "'dutch' | 'british' | 'shifted' | null",
).describe(
  'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
)

export type OnboardingVatRegulation = typeof OnboardingVatRegulationSchema.infer

export const CapabilityStatusSchema = type("'unrequested' | 'enabled' | 'disabled' | 'pending'")

export type CapabilityStatus = typeof CapabilityStatusSchema.infer

export const CapabilityStatusReasonSchema = type(
  "'requirement-past-due' | 'onboarding-information-needed' | null",
)

export type CapabilityStatusReason = typeof CapabilityStatusReasonSchema.infer

export const CapabilityRequirementStatusSchema = type(
  "'currently-due' | 'past-due' | 'requested'",
).describe(
  'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
)

export type CapabilityRequirementStatus = typeof CapabilityRequirementStatusSchema.infer

export const EntityCapabilityRequirementSchema = type({
  id: type('string').describe(
    'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
  ),
  status: CapabilityRequirementStatusSchema,
  dueDate: type('string | null').describe(
    'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
  ),
  _links: type({
    'dashboard?': UrlSchema.describe(
      'If known, a deep link to the Mollie dashboard of the client, where the requirement can be fulfilled.\nFor example, where necessary documents are to be uploaded.',
    ),
  }),
})

export type EntityCapabilityRequirement = typeof EntityCapabilityRequirementSchema.infer

export const EntityCapabilitySchema = type({
  resource: type('string').describe('Always the word `capability` for this resource type.'),
  name: type('string').describe(
    'A unique name for this capability like `payments` / `settlements`.',
  ),
  status: CapabilityStatusSchema,
  statusReason: CapabilityStatusReasonSchema,
  requirements: type(EntityCapabilityRequirementSchema).array(),
})

export type EntityCapability = typeof EntityCapabilitySchema.infer

export const EntityClientSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
  ),
  id: OrganizationTokenSchema.describe(
    'The identifier uniquely referring to this client. Example: `org_12345678`.',
  ),
  'commission?': type(type({ 'count?': type('number.integer').describe('The commission count.') }))
    .or('null')
    .describe('The commission object.'),
  'organizationCreatedAt?': type('string').describe(
    'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  _links: type({
    self: UrlSchema,
    'organization?': UrlSchema.describe("The API resource URL of the client's organization."),
    'onboarding?': UrlSchema.describe("The API resource URL of the client's onboarding status."),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityClient = typeof EntityClientSchema.infer

export const EntityClientLinkSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
  ),
  'id?': type('string').describe(
    'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
  ),
  'owner?': type({
    email: type('string').describe(
      'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    ),
    givenName: type('string').describe('The given name (first name) of your customer.'),
    familyName: type('string').describe('The family name (surname) of your customer.'),
    'locale?': type(LocaleResponseSchema)
      .or('null')
      .describe(
        'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
      ),
  }).describe('Personal data of your customer.'),
  'name?': type('string').describe('Name of the organization.'),
  'address?': type({
    'streetAndNumber?': type('string | null').describe(
      'The street name and house number of the organization.',
    ),
    'postalCode?': type('string | null').describe(
      'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
    ),
    'city?': type('string | null').describe(
      'The city of the organization. Required if a street address is provided.',
    ),
    country: type('string').describe(
      'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  }).describe('Address of the organization.'),
  'registrationNumber?': type('string | null').describe(
    'The registration number of the organization at their local chamber of commerce.',
  ),
  'vatNumber?': type('string | null').describe(
    'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
  ),
  'legalEntity?': type('string').describe(
    'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
  ),
  'registrationOffice?': type('string').describe(
    'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
  ),
  'incorporationDate?': type('string | null').describe(
    'The incorporation date of the organization (format `YYYY-MM-DD`)',
  ),
  '_links?': type({
    'self?': UrlSchema,
    'clientLink?': UrlSchema.describe(
      'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
    ),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityClientLink = typeof EntityClientLinkSchema.infer

export const ClientLinkRequestSchema = type(EntityClientLinkSchema).and(
  type({ owner: 'unknown', name: 'unknown', address: 'unknown' }),
)

export type ClientLinkRequest = typeof ClientLinkRequestSchema.infer

export const EntityClientLinkResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
  ),
  'id?': type('string').describe(
    'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
  ),
  'owner?': type({
    email: type('string').describe(
      'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    ),
    givenName: type('string').describe('The given name (first name) of your customer.'),
    familyName: type('string').describe('The family name (surname) of your customer.'),
    'locale?': type(LocaleResponseSchema)
      .or('null')
      .describe(
        'Preset the language to be used for the login screen, if applicable. For the consent screen, the preferred\nlanguage of the logged in merchant will be used and this parameter is ignored.\n\nWhen this parameter is omitted, the browser language will be used instead.',
      ),
  }).describe('Personal data of your customer.'),
  'name?': type('string').describe('Name of the organization.'),
  'address?': type({
    'streetAndNumber?': type('string | null').describe(
      'The street name and house number of the organization.',
    ),
    'postalCode?': type('string | null').describe(
      'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
    ),
    'city?': type('string | null').describe(
      'The city of the organization. Required if a street address is provided.',
    ),
    country: type('string').describe(
      'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
  }).describe('Address of the organization.'),
  'registrationNumber?': type('string | null').describe(
    'The registration number of the organization at their local chamber of commerce.',
  ),
  'vatNumber?': type('string | null').describe(
    'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
  ),
  'legalEntity?': type('string').describe(
    'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
  ),
  'registrationOffice?': type('string').describe(
    'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
  ),
  'incorporationDate?': type('string | null').describe(
    'The incorporation date of the organization (format `YYYY-MM-DD`)',
  ),
  '_links?': type({
    'self?': UrlSchema,
    'clientLink?': UrlSchema.describe(
      'The link you can send your customer to, where they can either log in and link their account, or sign up and\nproceed with onboarding.',
    ),
    'documentation?': UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityClientLinkResponse = typeof EntityClientLinkResponseSchema.infer

export const ClientLinkResponseSchema = type(EntityClientLinkResponseSchema).and(
  type({ resource: 'unknown', id: 'unknown', _links: 'unknown' }),
)

export type ClientLinkResponse = typeof ClientLinkResponseSchema.infer

export const WebhookEventTypesSchema = type
  .enumerated(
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
  )
  .describe(
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  )

export type WebhookEventTypes = typeof WebhookEventTypesSchema.infer

export const WebhookStatusSchema = type("'enabled' | 'blocked' | 'disabled' | 'deleted'").describe(
  "The subscription's current status.",
)

export type WebhookStatus = typeof WebhookStatusSchema.infer

export const WebhookEventTypesResponseSchema = type
  .enumerated(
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
  )
  .describe(
    "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
  )

export type WebhookEventTypesResponse = typeof WebhookEventTypesResponseSchema.infer

export const EntityWebhookSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
  ),
  id: type('string').describe('The identifier uniquely referring to this subscription.'),
  url: type('string').describe("The subscription's events destination."),
  profileId: type('string | null').describe(
    'The identifier uniquely referring to the profile that created the subscription.',
  ),
  createdAt: type('string').describe("The subscription's date time of creation."),
  name: type('string').describe("The subscription's name."),
  eventTypes: type(WebhookEventTypesResponseSchema)
    .array()
    .describe('The events types that are subscribed.'),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: type({ self: UrlSchema, documentation: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityWebhook = typeof EntityWebhookSchema.infer

export const OauthTestmodeCreateSchema = type('boolean').describe(
  'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
)

export type OauthTestmodeCreate = typeof OauthTestmodeCreateSchema.infer

export const CreateWebhookSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
  ),
  id: type('string').describe('The identifier uniquely referring to this subscription.'),
  url: type('string').describe("The subscription's events destination."),
  profileId: type('string | null').describe(
    'The identifier uniquely referring to the profile that created the subscription.',
  ),
  createdAt: type('string').describe("The subscription's date time of creation."),
  name: type('string').describe("The subscription's name."),
  eventTypes: type(WebhookEventTypesResponseSchema)
    .array()
    .describe('The events types that are subscribed.'),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  webhookSecret: type('string').describe("The subscription's secret."),
  _links: type({ self: UrlSchema, documentation: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type CreateWebhook = typeof CreateWebhookSchema.infer

export const WebhookTokenSchema = type('string').and(/^hook_.+$/)

export type WebhookToken = typeof WebhookTokenSchema.infer

export const OauthTestmodeSchema = type('boolean').describe(
  'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
)

export type OauthTestmode = typeof OauthTestmodeSchema.infer

export const TestmodePatchSchema = type('boolean').describe(
  'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
)

export type TestmodePatch = typeof TestmodePatchSchema.infer

export const WebhookEventTokenSchema = type('string').and(/^event_.+$/)

export type WebhookEventToken = typeof WebhookEventTokenSchema.infer

export const PaymentLinkTokenSchema = type('string').and(/^pl_.+$/)

export type PaymentLinkToken = typeof PaymentLinkTokenSchema.infer

export const PaymentLinkMethodSchema = type.enumerated(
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
)

export type PaymentLinkMethod = typeof PaymentLinkMethodSchema.infer

export const PaymentLinkMethodsSchema = type(type(PaymentLinkMethodSchema).array())
  .or('null')
  .describe(
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  )

export type PaymentLinkMethods = typeof PaymentLinkMethodsSchema.infer

export const PaymentLinkSequenceTypeSchema = type("'oneoff' | 'first'")

export type PaymentLinkSequenceType = typeof PaymentLinkSequenceTypeSchema.infer

export const PaymentLinkMethodResponseSchema = type.enumerated(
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
)

export type PaymentLinkMethodResponse = typeof PaymentLinkMethodResponseSchema.infer

export const PaymentLinkMethodsResponseSchema = type(type(PaymentLinkMethodResponseSchema).array())
  .or('null')
  .describe(
    'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  )

export type PaymentLinkMethodsResponse = typeof PaymentLinkMethodsResponseSchema.infer

export const PaymentLinkSequenceTypeResponseSchema = type("'oneoff' | 'first'")

export type PaymentLinkSequenceTypeResponse = typeof PaymentLinkSequenceTypeResponseSchema.infer

export const EntityPaymentLinkSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
  ),
  'id?': PaymentLinkTokenSchema.describe(
    'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
    ),
  'amount?': AmountNullableSchema.describe(
    'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
  ),
  'minimumAmount?': AmountNullableSchema.describe(
    'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
  ),
  'archived?': type('boolean').describe(
    'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
  ),
  'redirectUrl?': type('string | null').describe(
    'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
  ),
  'webhookUrl?': type('string | null').describe(
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  ),
  'lines?': type(type(PaymentLineItemResponseSchema).array())
    .or('null')
    .describe(
      'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
    ),
  'billingAddress?': PaymentAddressSchema.describe(
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
  ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  ),
  'profileId?': type('string | null').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  'reusable?': type('boolean | null').describe(
    'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
  ),
  'createdAt?': CreatedAtSchema,
  'paidAt?': type('string | null').describe(
    'The date and time the payment link became paid, in ISO 8601 format.',
  ),
  'expiresAt?': type('string | null').describe(
    'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
  ),
  'allowedMethods?': PaymentLinkMethodsResponseSchema,
  'applicationFee?': type({
    amount: AmountSchema.describe(
      "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
    ),
    description: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
      ),
  }).describe(
    "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
  ),
  'sequenceType?': PaymentLinkSequenceTypeResponseSchema.describe(
    'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
  ),
  'customerId?': type('string | null').describe(
    '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    paymentLink: UrlSchema.describe(
      'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPaymentLink = typeof EntityPaymentLinkSchema.infer

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export type PaymentLinkResponse = typeof PaymentLinkResponseSchema.infer

export const PayoutStatusSchema = type(
  "'requested' | 'initiated' | 'processing-at-bank' | 'completed' | 'failed' | 'canceled'",
).describe('The status of the payout.')

export type PayoutStatus = typeof PayoutStatusSchema.infer

export const PayoutStatusReasonCodeSchema = type(
  "'requested' | 'initiated' | 'processing_at_bank' | 'completed' | 'canceled' | 'failed' | 'insufficient_funds' | 'returned' | 'invalid_request' | 'organization_inactive' | 'payouts_blocked' | 'bank_processing_failed' | 'balance_not_found' | 'expired'",
).describe("A machine-readable code describing the reason for the payout's current status.")

export type PayoutStatusReasonCode = typeof PayoutStatusReasonCodeSchema.infer

export const PayoutStatusReasonSchema = type({
  code: PayoutStatusReasonCodeSchema,
  message: type('string').describe('A human-readable description of the status reason.'),
}).describe("The reason for the payout's current status.")

export type PayoutStatusReason = typeof PayoutStatusReasonSchema.infer

export const EntityPayoutSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
  ),
  id: type('string').describe(
    'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
  ),
  balanceId: type('string').describe(
    'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  ),
  'amount?': AmountNullableSchema.describe(
    'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The description that will appear on the bank statement for this payout.'),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  'initiatedAt?': type('string | null').describe(
    'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
  ),
  'completedAt?': type('string | null').describe(
    'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
  ),
  mode: ModeSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema.describe('The URL to the current resource.'),
    documentation: UrlSchema.describe('The URL to the documentation of the current resource.'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPayout = typeof EntityPayoutSchema.infer

export const SalesInvoiceTokenSchema = type('string').and(/^invoice_.+$/)

export type SalesInvoiceToken = typeof SalesInvoiceTokenSchema.infer

export const SalesInvoiceEInvoiceStatusSchema = type("'issuing' | 'issued' | 'failed'").describe(
  'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
)

export type SalesInvoiceEInvoiceStatus = typeof SalesInvoiceEInvoiceStatusSchema.infer

export const SalesInvoiceVatSchemeSchema = type("'standard' | 'one-stop-shop'").describe(
  'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
)

export type SalesInvoiceVatScheme = typeof SalesInvoiceVatSchemeSchema.infer

export const SalesInvoiceVatModeSchema = type("'exclusive' | 'inclusive'").describe(
  'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
)

export type SalesInvoiceVatMode = typeof SalesInvoiceVatModeSchema.infer

export const SalesInvoicePaymentTermSchema = type(
  "'7 days' | '14 days' | '30 days' | '45 days' | '60 days' | '90 days' | '120 days' | null",
).describe('The payment term to be set on the invoice.')

export type SalesInvoicePaymentTerm = typeof SalesInvoicePaymentTermSchema.infer

export const SalesInvoiceEmailDetailsSchema = type(
  type({
    subject: type('string').describe('The subject of the email to be sent.'),
    body: type('string').describe(
      'The body of the email to be sent. To add newline characters, you can use `\\n`.',
    ),
  }),
).or('null')

export type SalesInvoiceEmailDetails = typeof SalesInvoiceEmailDetailsSchema.infer

export const SalesInvoiceRecipientTypeSchema = type("'consumer' | 'business'").describe(
  'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
)

export type SalesInvoiceRecipientType = typeof SalesInvoiceRecipientTypeSchema.infer

export const SalesInvoiceRecipientLocaleSchema = type(
  "'en_US' | 'en_GB' | 'nl_NL' | 'nl_BE' | 'de_DE' | 'de_AT' | 'de_CH' | 'fr_FR' | 'fr_BE'",
).describe(
  'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
)

export type SalesInvoiceRecipientLocale = typeof SalesInvoiceRecipientLocaleSchema.infer

export const SalesInvoiceRecipientSchema = type(
  type({
    type: SalesInvoiceRecipientTypeSchema,
    'title?': type('string | null').describe(
      'The title of the `consumer` type recipient, for example Mr. or Mrs..',
    ),
    'givenName?': type('string | null').describe(
      'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
    ),
    'familyName?': type('string | null').describe(
      'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
    ),
    'organizationName?': type('string | null').describe(
      'The trading name of the `business` type recipient.',
    ),
    'organizationNumber?': type('string | null').describe(
      'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
    ),
    'vatNumber?': type('string | null').describe(
      'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
    ),
    email: type('string').describe(
      'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    ),
    'phone?': type('string | null').describe('The phone number of the recipient.'),
    streetAndNumber: type('string').describe('A street and street number.'),
    'streetAdditional?': type('string | null').describe(
      'Any additional addressing details, for example an apartment number.',
    ),
    postalCode: type('string').describe('A postal code.'),
    city: type('string').describe("The recipient's city."),
    'region?': type('string | null').describe("The recipient's region."),
    country: type('string').describe(
      'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
    locale: SalesInvoiceRecipientLocaleSchema,
  }),
).or('null')

export type SalesInvoiceRecipient = typeof SalesInvoiceRecipientSchema.infer

export const SalesInvoiceDiscountTypeSchema =
  type("'amount' | 'percentage'").describe('The type of discount.')

export type SalesInvoiceDiscountType = typeof SalesInvoiceDiscountTypeSchema.infer

export const SalesInvoiceDiscountSchema = type(
  type({
    type: SalesInvoiceDiscountTypeSchema,
    value: type('string').describe(
      'A string containing an exact monetary amount in the given currency, or the percentage.',
    ),
  }),
).or('null')

export type SalesInvoiceDiscount = typeof SalesInvoiceDiscountSchema.infer

export const SalesInvoiceLineItemSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  vatRate: type('string').describe('The vat rate to be applied to this line item.'),
  unitPrice: AmountSchema.describe(
    'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  ),
  'discount?': SalesInvoiceDiscountSchema.describe('The discount to be applied to the line item.'),
})

export type SalesInvoiceLineItem = typeof SalesInvoiceLineItemSchema.infer

export const EntitySalesInvoiceSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
  ),
  'id?': SalesInvoiceTokenSchema.describe(
    'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
  ),
  'mode?': ModeSchema,
  'testmode?': TestmodeCreateSchema,
  'invoiceNumber?': type('string | null').describe(
    'When issued, an invoice number will be set for the sales invoice.',
  ),
  'profileId?': type('string | null').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  'status?': 'string',
  'eInvoiceStatus?': SalesInvoiceEInvoiceStatusSchema,
  'vatScheme?': SalesInvoiceVatSchemeSchema,
  'vatMode?': SalesInvoiceVatModeSchema,
  'memo?': type('string | null').describe(
    'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
  ),
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe(
      'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    ),
  'paymentTerm?': SalesInvoicePaymentTermSchema,
  'paymentDetails?': type('unknown').describe(
    'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
  ),
  'emailDetails?': SalesInvoiceEmailDetailsSchema.describe(
    'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  ),
  'customerId?': type('string').describe(
    'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'mandateId?': type('string').describe(
    'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'recipientIdentifier?': type('string').describe(
    "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
  ),
  'recipient?': SalesInvoiceRecipientSchema,
  'lines?': type(type(SalesInvoiceLineItemSchema).array())
    .or('null')
    .describe(
      'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    ),
  'discount?': SalesInvoiceDiscountSchema.describe(
    'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  ),
  'isEInvoice?': type('boolean').describe(
    "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
  ),
  'amountDue?': type(AmountSchema).and(
    type('unknown').describe('The amount that is left to be paid.'),
  ),
  'subtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT before discounts.'),
  ),
  'totalAmount?': type(AmountSchema).and(type('unknown').describe('The total amount with VAT.')),
  'totalVatAmount?': type(AmountSchema).and(type('unknown').describe('The total VAT amount.')),
  'discountedSubtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT after discounts.'),
  ),
  'createdAt?': CreatedAtSchema,
  'issuedAt?': type('string | null').describe(
    'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'paidAt?': type('string | null').describe(
    'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'dueAt?': type('string | null').describe(
    'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  '_links?': type({
    'self?': UrlSchema,
    'invoicePayment?': UrlSchema.describe(
      'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
    ),
    'pdfLink?': type(UrlSchema)
      .or('null')
      .describe('The URL the invoice is available at, if generated.'),
    'documentation?': UrlSchema,
    'next?': type(UrlSchema).or('null'),
    'previous?': type(UrlSchema).or('null'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySalesInvoice = typeof EntitySalesInvoiceSchema.infer

export const SalesInvoiceStatusResponseSchema = type(
  "'draft' | 'issuing' | 'issued' | 'pending-payment' | 'paid' | 'overdue' | 'payment-reversed' | 'cancelled' | 'expired' | 'failed'",
).describe('The current status of the invoice.')

export type SalesInvoiceStatusResponse = typeof SalesInvoiceStatusResponseSchema.infer

export const SalesInvoicePaymentDetailsSourceSchema = type(
  "'manual' | 'payment-link' | 'payment'",
).describe('The way through which the invoice is to be set to paid.')

export type SalesInvoicePaymentDetailsSource = typeof SalesInvoicePaymentDetailsSourceSchema.infer

export const SalesInvoicePaymentDetailsSchema = type({
  source: SalesInvoicePaymentDetailsSourceSchema,
  'sourceReference?': type('string | null').describe(
    'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
  ),
})

export type SalesInvoicePaymentDetails = typeof SalesInvoicePaymentDetailsSchema.infer

export const SalesInvoiceVatSchemeResponseSchema = type("'standard' | 'one-stop-shop'").describe(
  'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
)

export type SalesInvoiceVatSchemeResponse = typeof SalesInvoiceVatSchemeResponseSchema.infer

export const SalesInvoiceVatModeResponseSchema = type("'exclusive' | 'inclusive'").describe(
  'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
)

export type SalesInvoiceVatModeResponse = typeof SalesInvoiceVatModeResponseSchema.infer

export const SalesInvoicePaymentTermResponseSchema = type(
  "'7 days' | '14 days' | '30 days' | '45 days' | '60 days' | '90 days' | '120 days' | null",
).describe('The payment term to be set on the invoice.')

export type SalesInvoicePaymentTermResponse = typeof SalesInvoicePaymentTermResponseSchema.infer

export const SalesInvoiceRecipientTypeResponseSchema = type("'consumer' | 'business'").describe(
  'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
)

export type SalesInvoiceRecipientTypeResponse = typeof SalesInvoiceRecipientTypeResponseSchema.infer

export const SalesInvoiceRecipientLocaleResponseSchema = type(
  "'en_US' | 'en_GB' | 'nl_NL' | 'nl_BE' | 'de_DE' | 'de_AT' | 'de_CH' | 'fr_FR' | 'fr_BE'",
).describe(
  'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
)

export type SalesInvoiceRecipientLocaleResponse =
  typeof SalesInvoiceRecipientLocaleResponseSchema.infer

export const SalesInvoiceRecipientResponseSchema = type(
  type({
    type: SalesInvoiceRecipientTypeResponseSchema,
    'title?': type('string | null').describe(
      'The title of the `consumer` type recipient, for example Mr. or Mrs..',
    ),
    'givenName?': type('string | null').describe(
      'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
    ),
    'familyName?': type('string | null').describe(
      'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
    ),
    'organizationName?': type('string | null').describe(
      'The trading name of the `business` type recipient.',
    ),
    'organizationNumber?': type('string | null').describe(
      'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
    ),
    'vatNumber?': type('string | null').describe(
      'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
    ),
    email: type('string').describe(
      'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    ),
    'phone?': type('string | null').describe('The phone number of the recipient.'),
    streetAndNumber: type('string').describe('A street and street number.'),
    'streetAdditional?': type('string | null').describe(
      'Any additional addressing details, for example an apartment number.',
    ),
    postalCode: type('string').describe('A postal code.'),
    city: type('string').describe("The recipient's city."),
    'region?': type('string | null').describe("The recipient's region."),
    country: type('string').describe(
      'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    ),
    locale: SalesInvoiceRecipientLocaleResponseSchema,
  }),
).or('null')

export type SalesInvoiceRecipientResponse = typeof SalesInvoiceRecipientResponseSchema.infer

export const SalesInvoiceDiscountTypeResponseSchema =
  type("'amount' | 'percentage'").describe('The type of discount.')

export type SalesInvoiceDiscountTypeResponse = typeof SalesInvoiceDiscountTypeResponseSchema.infer

export const SalesInvoiceDiscountResponseSchema = type(
  type({
    type: SalesInvoiceDiscountTypeResponseSchema,
    value: type('string').describe(
      'A string containing an exact monetary amount in the given currency, or the percentage.',
    ),
  }),
).or('null')

export type SalesInvoiceDiscountResponse = typeof SalesInvoiceDiscountResponseSchema.infer

export const SalesInvoiceLineItemResponseSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('A description of the line item. For example *LEGO 4440 Forest Police Station*.'),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  vatRate: type('string').describe('The vat rate to be applied to this line item.'),
  unitPrice: AmountSchema.describe(
    'The price of a single item excluding VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nThe unit price can be zero in case of free items.',
  ),
  'discount?': SalesInvoiceDiscountResponseSchema.describe(
    'The discount to be applied to the line item.',
  ),
})

export type SalesInvoiceLineItemResponse = typeof SalesInvoiceLineItemResponseSchema.infer

export const EntitySalesInvoiceResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
  ),
  'id?': SalesInvoiceTokenSchema.describe(
    'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
  ),
  'mode?': ModeSchema,
  'testmode?': TestmodeCreateSchema,
  'invoiceNumber?': type('string | null').describe(
    'When issued, an invoice number will be set for the sales invoice.',
  ),
  'profileId?': type('string | null').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  'status?': 'string',
  'eInvoiceStatus?': SalesInvoiceEInvoiceStatusSchema,
  'vatScheme?': SalesInvoiceVatSchemeResponseSchema,
  'vatMode?': SalesInvoiceVatModeResponseSchema,
  'memo?': type('string | null').describe(
    'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
  ),
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe(
      'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    ),
  'paymentTerm?': SalesInvoicePaymentTermResponseSchema,
  'paymentDetails?': type('unknown').describe(
    'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
  ),
  'emailDetails?': SalesInvoiceEmailDetailsSchema.describe(
    'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  ),
  'customerId?': type('string').describe(
    'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'mandateId?': type('string').describe(
    'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'recipientIdentifier?': type('string').describe(
    "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
  ),
  'recipient?': SalesInvoiceRecipientResponseSchema,
  'lines?': type(type(SalesInvoiceLineItemResponseSchema).array())
    .or('null')
    .describe(
      'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    ),
  'discount?': SalesInvoiceDiscountResponseSchema.describe(
    'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  ),
  'isEInvoice?': type('boolean').describe(
    "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
  ),
  'amountDue?': type(AmountSchema).and(
    type('unknown').describe('The amount that is left to be paid.'),
  ),
  'subtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT before discounts.'),
  ),
  'totalAmount?': type(AmountSchema).and(type('unknown').describe('The total amount with VAT.')),
  'totalVatAmount?': type(AmountSchema).and(type('unknown').describe('The total VAT amount.')),
  'discountedSubtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT after discounts.'),
  ),
  'createdAt?': CreatedAtSchema,
  'issuedAt?': type('string | null').describe(
    'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'paidAt?': type('string | null').describe(
    'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'dueAt?': type('string | null').describe(
    'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  '_links?': type({
    'self?': UrlSchema,
    'invoicePayment?': UrlSchema.describe(
      'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
    ),
    'pdfLink?': type(UrlSchema)
      .or('null')
      .describe('The URL the invoice is available at, if generated.'),
    'documentation?': UrlSchema,
    'next?': type(UrlSchema).or('null'),
    'previous?': type(UrlSchema).or('null'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySalesInvoiceResponse = typeof EntitySalesInvoiceResponseSchema.infer

export const SalesInvoicePaymentDetailsSourceResponseSchema = type(
  "'manual' | 'payment-link' | 'payment'",
).describe('The way through which the invoice is to be set to paid.')

export type SalesInvoicePaymentDetailsSourceResponse =
  typeof SalesInvoicePaymentDetailsSourceResponseSchema.infer

export const SalesInvoicePaymentDetailsResponseSchema = type({
  source: SalesInvoicePaymentDetailsSourceResponseSchema,
  'sourceReference?': type('string | null').describe(
    'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
  ),
})

export type SalesInvoicePaymentDetailsResponse =
  typeof SalesInvoicePaymentDetailsResponseSchema.infer

export const SalesInvoiceResponseSchema = type(EntitySalesInvoiceResponseSchema).and(
  type({
    'status?': SalesInvoiceStatusResponseSchema,
    'paymentDetails?': type(SalesInvoicePaymentDetailsResponseSchema)
      .array()
      .describe(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
  }),
)

export type SalesInvoiceResponse = typeof SalesInvoiceResponseSchema.infer

export const BusinessAccountTransferTokenSchema = type('string').and(/^batrf_.+$/)

export type BusinessAccountTransferToken = typeof BusinessAccountTransferTokenSchema.infer

export const TransferPartySchema = type({
  fullName: type('string').describe('The full name of the account holder.'),
  account: type({
    iban: type('string').describe(
      'The IBAN (International Bank Account Number) of the account holder.',
    ),
  }).describe('The bank account details of the party.'),
}).describe(
  "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
)

export type TransferParty = typeof TransferPartySchema.infer

export const BusinessAccountTransactionTokenSchema = type('string').and(/^batr_.+$/)

export type BusinessAccountTransactionToken = typeof BusinessAccountTransactionTokenSchema.infer

export const TransferSchemeTypeSchema = type("'sepa-credit-inst' | 'sepa-credit'").describe(
  'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
)

export type TransferSchemeType = typeof TransferSchemeTypeSchema.infer

export const TransferSchemeSchema = type({ type: TransferSchemeTypeSchema }).describe(
  'The scheme, as requested by the client.',
)

export type TransferScheme = typeof TransferSchemeSchema.infer

export const CreditDebitIndicatorSchema = type("'credit' | 'debit'").describe(
  'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
)

export type CreditDebitIndicator = typeof CreditDebitIndicatorSchema.infer

export const TransferStatusSchema = type(
  "'requested' | 'initiated' | 'pending-review' | 'processed' | 'failed' | 'blocked' | 'returned'",
).describe('The status of the transfer.')

export type TransferStatus = typeof TransferStatusSchema.infer

export const StatusReasonCodeSchema = type("'insufficient-funds' | 'rejected' | 'error'").describe(
  "A machine-readable code indicating the reason for the transfer's terminal status.",
)

export type StatusReasonCode = typeof StatusReasonCodeSchema.infer

export const StatusReasonCodeResponseSchema = type(
  "'insufficient-funds' | 'rejected' | 'error'",
).describe("A machine-readable code indicating the reason for the transfer's terminal status.")

export type StatusReasonCodeResponse = typeof StatusReasonCodeResponseSchema.infer

export const StatusReason2Schema = type(
  type({
    'code?': StatusReasonCodeResponseSchema,
    'message?': type('string').describe(
      'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
    ),
  }),
)
  .or('null')
  .describe(
    'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
  )

export type StatusReason2 = typeof StatusReason2Schema.infer

export const StatusHistoryEntrySchema = type({
  status: TransferStatusSchema.describe('The status that the transfer transitioned to.'),
  createdAt: CreatedAtSchema,
  'statusReason?': StatusReason2Schema,
}).describe(
  "Represents an entry in the transfer's status history, recording a past status transition.",
)

export type StatusHistoryEntry = typeof StatusHistoryEntrySchema.infer

export const EntityTransferSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
  ),
  'id?': BusinessAccountTransferTokenSchema.describe(
    'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
  ),
  'mode?': ModeSchema,
  'debtorIban?': type('string').describe(
    "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
  ),
  'debtor?': TransferPartySchema.describe(
    'The debtor (sender) of the transfer, including their name and account details.',
  ),
  'creditor?': TransferPartySchema.describe(
    'The creditor (recipient) of the transfer, including their name and account details.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
  ),
  'description?': type(
    type('string')
      .and(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/)
      .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  )
    .or('null')
    .describe(
      "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
    ),
  'businessAccountTransactionId?': BusinessAccountTransactionTokenSchema.describe(
    'The identifier of the corresponding transaction in the business accounts transaction resource.',
  ),
  'transferScheme?': TransferSchemeSchema,
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
  'status?': TransferStatusSchema,
  'statusHistory?': type(StatusHistoryEntrySchema)
    .array()
    .describe('A chronological list of status transitions the transfer has gone through.'),
  'createdAt?': CreatedAtSchema,
  'statusReason?': StatusReason2Schema,
  'metadata?': MetadataSchema,
  'testmode?': TestmodeCreateSchema,
})

export type EntityTransfer = typeof EntityTransferSchema.infer

export const TransferSchemeTypeResponseSchema = type("'sepa-credit-inst' | 'sepa-credit'").describe(
  'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
)

export type TransferSchemeTypeResponse = typeof TransferSchemeTypeResponseSchema.infer

export const TransferSchemeResponseSchema = type({
  type: TransferSchemeTypeResponseSchema,
}).describe('The scheme, as requested by the client.')

export type TransferSchemeResponse = typeof TransferSchemeResponseSchema.infer

export const StatusHistoryEntryResponseSchema = type({
  status: TransferStatusSchema.describe('The status that the transfer transitioned to.'),
  createdAt: CreatedAtSchema,
  'statusReason?': StatusReason2Schema,
}).describe(
  "Represents an entry in the transfer's status history, recording a past status transition.",
)

export type StatusHistoryEntryResponse = typeof StatusHistoryEntryResponseSchema.infer

export const EntityTransferResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
  ),
  'id?': BusinessAccountTransferTokenSchema.describe(
    'The identifier uniquely referring to this transfer. Mollie assigns this identifier at transfer creation time.',
  ),
  'mode?': ModeSchema,
  'debtorIban?': type('string').describe(
    "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
  ),
  'debtor?': TransferPartySchema.describe(
    'The debtor (sender) of the transfer, including their name and account details.',
  ),
  'creditor?': TransferPartySchema.describe(
    'The creditor (recipient) of the transfer, including their name and account details.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer €100.00.\n\nOnly `EUR` is supported for SEPA transfers.',
  ),
  'description?': type(
    type('string')
      .and(/^(?![:\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\s]*[a-zA-Z0-9\/\-?:().,'+_ ]*)?$/)
      .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  )
    .or('null')
    .describe(
      "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
    ),
  'businessAccountTransactionId?': BusinessAccountTransactionTokenSchema.describe(
    'The identifier of the corresponding transaction in the business accounts transaction resource.',
  ),
  'transferScheme?': TransferSchemeResponseSchema,
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
  'status?': TransferStatusSchema,
  'statusHistory?': type(StatusHistoryEntryResponseSchema)
    .array()
    .describe('A chronological list of status transitions the transfer has gone through.'),
  'createdAt?': CreatedAtSchema,
  'statusReason?': StatusReason2Schema,
  'metadata?': MetadataSchema,
  'testmode?': TestmodeCreateSchema,
})

export type EntityTransferResponse = typeof EntityTransferResponseSchema.infer

export const TransferResponseSchema = EntityTransferResponseSchema

export type TransferResponse = typeof TransferResponseSchema.infer

export const DraftTransferTokenSchema = type('string').and(/^badrt_.+$/)

export type DraftTransferToken = typeof DraftTransferTokenSchema.infer

export const DraftTransferPartySchema = type({
  fullName: type('string')
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('The full name of the account holder.'),
  account: type({
    iban: type('string')
      .and(/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/)
      .describe('The IBAN (International Bank Account Number) of the account holder.'),
  }).describe('The bank account details of the party.'),
}).describe(
  "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
)

export type DraftTransferParty = typeof DraftTransferPartySchema.infer

export const DraftTransferStatusSchema = type(
  "'pending-review' | 'approved' | 'declined'",
).describe('The status of the draft transfer.')

export type DraftTransferStatus = typeof DraftTransferStatusSchema.infer

export const DraftTransferStatusReasonCodeSchema = type(
  "'deleted-by-creator' | 'declined-by-initiator' | 'account-closed'",
).describe(
  "A machine-readable code that indicates the reason for the draft transfer's current status.",
)

export type DraftTransferStatusReasonCode = typeof DraftTransferStatusReasonCodeSchema.infer

export const DraftTransferStatusReasonCodeResponseSchema = type(
  "'deleted-by-creator' | 'declined-by-initiator' | 'account-closed'",
).describe(
  "A machine-readable code that indicates the reason for the draft transfer's current status.",
)

export type DraftTransferStatusReasonCodeResponse =
  typeof DraftTransferStatusReasonCodeResponseSchema.infer

export const DraftTransferStatusReasonSchema = type(
  type({
    code: DraftTransferStatusReasonCodeResponseSchema,
    message: type('string').describe(
      "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
    ),
  }),
)
  .or('null')
  .describe(
    "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
  )

export type DraftTransferStatusReason = typeof DraftTransferStatusReasonSchema.infer

export const EntityDraftTransferSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
  ),
  'id?': DraftTransferTokenSchema.describe(
    'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
  ),
  'mode?': ModeSchema,
  'debtorIban?': type('string')
    .and(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)
    .describe("The IBAN of the debtor's (sender) Mollie Business Account."),
  'debtor?': DraftTransferPartySchema.describe(
    'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
  ),
  'creditor?': DraftTransferPartySchema.describe(
    'The creditor (recipient) of the draft transfer, including their name and account details.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
    ),
  )
    .or('null')
    .describe(
      'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
    ),
  'scheduledExecutionDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
    ),
  'status?': DraftTransferStatusSchema,
  'statusReason?': DraftTransferStatusReasonSchema,
  'createdAt?': CreatedAtSchema,
  'approvedAt?': type('string | null').describe(
    'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
  ),
  'declinedAt?': type('string | null').describe(
    'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
  ),
  'deletedAt?': type('string | null').describe(
    'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to this draft transfer.',
    ),
  }).describe('Links to related resources.'),
})

export type EntityDraftTransfer = typeof EntityDraftTransferSchema.infer

export const DraftTransferStatusResponseSchema = type(
  "'pending-review' | 'approved' | 'declined'",
).describe('The status of the draft transfer.')

export type DraftTransferStatusResponse = typeof DraftTransferStatusResponseSchema.infer

export const EntityDraftTransferResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
  ),
  'id?': DraftTransferTokenSchema.describe(
    'The identifier uniquely referring to this draft transfer. Mollie assigns this identifier at draft transfer\ncreation time.',
  ),
  'mode?': ModeSchema,
  'debtorIban?': type('string')
    .and(/^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$/)
    .describe("The IBAN of the debtor's (sender) Mollie Business Account."),
  'debtor?': DraftTransferPartySchema.describe(
    'The debtor (sender) of the draft transfer, resolved from `debtorIban` at creation time.',
  ),
  'creditor?': DraftTransferPartySchema.describe(
    'The creditor (recipient) of the draft transfer, including their name and account details.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the draft transfer, e.g. `{"currency":"EUR", "value":"100.00"}` if you would want to transfer\n€100.00.\n\nOnly `EUR` is supported.',
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'),
    ),
  )
    .or('null')
    .describe(
      'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
    ),
  'scheduledExecutionDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
    ),
  'status?': DraftTransferStatusResponseSchema,
  'statusReason?': DraftTransferStatusReasonSchema,
  'createdAt?': CreatedAtSchema,
  'approvedAt?': type('string | null').describe(
    'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
  ),
  'declinedAt?': type('string | null').describe(
    'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
  ),
  'deletedAt?': type('string | null').describe(
    'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to this draft transfer.',
    ),
  }).describe('Links to related resources.'),
})

export type EntityDraftTransferResponse = typeof EntityDraftTransferResponseSchema.infer

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export type DraftTransferResponse = typeof DraftTransferResponseSchema.infer

export const BusinessAccountTokenSchema = type('string').and(/^ba_.+$/)

export type BusinessAccountToken = typeof BusinessAccountTokenSchema.infer

export const AccountDetailsSchema = type({
  accountHolderName: type('string').describe('The name of the account holder.'),
  'name?': type('string').describe('A name of the account.'),
  currency: type('string').describe('The currency of the account in ISO 4217 format.'),
  iban: type('string').describe('The IBAN (International Bank Account Number) of the account.'),
  'bic?': type('string').describe('The BIC (Bank Identifier Code) of the account.'),
}).describe('The account holder details and bank account information for the business account.')

export type AccountDetails = typeof AccountDetailsSchema.infer

export const BalanceSchema = type({
  total: AmountSchema.describe('The total available balance of the business account.'),
}).describe('The balance of the business account.')

export type Balance = typeof BalanceSchema.infer

export const AccountStatusSchema = type("'active' | 'blocked' | 'closed'").describe(
  'The status of the business account.',
)

export type AccountStatus = typeof AccountStatusSchema.infer

export const EntityBusinessAccountSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
  ),
  'id?': BusinessAccountTokenSchema.describe(
    'The identifier uniquely referring to this business account. Mollie assigns this identifier at account creation\ntime.',
  ),
  'accountDetails?': AccountDetailsSchema,
  'balance?': BalanceSchema,
  'status?': AccountStatusSchema,
  'mode?': ModeSchema,
  'createdAt?': CreatedAtSchema,
})

export type EntityBusinessAccount = typeof EntityBusinessAccountSchema.infer

export const BusinessAccountResponseSchema = type(EntityBusinessAccountSchema).and(
  type({
    '_links?': type({
      self: UrlSchema.describe('The URL to this business account.'),
      documentation: UrlSchema.describe('The URL to the business account endpoint documentation.'),
    }).describe(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
  }),
)

export type BusinessAccountResponse = typeof BusinessAccountResponseSchema.infer

export const DisputeTokenSchema = type('string')

export type DisputeToken = typeof DisputeTokenSchema.infer

export const DisputeStatusSchema = type(
  "'open' | 'response-required' | 'under-review' | 'lost' | 'won'",
).describe('The current status of the dispute.')

export type DisputeStatus = typeof DisputeStatusSchema.infer

export const EntityDisputeSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  ),
  id: DisputeTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the latest accepted update to the dispute.'),
  responseDueBefore: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  reason: type({
    'code?': type('string').describe('The reason code received from the payment method provider.'),
    'description?': type('string').describe('A human-readable description of the dispute reason.'),
  }).describe('Details about the dispute reason.'),
  status: DisputeStatusSchema,
  amount: AmountSchema,
  paymentId: PaymentTokenSchema,
  _links: type({
    'self?': UrlSchema,
    'payment?': UrlSchema,
    'defenses?': UrlSchema,
    'documentation?': UrlSchema,
  }).describe(
    'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
  ),
})

export type EntityDispute = typeof EntityDisputeSchema.infer

export const FileTokenSchema = type('string')

export type FileToken = typeof FileTokenSchema.infer

export const FilePurposeSchema = type("'dispute-evidence'").describe('The purpose of the file.')

export type FilePurpose = typeof FilePurposeSchema.infer

export const FileStatusSchema = type("'pending' | 'accepted' | 'rejected' | 'failed'").describe(
  'The current status of the file.',
)

export type FileStatus = typeof FileStatusSchema.infer

export const FilePurposeResponseSchema = type("'dispute-evidence'").describe(
  'The purpose of the file.',
)

export type FilePurposeResponse = typeof FilePurposeResponseSchema.infer

export const EntityFileSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
  ),
  id: FileTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: type('string').describe(
    "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  ),
  filename: type('string').describe('The original filename.'),
  sizeInBytes: type('number.integer').describe('File size in bytes.'),
  purpose: FilePurposeResponseSchema,
  'profileId?': type('string').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.',
  ),
  status: FileStatusSchema,
  'statusReason?': type('string | null').describe(
    "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
  ),
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
  ),
})

export type EntityFile = typeof EntityFileSchema.infer

export const EntityPayoutResponseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
  ),
  id: type('string').describe(
    'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
  ),
  balanceId: type('string').describe(
    'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  ),
  'amount?': AmountNullableSchema.describe(
    'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The description that will appear on the bank statement for this payout.'),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  'initiatedAt?': type('string | null').describe(
    'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
  ),
  'completedAt?': type('string | null').describe(
    'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
  ),
  mode: ModeSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema.describe('The URL to the current resource.'),
    documentation: UrlSchema.describe('The URL to the documentation of the current resource.'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPayoutResponse = typeof EntityPayoutResponseSchema.infer

export const EntityWebhookEventSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
  ),
  id: type('string').describe('The identifier uniquely referring to this event.'),
  type: WebhookEventTypesResponseSchema,
  entityId: type('string').describe('The entity token that triggered the event'),
  createdAt: type('string').describe("The event's date time of creation."),
  '_embedded?': type(
    type({
      'entity?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(PaymentResponseSchema).or(RefundResponseSchema)).or(
                          EntityChargebackSchema,
                        ),
                      ).or(CaptureResponseSchema),
                    ).or(PaymentLinkResponseSchema),
                  ).or(EntityPayoutResponseSchema),
                ).or(SalesInvoiceResponseSchema),
              ).or(TransferResponseSchema),
            ).or(DraftTransferResponseSchema),
          ).or(BusinessAccountResponseSchema),
        ).or(EntityDisputeSchema),
      ).or(EntityFileSchema),
    }),
  )
    .or('null')
    .describe('Full payload of the event.'),
  _links: type({
    self: UrlSchema,
    documentation: UrlSchema,
    'entity?': UrlSchema.describe('The API resource URL of the entity that this event belongs to.'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityWebhookEvent = typeof EntityWebhookEventSchema.infer

export const ConnectBalanceTransferTokenSchema = type('string').and(/^cbtr_.+$/)

export type ConnectBalanceTransferToken = typeof ConnectBalanceTransferTokenSchema.infer

export const BalanceTransferPartyTypeSchema = type("'organization'").describe(
  'Defines the type of the party. At the moment, only `organization` is supported.',
)

export type BalanceTransferPartyType = typeof BalanceTransferPartyTypeSchema.infer

export const EntityBalanceTransferPartySchema = type({
  type: BalanceTransferPartyTypeSchema,
  id: OrganizationTokenSchema.describe(
    'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    ),
}).describe('A party involved in the balance transfer, either the sender or the receiver.')

export type EntityBalanceTransferParty = typeof EntityBalanceTransferPartySchema.infer

export const BalanceTransferStatusSchema = type("'created' | 'failed' | 'succeeded'").describe(
  'The status of the transfer.',
)

export type BalanceTransferStatus = typeof BalanceTransferStatusSchema.infer

export const BalanceTransferStatusReasonSchema = type(
  "'request_created' | 'success' | 'source_not_allowed' | 'destination_not_allowed' | 'insufficient_funds' | 'invalid_source_balance' | 'invalid_destination_balance' | 'transfer_request_expired' | 'transfer_limit_reached'",
).describe("A machine-readable code that indicates the reason for the transfer's status.")

export type BalanceTransferStatusReason = typeof BalanceTransferStatusReasonSchema.infer

export const BalanceTransferCategorySchema = type(
  "'invoice_collection' | 'purchase' | 'chargeback' | 'refund' | 'service_penalty' | 'discount_compensation' | 'manual_correction' | 'other_fee'",
).describe('The type of the transfer. Different fees may apply to different types of transfers.')

export type BalanceTransferCategory = typeof BalanceTransferCategorySchema.infer

export const EntityBalanceTransferSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
  ),
  id: ConnectBalanceTransferTokenSchema.describe(
    'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
  ),
  amount: AmountSchema.describe(
    'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  ),
  source: EntityBalanceTransferPartySchema,
  destination: EntityBalanceTransferPartySchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The transfer description for initiating party.'),
  status: BalanceTransferStatusSchema,
  statusReason: type({
    code: BalanceTransferStatusReasonSchema,
    message: type('string').describe(
      'A description of the status reason, localized according to the transfer.',
    ),
  }).describe('The reason for the current status of the transfer, if applicable.'),
  'category?': BalanceTransferCategorySchema,
  'metadata?': type('unknown').describe(
    'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
  ),
  createdAt: CreatedAtSchema,
  'executedAt?': type('string | null').describe(
    'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
  ),
  'testmode?': OauthTestmodeCreateSchema,
  mode: ModeSchema,
})

export type EntityBalanceTransfer = typeof EntityBalanceTransferSchema.infer

export const ExtraParameterParametersSchema = type({
  'applePayPaymentToken?': type('string').describe(
    'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
  ),
  'dueDate?': type('string | null').describe(
    'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
  ),
  'company?': type({
    'registrationNumber?': type('string').describe("The organization's registration number."),
    'vatNumber?': type('string').describe("The organization's VAT number."),
    'entityType?': type('string').describe("The organization's entity type."),
  }).describe(
    "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
  ),
  'cardToken?': type('string').describe(
    "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
  ),
  'googlePayPaymentToken?': type('string').describe(
    'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
  ),
  'voucherNumber?': type('string').describe('Number of the voucher.'),
  'voucherPin?': type('string').describe(
    'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
  ),
  'consumerDateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
  ),
  'extraMerchantData?': type({ '+': 'delete' }).describe(
    'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
  ),
  'sessionId?': type('string').describe(
    'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
  ),
  'digitalGoods?': type('boolean').describe(
    "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
  ),
  'customerReference?': type('string').describe(
    "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
  ),
  'terminalId?': type('string').describe(
    'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
  ),
})

export type ExtraParameterParameters = typeof ExtraParameterParametersSchema.infer

export const PaymentRequestSchema = type(
  type(type(EntityPaymentSchema).and(type({ amount: 'unknown', description: 'unknown' }))).and(
    type({
      'method?': type(MethodSchema)
        .or(type(MethodSchema).array())
        .describe(
          "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
        ),
    }),
  ),
).and(ExtraParameterParametersSchema)

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const DescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
  )

export type Description = typeof DescriptionSchema.infer

export const RedirectUrlSchema = type('string | null').describe(
  'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
)

export type RedirectUrl = typeof RedirectUrlSchema.infer

export const CancelUrlSchema = type('string | null').describe(
  'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
)

export type CancelUrl = typeof CancelUrlSchema.infer

export const WebhookUrlSchema = type('string | null').describe(
  "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
)

export type WebhookUrl = typeof WebhookUrlSchema.infer

export const MethodRequestSchema = type(MethodSchema)
  .or(type(MethodSchema).array())
  .describe(
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  )

export type MethodRequest = typeof MethodRequestSchema.infer

export const Locale2Schema = type(LocaleSchema)
  .or('null')
  .describe(
    'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
  )

export type Locale2 = typeof Locale2Schema.infer

export const DueDateSchema = type('string | null').describe(
  'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
)

export type DueDate = typeof DueDateSchema.infer

export const RestrictPaymentMethodsToCountrySchema = type('string | null').describe(
  "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
)

export type RestrictPaymentMethodsToCountry = typeof RestrictPaymentMethodsToCountrySchema.infer

export const IssuerSchema = type('string | null').describe(
  '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
)

export type Issuer = typeof IssuerSchema.infer

export const BillingAddressSchema = type(PaymentAddressSchema)
  .and(
    type({
      'organizationName?': type('unknown').describe(
        'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
      ),
    }),
  )
  .describe(
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
  )

export type BillingAddress = typeof BillingAddressSchema.infer

export const ShippingAddressSchema = PaymentAddressSchema.describe(
  "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
)

export type ShippingAddress = typeof ShippingAddressSchema.infer

export const ProfileIdSchema = ProfileTokenSchema.describe(
  'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
)

export type ProfileId = typeof ProfileIdSchema.infer

export const UnmatchedCreditTransferTokenSchema = type('string').and(/^uct_.+$/)

export type UnmatchedCreditTransferToken = typeof UnmatchedCreditTransferTokenSchema.infer

export const UnmatchedCreditTransferStatusSchema = type(
  "'received' | 'matched' | 'returned' | 'expired'",
)

export type UnmatchedCreditTransferStatus = typeof UnmatchedCreditTransferStatusSchema.infer

export const EntityUnmatchedCreditTransferSchema = type({
  resource: type('string').describe(
    'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
  ),
  id: UnmatchedCreditTransferTokenSchema.describe(
    'The identifier uniquely referring to this unmatched credit transfer.',
  ),
  profileId: ProfileTokenSchema,
  amount: AmountSchema,
  source: type({
    format: type('string').describe('The format of the source account. Currently always `iban`.'),
    accountHolderName: type('string').describe(
      'The name of the account holder who sent the unmatched credit transfer.',
    ),
    iban: type('string').describe("The IBAN of the sender's bank account."),
    bic: type('string').describe("The BIC of the sender's bank."),
  }).describe('Details about the sender of the credit transfer.'),
  remittanceInformation: type({
    'unstructured?': type('string').describe(
      'Unstructured remittance information, such as a free-text payment description.',
    ),
    'references?': type({
      'creditorReference?': type('string | null').describe('The creditor reference.'),
      'endToEndId?': type('string').describe('The end-to-end identifier.'),
    }).describe('Structured references provided with the unmatched credit transfer.'),
  }).describe('Remittance information provided with the unmatched credit transfer.'),
  status: UnmatchedCreditTransferStatusSchema.describe(
    'The status of the unmatched credit transfer.',
  ),
  createdAt: CreatedAtSchema,
  expiresAt: type('string').describe(
    'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'paymentIds?': type(PaymentTokenSchema)
    .array()
    .describe(
      'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
    ),
  _links: type({
    'self?': type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to this unmatched credit transfer.',
    ),
    'documentation?': type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to the documentation of this endpoint.',
    ),
  }).describe('Links to related resources.'),
})

export type EntityUnmatchedCreditTransfer = typeof EntityUnmatchedCreditTransferSchema.infer

export const UnmatchedCreditTransferMatchRequestSchema = type({
  paymentIds: type(PaymentTokenSchema)
    .array()
    .describe('The IDs of the payments to match against the unmatched credit transfer.'),
})

export type UnmatchedCreditTransferMatchRequest =
  typeof UnmatchedCreditTransferMatchRequestSchema.infer

export const UnmatchedCreditTransferActionTokenSchema = type('string').and(/^uct-act_.+$/)

export type UnmatchedCreditTransferActionToken =
  typeof UnmatchedCreditTransferActionTokenSchema.infer

export const UnmatchedCreditTransferActionTypeSchema = type("'match' | 'return'")

export type UnmatchedCreditTransferActionType = typeof UnmatchedCreditTransferActionTypeSchema.infer

export const UnmatchedCreditTransferActionStatusSchema = type("'pending'")

export type UnmatchedCreditTransferActionStatus =
  typeof UnmatchedCreditTransferActionStatusSchema.infer

export const EntityUnmatchedCreditTransferActionSchema = type({
  'resource?': type('string').describe('The resource type of the object.'),
  'id?': UnmatchedCreditTransferActionTokenSchema.describe(
    'The identifier uniquely referring to this unmatched credit transfer action.',
  ),
  'unmatchedCreditTransferId?': UnmatchedCreditTransferTokenSchema.describe(
    'The identifier of the unmatched credit transfer this action belongs to.',
  ),
  'action?': UnmatchedCreditTransferActionTypeSchema.describe(
    'The action performed on the unmatched credit transfer.',
  ),
  'status?': UnmatchedCreditTransferActionStatusSchema.describe(
    'The current status of the action.',
  ),
  'createdAt?': CreatedAtSchema,
  'details?': type({
    'paymentIds?': type(PaymentTokenSchema)
      .array()
      .describe('The IDs of the payments matched to the unmatched credit transfer.'),
  }).describe('Additional details about the action.'),
  '_links?': type({
    'self?': type({ 'href?': 'string', 'type?': 'string' }).describe('The URL to this action.'),
    'documentation?': type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to the documentation of this endpoint.',
    ),
  }).describe('Links to related resources.'),
})

export type EntityUnmatchedCreditTransferAction =
  typeof EntityUnmatchedCreditTransferActionSchema.infer

export const UnmatchedCreditTransferActionResponseSchema = type(
  EntityUnmatchedCreditTransferActionSchema,
).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    unmatchedCreditTransferId: 'unknown',
    action: 'unknown',
    status: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type UnmatchedCreditTransferActionResponse =
  typeof UnmatchedCreditTransferActionResponseSchema.infer

export const SessionTokenSchema = type('string').and(/^sess_.+$/)

export type SessionToken = typeof SessionTokenSchema.infer

export const SessionStatusSchema = type("'open' | 'completed' | 'expired'").describe(
  "The Checkout Session's status.",
)

export type SessionStatus = typeof SessionStatusSchema.infer

export const SessionLineItemSchema = type({
  'type?': PaymentLineTypeResponseSchema,
  description: type('string').describe(
    'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  ),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  'quantityUnit?': type('string').describe(
    'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
  ),
  unitPrice: AmountSchema.describe(
    'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  ),
  'discountAmount?': AmountSchema.describe(
    'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  ),
  totalAmount: AmountSchema.describe(
    'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  ),
  'vatRate?': type('string').describe(
    'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
  ),
  'vatAmount?': AmountSchema.describe(
    'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  ),
  'sku?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The SKU, EAN, ISBN or UPC of the product sold.'),
  'imageUrl?': type('string').describe('A link pointing to an image of the product sold.'),
  'productUrl?': type('string').describe(
    'A link pointing to the product page in your web shop of the product sold.',
  ),
})

export type SessionLineItem = typeof SessionLineItemSchema.infer

export const SessionRequiredCustomerDetailsSchema = type(
  "'email' | 'billing-address' | 'shipping-address'",
).describe('Customer details that should be collected during checkout.')

export type SessionRequiredCustomerDetails = typeof SessionRequiredCustomerDetailsSchema.infer

export const SessionSequenceTypeSchema = type("'oneoff' | 'first'")

export type SessionSequenceType = typeof SessionSequenceTypeSchema.infer

export const EntitySessionSchema = type({
  'resource?': type('string').describe('The resource type of the object.'),
  'id?': SessionTokenSchema.describe(
    'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  'mode?': ModeSchema,
  'clientAccessToken?': type('string').describe(
    'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
  ),
  'status?': SessionStatusSchema,
  'amount?': AmountSchema,
  'description?': type('string').describe(
    'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
  ),
  'lines?': type(SessionLineItemSchema)
    .array()
    .describe(
      "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    ),
  'redirectUrl?': type('string').describe(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
  ),
  'requiredCustomerDetails?': type(SessionRequiredCustomerDetailsSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    ),
  'billingAddress?': PaymentAddressSchema.describe(
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
  ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
  ),
  'shipping?': type('unknown | unknown').describe(
    '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
  ),
  'customerId?': type(CustomerTokenSchema)
    .or('null')
    .describe(
      'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    ),
  'sequenceType?': SessionSequenceTypeSchema.describe(
    '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
  ),
  'metadata?': type('unknown').describe(
    'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
  ),
  'payment?': type({
    'webhookUrl?': type('string').describe(
      'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
    ),
  }),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'testmode?': TestmodeCreateSchema,
  'createdAt?': CreatedAtSchema,
  'expiredAt?': type('string | null').describe(
    'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
  ),
  'completedAt?': type('string | null').describe(
    'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
  ),
  '_links?': type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySession = typeof EntitySessionSchema.infer

export const SessionRequestSchema = type(EntitySessionSchema).and(
  type({ amount: 'unknown', description: 'unknown', lines: 'unknown', redirectUrl: 'unknown' }),
)

export type SessionRequest = typeof SessionRequestSchema.infer

export const SessionLineItemResponseSchema = type({
  'type?': PaymentLineTypeResponseSchema,
  description: type('string').describe(
    'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  ),
  quantity: type('number.integer >= 1').describe('The number of items.'),
  'quantityUnit?': type('string').describe(
    'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
  ),
  unitPrice: AmountSchema.describe(
    'The price of a single item including VAT.\n\nFor example: `{"currency":"EUR", "value":"89.00"}` if the box of LEGO costs €89.00 each.\n\nFor types `discount`, `store_credit`, and `gift_card`, the unit price must be negative.\n\nThe unit price can be zero in case of free items.',
  ),
  'discountAmount?': AmountSchema.describe(
    'Any line-specific discounts, as a positive amount. Not relevant if the line itself is already a discount\ntype.',
  ),
  totalAmount: AmountSchema.describe(
    'The total amount of the line, including VAT and discounts.\n\nShould match the following formula: `(unitPrice × quantity) - discountAmount`.\n\nThe sum of all `totalAmount` values of all order lines should be equal to the full payment amount.',
  ),
  'vatRate?': type('string').describe(
    'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
  ),
  'vatAmount?': AmountSchema.describe(
    'The amount of value-added tax on the line. The `totalAmount` field includes VAT, so the `vatAmount` can be\ncalculated with the formula `totalAmount × (vatRate / (100 + vatRate))`.\n\nAny deviations from this will result in an error.\n\nFor example, for a `totalAmount` of SEK 100.00 with a 25.00% VAT rate, we expect a VAT amount of\n`SEK 100.00 × (25 / 125) = SEK 20.00`.',
  ),
  'sku?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The SKU, EAN, ISBN or UPC of the product sold.'),
  'imageUrl?': type('string').describe('A link pointing to an image of the product sold.'),
  'productUrl?': type('string').describe(
    'A link pointing to the product page in your web shop of the product sold.',
  ),
})

export type SessionLineItemResponse = typeof SessionLineItemResponseSchema.infer

export const SessionRequiredCustomerDetailsResponseSchema = type(
  "'email' | 'billing-address' | 'shipping-address'",
).describe('Customer details that should be collected during checkout.')

export type SessionRequiredCustomerDetailsResponse =
  typeof SessionRequiredCustomerDetailsResponseSchema.infer

export const SessionSequenceTypeResponseSchema = type("'oneoff' | 'first'")

export type SessionSequenceTypeResponse = typeof SessionSequenceTypeResponseSchema.infer

export const EntitySessionResponseSchema = type({
  'resource?': type('string').describe('The resource type of the object.'),
  'id?': SessionTokenSchema.describe(
    'The identifier uniquely referring to this Checkout Session. Mollie assigns this identifier at Checkout\nSession creation time. Mollie will always refer to the Checkout Session by this ID. Example:\n`sess_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  'mode?': ModeSchema,
  'clientAccessToken?': type('string').describe(
    'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
  ),
  'status?': SessionStatusSchema,
  'amount?': AmountSchema,
  'description?': type('string').describe(
    'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
  ),
  'lines?': type(SessionLineItemResponseSchema)
    .array()
    .describe(
      "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    ),
  'redirectUrl?': type('string').describe(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
  ),
  'requiredCustomerDetails?': type(SessionRequiredCustomerDetailsResponseSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    ),
  'billingAddress?': PaymentAddressSchema.describe(
    "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.",
  ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.",
  ),
  'shipping?': type('unknown | unknown').describe(
    '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
  ),
  'customerId?': type(CustomerTokenSchema)
    .or('null')
    .describe(
      'The ID of the [customer](get-customer) the Checkout Session is being created for. This is used primarily\nfor recurring payments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `first`, this field is required.',
    ),
  'sequenceType?': SessionSequenceTypeResponseSchema.describe(
    '**Only relevant for recurring payments.**\n\nIndicate if this Checkout Session is used for a one-off or a first of a recurring payment.\n\nWith a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.',
  ),
  'metadata?': type('unknown').describe(
    'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
  ),
  'payment?': type({
    'webhookUrl?': type('string').describe(
      'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
    ),
  }),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'testmode?': TestmodeCreateSchema,
  'createdAt?': CreatedAtSchema,
  'expiredAt?': type('string | null').describe(
    'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
  ),
  'completedAt?': type('string | null').describe(
    'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
  ),
  '_links?': type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySessionResponse = typeof EntitySessionResponseSchema.infer

export const SessionResponseSchema = type(EntitySessionResponseSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    clientAccessToken: 'unknown',
    mode: 'unknown',
    createdAt: 'unknown',
    amount: 'unknown',
    description: 'unknown',
    redirectUrl: 'unknown',
    status: 'unknown',
    profileId: 'unknown',
    _links: 'unknown',
  }),
)

export type SessionResponse = typeof SessionResponseSchema.infer

export const MethodResourceParameterSchema = type("'payments' | 'orders'")

export type MethodResourceParameter = typeof MethodResourceParameterSchema.infer

export const MethodIncludeWalletsParameterSchema = type("'applepay' | 'googlepay'")

export type MethodIncludeWalletsParameter = typeof MethodIncludeWalletsParameterSchema.infer

export const MethodIdSchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe(
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
  )

export type MethodId = typeof MethodIdSchema.infer

export const MethodStatusSchema = type(
  "'activated' | 'pending-boarding' | 'pending-review' | 'pending-external' | 'rejected' | null",
).describe("The payment method's activation status for this profile.")

export type MethodStatus = typeof MethodStatusSchema.infer

export const EntityMethodSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
  ),
  id: MethodIdSchema.describe(
    'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
  ),
  description: type('string').describe(
    'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
  ),
  minimumAmount: type(AmountSchema).and(
    type('unknown').describe('The minimum payment amount required to use this payment method.'),
  ),
  maximumAmount: AmountNullableSchema.describe(
    'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
  ),
  image: type({
    size1x: type('string').describe('The URL pointing to an icon of 32 by 24 pixels.'),
    size2x: type('string').describe('The URL pointing to an icon of 64 by 48 pixels.'),
    svg: type('string').describe(
      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
    ),
  }).describe('URLs of images representing the payment method.'),
  status: MethodStatusSchema,
  'issuers?': type(
    type({
      resource: 'string',
      id: 'string',
      name: type('string').describe('The full name of the issuer.'),
      image: type({
        'size1x?': type('string').describe('The URL pointing to an icon of 32 by 24 pixels.'),
        'size2x?': type('string').describe('The URL pointing to an icon of 64 by 48 pixels.'),
        'svg?': type('string').describe(
          'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        ),
      }).describe(
        'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
      ),
    }),
  )
    .array()
    .describe(
      "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    ),
  _links: type({ self: UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityMethod = typeof EntityMethodSchema.infer

export const EntityMethodAllSchema = type(EntityMethodSchema).and(
  type({
    'pricing?': type(
      type({
        description: type('string').describe(
          'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
        ),
        fixed: AmountSchema.describe('The fixed price charged per payment.'),
        variable: type('string').describe(
          'The variable price charged per payment, as a percentage string.',
        ),
        'feeRegion?': type('string | null').describe(
          'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
        ),
      }),
    )
      .array()
      .describe(
        '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
      ),
  }),
)

export type EntityMethodAll = typeof EntityMethodAllSchema.infer

export const EntityMethodGetSchema = type(EntityMethodSchema).and(
  type({
    'id?': MethodIdSchema.describe(
      'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
    ),
  }),
)

export type EntityMethodGet = typeof EntityMethodGetSchema.infer

export const MethodIdWithIssuerSchema = type("'voucher' | 'giftcard'")

export type MethodIdWithIssuer = typeof MethodIdWithIssuerSchema.infer

export const MethodIssuerStatusSchema = type("'activated' | 'pending-issuer'").describe(
  'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
)

export type MethodIssuerStatus = typeof MethodIssuerStatusSchema.infer

export const GiftcardSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
  ),
  id: type('string').describe('The unique identifier of the payment method issuer.'),
  description: type('string').describe('The full name of the payment method issuer.'),
  status: MethodIssuerStatusSchema,
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type Giftcard = typeof GiftcardSchema.infer

export const VoucherSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
  ),
  id: type('string').describe('The unique identifier of the payment method issuer.'),
  name: type('string').describe('The full name of the payment method issuer.'),
  image: type({
    'size1x?': type('string').describe('The URL pointing to an icon of 32 by 24 pixels.'),
    'size2x?': type('string').describe('The URL pointing to an icon of 64 by 48 pixels.'),
    'svg?': type('string').describe(
      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
    ),
  }).describe('URLs of images representing the payment method issuer.'),
  status: MethodIssuerStatusSchema,
  contractor: type({ 'id?': 'string', 'name?': 'string', 'contractId?': 'string' }).describe(
    'Information regarding the *contractor*. Only relevant for `voucher` issuers.',
  ),
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type Voucher = typeof VoucherSchema.infer

export const RefundRequestSchema = type(EntityRefundSchema).and(type({ amount: 'unknown' }))

export type RefundRequest = typeof RefundRequestSchema.infer

export const EntitySession2Schema = type({ '+': 'delete' })

export type EntitySession2 = typeof EntitySession2Schema.infer

export const TestmodeSchema = type('boolean | null').describe(
  'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
)

export type Testmode = typeof TestmodeSchema.infer

export const TerminalTokenSchema = type('string').and(/^term_.+$/)

export type TerminalToken = typeof TerminalTokenSchema.infer

export const TerminalStatusSchema = type("'pending' | 'active' | 'inactive'").describe(
  'The status of the terminal.',
)

export type TerminalStatus = typeof TerminalStatusSchema.infer

export const TerminalBrandSchema = type("'PAX' | 'Tap' | null").describe(
  'The brand of the terminal.',
)

export type TerminalBrand = typeof TerminalBrandSchema.infer

export const TerminalModelSchema = type(
  "'A35' | 'A77' | 'A920' | 'A920Pro' | 'IM30' | 'Tap' | null",
).describe(
  "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
)

export type TerminalModel = typeof TerminalModelSchema.infer

export const EntityTerminalSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
  ),
  id: TerminalTokenSchema.describe(
    'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
  ),
  mode: ModeSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    ),
  status: TerminalStatusSchema,
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: type('string | null').describe(
    'The serial number of the terminal. The serial number is provided at terminal creation time.',
  ),
  currency: type('string').describe(
    'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
  ),
  profileId: ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  createdAt: CreatedAtSchema,
  updatedAt: type('string').describe(
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  ),
  _links: type({ self: UrlSchema, documentation: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityTerminal = typeof EntityTerminalSchema.infer

export const TerminalPairingCodeTokenSchema = type('string')

export type TerminalPairingCodeToken = typeof TerminalPairingCodeTokenSchema.infer

export const PairingCodeStatusSchema = type("'active' | 'expired' | 'revoked'").describe(
  'The status of the pairing code.',
)

export type PairingCodeStatus = typeof PairingCodeStatusSchema.infer

export const EntityPairingCodeSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
  ),
  id: TerminalPairingCodeTokenSchema.describe(
    'The unique identifier of the pairing code. Example: `termpc_R7gX5Ea9bC4DkFj3G`.',
  ),
  mode: ModeSchema,
  code: type('string').describe(
    'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
  ),
  profileId: type('string').describe('The ID of the profile the terminal is being paired with.'),
  status: PairingCodeStatusSchema,
  'details?': type(
    type({
      'qrCode?': type(type({ 'height?': 'number', 'width?': 'number', 'src?': 'string' }))
        .or('null')
        .describe('The QR code representation of the pairing code.'),
    }),
  )
    .or('null')
    .describe(
      'Additional pairing code data, present only when requested via the `include` parameter.',
    ),
  expiresAt: type('string').describe(
    'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
  ),
  'revokedAt?': type('string | null').describe(
    'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
  ),
  createdAt: CreatedAtSchema,
  _links: type({
    self: UrlSchema,
    profile: UrlSchema.describe(
      'A link to the profile resource that the terminal will be paired with.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityPairingCode = typeof EntityPairingCodeSchema.infer

export const ResourceSchema = type('string').describe(
  'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
)

export type Resource = typeof ResourceSchema.infer

export const IdSchema = DisputeTokenSchema

export type Id = typeof IdSchema.infer

export const UpdatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The timestamp of the latest accepted update to the dispute.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const ResponseDueBeforeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
)

export type ResponseDueBefore = typeof ResponseDueBeforeSchema.infer

export const ReasonSchema = type({
  'code?': type('string').describe('The reason code received from the payment method provider.'),
  'description?': type('string').describe('A human-readable description of the dispute reason.'),
}).describe('Details about the dispute reason.')

export type Reason = typeof ReasonSchema.infer

export const StatusSchema = DisputeStatusSchema

export type Status = typeof StatusSchema.infer

export const PaymentIdSchema = PaymentTokenSchema

export type PaymentId = typeof PaymentIdSchema.infer

export const DisputeResolutionTokenSchema = type('string')

export type DisputeResolutionToken = typeof DisputeResolutionTokenSchema.infer

export const ResolutionTypeSchema = type("'loss-accepted'").describe(
  'The type of resolution applied to the dispute.',
)

export type ResolutionType = typeof ResolutionTypeSchema.infer

export const ResolutionOutcomeSchema = type("'WON' | 'LOST'").describe(
  'The canonical outcome of the resolution.',
)

export type ResolutionOutcome = typeof ResolutionOutcomeSchema.infer

export const ResolutionTypeResponseSchema = type("'loss-accepted'").describe(
  'The type of resolution applied to the dispute.',
)

export type ResolutionTypeResponse = typeof ResolutionTypeResponseSchema.infer

export const EntityDisputeResolutionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
  ),
  id: DisputeResolutionTokenSchema,
  type: ResolutionTypeResponseSchema,
  'outcome?': ResolutionOutcomeSchema,
  'outcomeDetails?': type('string | null').describe(
    'Additional outcome details from the payment provider or card scheme.',
  ),
  createdAt: CreatedAtSchema,
})

export type EntityDisputeResolution = typeof EntityDisputeResolutionSchema.infer

export const LinksSchema = type({
  'self?': UrlSchema,
  'payment?': UrlSchema,
  'defenses?': UrlSchema,
  'documentation?': UrlSchema,
}).describe(
  'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
)

export type Links = typeof LinksSchema.infer

export const EntityDisputeEmbeddedSchema = type({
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
  '_embedded?': type({
    'evidence?': type(
      type({
        resource: type('string').describe(
          'Indicates the item is an evidence object. Will always contain the string `evidence`.',
        ),
        type: type('string').describe('Evidence item type.'),
        id: type('string').describe('The identifier uniquely referring to this evidence item.'),
        fileId: FileTokenSchema,
        'description?': type('string | null').describe(
          'A description supplied by the customer or payment provider.',
        ),
        _links: type({
          download: type({
            href: 'string',
            type: 'string',
            expiresAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        }),
      }),
    )
      .array()
      .describe(
        'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
      ),
    'resolution?': type(EntityDisputeResolutionSchema).and(
      type('unknown').describe(
        'The latest resolution. Present only when `embed=resolution` is requested and a resolution exists.',
      ),
    ),
  }).describe(
    'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
  ),
  _links: LinksSchema,
})

export type EntityDisputeEmbedded = typeof EntityDisputeEmbeddedSchema.infer

export const DisputeSortResponseDueBeforeSchema = type("'desc' | null").describe(
  'Sort direction for disputes ordered by response deadline.',
)

export type DisputeSortResponseDueBefore = typeof DisputeSortResponseDueBeforeSchema.infer

export const DisputeSortUpdatedAtSchema = type("'asc' | null").describe(
  'Sort direction for disputes ordered by their latest update.',
)

export type DisputeSortUpdatedAt = typeof DisputeSortUpdatedAtSchema.infer

export const DisputeEmbedSchema = type("'evidence' | 'resolution' | null").describe(
  'Related resources to include in the dispute response.',
)

export type DisputeEmbed = typeof DisputeEmbedSchema.infer

export const DisputeDefenseTokenSchema = type('string')

export type DisputeDefenseToken = typeof DisputeDefenseTokenSchema.infer

export const DefenseSubmitterSchema = type("'customer' | 'payment-method' | 'me'").describe(
  'Indicates who submitted the dispute defense.',
)

export type DefenseSubmitter = typeof DefenseSubmitterSchema.infer

export const DefenseStatusSchema = type("'pending' | 'submitted' | 'completed'").describe(
  'The processing state of the defense submission.',
)

export type DefenseStatus = typeof DefenseStatusSchema.infer

export const EvidenceTypeSchema = type(
  "'shipping-proof' | 'customer-communication' | 'refund-proof' | 'cancellation-policy' | 'terms-of-service' | 'receipt' | 'other'",
).describe('The type of evidence attached to a dispute defense.')

export type EvidenceType = typeof EvidenceTypeSchema.infer

export const EvidenceTypeResponseSchema = type(
  "'shipping-proof' | 'customer-communication' | 'refund-proof' | 'cancellation-policy' | 'terms-of-service' | 'receipt' | 'other'",
).describe('The type of evidence attached to a dispute defense.')

export type EvidenceTypeResponse = typeof EvidenceTypeResponseSchema.infer

export const EntityDisputeDefenseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
  ),
  id: DisputeDefenseTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema,
  status: DefenseStatusSchema,
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .or('null')
    .describe('Additional information provided with the defense.'),
  evidence: type(
    type(
      type({
        fileId: type(FileTokenSchema).and(type('unknown').describe('The ID of the uploaded file.')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Description of the evidence.'),
        type: EvidenceTypeResponseSchema,
      }),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe('Evidence files attached to the defense. A defense can contain up to 50 items.'),
  _links: type({ 'self?': UrlSchema, 'documentation?': UrlSchema }).describe(
    'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
  ),
})

export type EntityDisputeDefense = typeof EntityDisputeDefenseSchema.infer

export const CreateDefenseRequestSchema = type({
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .or('null')
    .describe('Additional information about the defense.'),
  evidence: type(
    type(
      type({
        fileId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID of an uploaded evidence file.'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('A short description of the evidence.'),
        type: EvidenceTypeSchema,
      }),
    ).array(),
  ).and(type('unknown[] <= 50')),
})

export type CreateDefenseRequest = typeof CreateDefenseRequestSchema.infer

export const ConnectRouteTokenSchema = type('string').and(/^crt_.+$/)

export type ConnectRouteToken = typeof ConnectRouteTokenSchema.infer

export const EntityRouteSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
  ),
  'id?': ConnectRouteTokenSchema.describe(
    'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
  ),
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the route.\nThat amount that will be routed to the specified destination.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the route. This description is shown in the reports.'),
  'destination?': type({
    type: RouteDestinationTypeResponseSchema,
    organizationId: OrganizationTokenSchema.describe(
      'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    ),
  }).describe('The destination of the route.'),
  'testmode?': TestmodeCreateSchema,
  'createdAt?': CreatedAtSchema,
  '_links?': type({ self: UrlSchema, documentation: UrlSchema, payment: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityRoute = typeof EntityRouteSchema.infer

export const RouteGetResponseSchema = type(EntityRouteSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    paymentId: 'unknown',
    amount: 'unknown',
    description: 'unknown',
    destination: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type RouteGetResponse = typeof RouteGetResponseSchema.infer

export const RouteCreateRequestSchema = type({
  amount: AmountSchema.describe('The amount to be routed.'),
  destination: type({
    type: RouteDestinationTypeSchema,
    organizationId: OrganizationTokenSchema.describe(
      'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    ),
  }).describe('The destination of the route.'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Description shown in reports.'),
}).describe('Payload to create a new delayed route for a payment.')

export type RouteCreateRequest = typeof RouteCreateRequestSchema.infer

export const RouteCreateResponseSchema = type(EntityRouteSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    paymentId: 'unknown',
    amount: 'unknown',
    destination: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type RouteCreateResponse = typeof RouteCreateResponseSchema.infer

export const EntityCustomerSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
  ),
  'id?': CustomerTokenSchema.describe(
    'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string | null').describe('The full name of the customer.'),
  'email?': type('string | null').describe(
    'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
  ),
  'locale?': type(LocaleResponseSchema)
    .or('null')
    .describe(
      'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    ),
  'metadata?': MetadataSchema,
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    dashboard: UrlSchema,
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
    ),
    'mandates?': UrlNullableSchema.describe(
      'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
    ),
    'subscriptions?': UrlNullableSchema.describe(
      'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityCustomer = typeof EntityCustomerSchema.infer

export const EntityCustomerResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
  ),
  'id?': CustomerTokenSchema.describe(
    'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string | null').describe('The full name of the customer.'),
  'email?': type('string | null').describe(
    'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
  ),
  'locale?': type(LocaleResponseSchema)
    .or('null')
    .describe(
      'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    ),
  'metadata?': MetadataSchema,
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    dashboard: UrlSchema,
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
    ),
    'mandates?': UrlNullableSchema.describe(
      'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
    ),
    'subscriptions?': UrlNullableSchema.describe(
      'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityCustomerResponse = typeof EntityCustomerResponseSchema.infer

export const CustomerResponseSchema = type(EntityCustomerResponseSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    name: 'unknown',
    email: 'unknown',
    locale: 'unknown',
    metadata: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type CustomerResponse = typeof CustomerResponseSchema.infer

export const MandateScopesSchema = type("'customer-present' | 'customer-not-present'").describe(
  'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
)

export type MandateScopes = typeof MandateScopesSchema.infer

export const MandateMethodSchema = type("'creditcard' | 'directdebit' | 'paypal'").describe(
  'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
)

export type MandateMethod = typeof MandateMethodSchema.infer

export const MandateDetailsCardLabelSchema = type(
  "'American Express' | 'Carta Si' | 'Carte Bleue' | 'Cartes Bancaires' | 'Dankort' | 'Diners Club' | 'Discover' | 'JCB' | 'Laser' | 'Maestro' | 'Mastercard' | 'Unionpay' | 'Visa'",
)
  .or('null')
  .describe("The card's label. Available for card mandates, if the card label could be detected.")

export type MandateDetailsCardLabel = typeof MandateDetailsCardLabelSchema.infer

export const MandateStatusSchema = type("'valid' | 'pending' | 'invalid'").describe(
  'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
)

export type MandateStatus = typeof MandateStatusSchema.infer

export const EntityMandateSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
  ),
  'id?': MandateTokenSchema.describe(
    'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  ),
  'mode?': ModeSchema,
  'method?': MandateMethodSchema,
  'consumerName?': type('string').describe("The customer's name."),
  'consumerAccount?': type('string | null').describe(
    "The customer's IBAN. Required for SEPA Direct Debit mandates.",
  ),
  'consumerBic?': type('string | null').describe("The BIC of the customer's bank."),
  'consumerEmail?': type('string | null').describe(
    "The customer's email address. Required for PayPal mandates.",
  ),
  'details?': type({
    'consumerName?': type('string | null').describe(
      "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerAccount?': type('string | null').describe(
      "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerBic?': type('string | null').describe(
      "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
    ),
    'cardHolder?': type('string | null').describe(
      "The card holder's name. Available for card mandates.",
    ),
    'cardNumber?': type('string | null').describe(
      'The last four digits of the card number. Available for card mandates.',
    ),
    'cardExpiryDate?': type('string | null').describe(
      "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
    ),
    'cardLabel?': MandateDetailsCardLabelSchema,
    'cardFingerprint?': type('string | null').describe(
      'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
    ),
  }),
  'signatureDate?': type('string | null').describe(
    'The date when the mandate was signed in `YYYY-MM-DD` format.',
  ),
  'mandateReference?': type('string | null').describe(
    'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
  ),
  'paypalBillingAgreementId?': type('string | null').describe(
    'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
  ),
  'payPalVaultId?': type('string | null').describe(
    'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
  ),
  'scopes?': type(type(MandateScopesSchema).array())
    .or('null')
    .describe(
      'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
    ),
  'status?': MandateStatusSchema,
  'customerId?': CustomerTokenSchema.describe(
    'The identifier referring to the [customer](get-customer) this mandate was linked to.',
  ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityMandate = typeof EntityMandateSchema.infer

export const MandateMethodResponseSchema = type("'creditcard' | 'directdebit' | 'paypal'").describe(
  'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
)

export type MandateMethodResponse = typeof MandateMethodResponseSchema.infer

export const MandateDetailsCardLabelResponseSchema = type(
  "'American Express' | 'Carta Si' | 'Carte Bleue' | 'Cartes Bancaires' | 'Dankort' | 'Diners Club' | 'Discover' | 'JCB' | 'Laser' | 'Maestro' | 'Mastercard' | 'Unionpay' | 'Visa'",
)
  .or('null')
  .describe("The card's label. Available for card mandates, if the card label could be detected.")

export type MandateDetailsCardLabelResponse = typeof MandateDetailsCardLabelResponseSchema.infer

export const MandateScopesResponseSchema = type(
  "'customer-present' | 'customer-not-present'",
).describe(
  'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
)

export type MandateScopesResponse = typeof MandateScopesResponseSchema.infer

export const MandateStatusResponseSchema = type("'valid' | 'pending' | 'invalid'").describe(
  'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
)

export type MandateStatusResponse = typeof MandateStatusResponseSchema.infer

export const EntityMandateResponseSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
  ),
  'id?': MandateTokenSchema.describe(
    'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  ),
  'mode?': ModeSchema,
  'method?': MandateMethodResponseSchema,
  'consumerName?': type('string').describe("The customer's name."),
  'consumerAccount?': type('string | null').describe(
    "The customer's IBAN. Required for SEPA Direct Debit mandates.",
  ),
  'consumerBic?': type('string | null').describe("The BIC of the customer's bank."),
  'consumerEmail?': type('string | null').describe(
    "The customer's email address. Required for PayPal mandates.",
  ),
  'details?': type({
    'consumerName?': type('string | null').describe(
      "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerAccount?': type('string | null').describe(
      "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerBic?': type('string | null').describe(
      "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
    ),
    'cardHolder?': type('string | null').describe(
      "The card holder's name. Available for card mandates.",
    ),
    'cardNumber?': type('string | null').describe(
      'The last four digits of the card number. Available for card mandates.',
    ),
    'cardExpiryDate?': type('string | null').describe(
      "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
    ),
    'cardLabel?': MandateDetailsCardLabelResponseSchema,
    'cardFingerprint?': type('string | null').describe(
      'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
    ),
  }),
  'signatureDate?': type('string | null').describe(
    'The date when the mandate was signed in `YYYY-MM-DD` format.',
  ),
  'mandateReference?': type('string | null').describe(
    'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
  ),
  'paypalBillingAgreementId?': type('string | null').describe(
    'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
  ),
  'payPalVaultId?': type('string | null').describe(
    'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
  ),
  'scopes?': type(type(MandateScopesResponseSchema).array())
    .or('null')
    .describe(
      'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
    ),
  'status?': MandateStatusResponseSchema,
  'customerId?': CustomerTokenSchema.describe(
    'The identifier referring to the [customer](get-customer) this mandate was linked to.',
  ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntityMandateResponse = typeof EntityMandateResponseSchema.infer

export const MandateResponseSchema = type(EntityMandateResponseSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    status: 'unknown',
    method: 'unknown',
    details: 'unknown',
    customerId: 'unknown',
    mandateReference: 'unknown',
    signatureDate: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type MandateResponse = typeof MandateResponseSchema.infer

export const MandateRequestSchema = type(EntityMandateSchema).and(
  type({ method: 'unknown', consumerName: 'unknown' }),
)

export type MandateRequest = typeof MandateRequestSchema.infer

export const SubscriptionStatusSchema = type(
  "'pending' | 'active' | 'canceled' | 'suspended' | 'completed'",
).describe(
  "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
)

export type SubscriptionStatus = typeof SubscriptionStatusSchema.infer

export const SubscriptionMethodSchema = type(
  "'creditcard' | 'directdebit' | 'paypal' | null",
).describe(
  "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
)

export type SubscriptionMethod = typeof SubscriptionMethodSchema.infer

export const SubscriptionStatusResponseSchema = type(
  "'pending' | 'active' | 'canceled' | 'suspended' | 'completed'",
).describe(
  "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
)

export type SubscriptionStatusResponse = typeof SubscriptionStatusResponseSchema.infer

export const SubscriptionMethodResponseSchema = type(
  "'creditcard' | 'directdebit' | 'paypal' | null",
).describe(
  "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
)

export type SubscriptionMethodResponse = typeof SubscriptionMethodResponseSchema.infer

export const EntitySubscriptionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
  ),
  id: SubscriptionTokenSchema.describe(
    'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
  ),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema,
  amount: AmountSchema.describe(
    'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  ),
  'times?': type('number.integer | null').describe(
    'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
  ),
  'timesRemaining?': type('number.integer | null').describe(
    'Number of payments left for the subscription.',
  ),
  interval: type('string')
    .and(/^\d+ (days?|weeks?|months?)$/)
    .describe(
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
  startDate: type('string').describe('The start date of the subscription in `YYYY-MM-DD` format.'),
  'nextPaymentDate?': type('string | null').describe(
    'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
  ),
  'description?': type('string').describe(
    "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
  ),
  'method?': SubscriptionMethodResponseSchema,
  'applicationFee?': type({ amount: AmountSchema, description: 'string' }).describe(
    'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
  ),
  'metadata?': MetadataSchema.describe(
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  ),
  'webhookUrl?': type('string | null').describe(
    "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
  ),
  customerId: CustomerTokenSchema.describe('The customer this subscription belongs to.'),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe('The mandate used for this subscription, if any.'),
  createdAt: CreatedAtSchema,
  'canceledAt?': type('string | null').describe(
    "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
  ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'testmode?': TestmodeCreateSchema,
  _links: type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) this subscription was created for.',
    ),
    'mandate?': UrlNullableSchema.describe(
      'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
    ),
    profile: UrlSchema.describe(
      'The API resource URL of the [profile](get-profile) this subscription was created for.',
    ),
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type EntitySubscription = typeof EntitySubscriptionSchema.infer

export const SubscriptionResponseSchema = type(EntitySubscriptionSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    customerId: 'unknown',
    createdAt: 'unknown',
    status: 'unknown',
    amount: 'unknown',
    description: 'unknown',
    method: 'unknown',
    times: 'unknown',
    timesRemaining: 'unknown',
    interval: 'unknown',
    startDate: 'unknown',
    webhookUrl: 'unknown',
    metadata: 'unknown',
    _links: 'unknown',
  }),
)

export type SubscriptionResponse = typeof SubscriptionResponseSchema.infer

export const SubscriptionRequestSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
  ),
  'id?': SubscriptionTokenSchema.describe(
    'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
  ),
  'mode?': ModeSchema,
  'status?': SubscriptionStatusSchema,
  'amount?': AmountSchema.describe(
    'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  ),
  'times?': type('number.integer | null').describe(
    'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
  ),
  'timesRemaining?': type('number.integer | null').describe(
    'Number of payments left for the subscription.',
  ),
  'interval?': type('string')
    .and(/^\d+ (days?|weeks?|months?)$/)
    .describe(
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
  'startDate?': type('string').describe(
    'The start date of the subscription in `YYYY-MM-DD` format.',
  ),
  'nextPaymentDate?': type('string | null').describe(
    'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
  ),
  'description?': type('string').describe(
    "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
  ),
  'method?': SubscriptionMethodSchema,
  'applicationFee?': type({ amount: AmountSchema, description: 'string' }).describe(
    'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
  ),
  'metadata?': MetadataSchema.describe(
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  ),
  'webhookUrl?': type('string | null').describe(
    "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
  ),
  'customerId?': CustomerTokenSchema.describe('The customer this subscription belongs to.'),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe('The mandate used for this subscription, if any.'),
  'createdAt?': CreatedAtSchema,
  'canceledAt?': type('string | null').describe(
    "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
  ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) this subscription was created for.',
    ),
    'mandate?': UrlNullableSchema.describe(
      'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
    ),
    profile: UrlSchema.describe(
      'The API resource URL of the [profile](get-profile) this subscription was created for.',
    ),
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
    ),
    documentation: UrlSchema,
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const SalesInvoiceStatusSchema = type("'draft' | 'issued' | 'paid'").describe(
  'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
)

export type SalesInvoiceStatus = typeof SalesInvoiceStatusSchema.infer

export const SalesInvoiceRequestSchema = type(
  type(EntitySalesInvoiceSchema).and(
    type({
      status: 'unknown',
      recipientIdentifier: 'unknown',
      recipient: 'unknown',
      lines: 'unknown',
    }),
  ),
).and(
  type({
    'status?': SalesInvoiceStatusSchema,
    'paymentDetails?': SalesInvoicePaymentDetailsSchema.describe(
      'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
    ),
  }),
)

export type SalesInvoiceRequest = typeof SalesInvoiceRequestSchema.infer

export const DeleteValuesSalesInvoiceSchema = type({ 'testmode?': TestmodeSchema })

export type DeleteValuesSalesInvoice = typeof DeleteValuesSalesInvoiceSchema.infer

export const SalesInvoiceStatusUpdateSchema = type(
  "'draft' | 'issued' | 'paid' | 'cancelled' | 'payment-reversed'",
).describe(
  'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
)

export type SalesInvoiceStatusUpdate = typeof SalesInvoiceStatusUpdateSchema.infer

export const UpdateValuesSalesInvoiceSchema = type({
  'testmode?': TestmodeSchema,
  'status?': SalesInvoiceStatusUpdateSchema.describe(
    'The status for the invoice to end up in.\n\nDependent parameters: `paymentDetails` for `paid`, `emailDetails` for `issued` and `paid`.\n\nTo cancel a `paid` invoice, first set the status to `payment-reversed`, then set it to `cancelled`.',
  ),
  'memo?': type('string | null').describe(
    'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
  ),
  'paymentTerm?': SalesInvoicePaymentTermSchema,
  'paymentDetails?': SalesInvoicePaymentDetailsSchema.describe(
    'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
  ),
  'emailDetails?': SalesInvoiceEmailDetailsSchema.describe(
    'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  ),
  'recipientIdentifier?': type('string').describe(
    "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
  ),
  'recipient?': SalesInvoiceRecipientSchema.describe(
    'The recipient object should contain all the information relevant to create an invoice for an intended\nrecipient. This data will be stored, updated, and re-used as appropriate, based on the `recipientIdentifier`.',
  ),
  'lines?': type(type(SalesInvoiceLineItemSchema).array())
    .or('null')
    .describe(
      'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    ),
  'discount?': SalesInvoiceDiscountSchema.describe(
    'The discount to be applied to the entire invoice, possibly on top of the line item discounts.',
  ),
  'isEInvoice?': type('boolean').describe(
    "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
  ),
})

export type UpdateValuesSalesInvoice = typeof UpdateValuesSalesInvoiceSchema.infer

export const AccountCurrencySchema = type("'EUR'").describe(
  "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
)

export type AccountCurrency = typeof AccountCurrencySchema.infer

export const TransactionTypeSchema = type(
  "'card-payment' | 'bank-transfer' | 'psp-transfer' | 'internal-transfer' | 'ideal-payment' | 'fee' | 'correction' | 'direct-debit' | 'direct-debit-refund' | 'rewards-payout'",
).describe(
  'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
)

export type TransactionType = typeof TransactionTypeSchema.infer

export const CounterpartySchema = type({
  'identifier?': type('string').describe('The account identifier (e.g. IBAN) of the counterparty.'),
  'name?': type('string').describe('The name of the counterparty.'),
}).describe(
  'The counterparty involved in the transaction, including their name and account identifier.',
)

export type Counterparty = typeof CounterpartySchema.infer

export const AfterBalanceSchema = type({
  total: AmountSchema.describe('The total balance of the business account after this transaction.'),
}).describe('The balance of the business account after this transaction was processed.')

export type AfterBalance = typeof AfterBalanceSchema.infer

export const EntityTransactionSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
  ),
  'id?': BusinessAccountTransactionTokenSchema.describe(
    'The identifier uniquely referring to this transaction. Mollie assigns this identifier at transaction creation\ntime.',
  ),
  'businessAccountId?': BusinessAccountTokenSchema.describe(
    'The identifier of the business account this transaction belongs to.',
  ),
  'creditDebitIndicator?': CreditDebitIndicatorSchema,
  'type?': TransactionTypeSchema,
  'amount?': AmountSchema.describe(
    'The amount of the transaction, e.g. `{"currency":"EUR", "value":"100.00"}`.',
  ),
  'description?': type('string | null').describe('A short description of the transaction.'),
  'counterparty?': CounterpartySchema.describe('The counterparty involved in this transaction.'),
  'afterBalance?': AfterBalanceSchema.describe(
    'The balance of the business account after this transaction was processed.',
  ),
  'processedAt?': type('string | null').describe(
    'The date and time when the transaction was processed, in ISO 8601 format.',
  ),
  'mode?': ModeSchema,
  'createdAt?': CreatedAtSchema,
})

export type EntityTransaction = typeof EntityTransactionSchema.infer

export const TransactionResponseSchema = type(EntityTransactionSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    businessAccountId: 'unknown',
    mode: 'unknown',
    creditDebitIndicator: 'unknown',
    type: 'unknown',
    amount: 'unknown',
    createdAt: 'unknown',
  }),
)

export type TransactionResponse = typeof TransactionResponseSchema.infer

export const TransferRequestSchema = type(EntityTransferSchema).and(
  type({
    debtorIban: 'unknown',
    creditor: 'unknown',
    amount: 'unknown',
    transferScheme: 'unknown',
  }),
)

export type TransferRequest = typeof TransferRequestSchema.infer

export const AccountNumberFormatSchema = type("'iban'").describe(
  'The format of the account number.',
)

export type AccountNumberFormat = typeof AccountNumberFormatSchema.infer

export const CreditorBankAccountSchema = type({
  accountHolderName: type('string').describe(
    'The full name of the creditor account holder to verify against bank records.',
  ),
  format: AccountNumberFormatSchema.describe('The format of the bank account details provided.'),
  accountNumber: type('string').describe('The bank account details of the creditor.'),
}).describe('The bank account details of the creditor (recipient) for Verification of Payee.')

export type CreditorBankAccount = typeof CreditorBankAccountSchema.infer

export const VerificationOfPayeeRequestSchema = type({
  creditorBankAccount: CreditorBankAccountSchema.describe(
    'The bank account details of the creditor (recipient) to verify.',
  ),
  'testmode?': TestmodeCreateSchema,
}).describe(
  'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
)

export type VerificationOfPayeeRequest = typeof VerificationOfPayeeRequestSchema.infer

export const VerificationResultSchema = type(
  "'match' | 'no-match' | 'close-match' | 'not-available'",
).describe('The result of the Verification of Payee check.')

export type VerificationResult = typeof VerificationResultSchema.infer

export const AccountNumberFormatResponseSchema = type("'iban'").describe(
  'The format of the account number.',
)

export type AccountNumberFormatResponse = typeof AccountNumberFormatResponseSchema.infer

export const CreditorBankAccountResponseSchema = type({
  accountHolderName: type('string').describe(
    'The full name of the creditor account holder to verify against bank records.',
  ),
  format: AccountNumberFormatResponseSchema.describe(
    'The format of the bank account details provided.',
  ),
  accountNumber: type('string').describe('The bank account details of the creditor.'),
}).describe('The bank account details of the creditor (recipient) for Verification of Payee.')

export type CreditorBankAccountResponse = typeof CreditorBankAccountResponseSchema.infer

export const VerificationOfPayeeResponseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
  ),
  mode: ModeSchema,
  creditorBankAccount: CreditorBankAccountResponseSchema.describe(
    'The bank account details of the creditor that were verified.',
  ),
  verificationResult: type({
    outcome: VerificationResultSchema,
    'accountHolderName?': type('string').describe(
      'The corrected name if the verification result is `close_match`.',
    ),
  }),
  createdAt: CreatedAtSchema,
}).describe(
  "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
)

export type VerificationOfPayeeResponse = typeof VerificationOfPayeeResponseSchema.infer

export const CreateDraftTransferRequestSchema = type(EntityDraftTransferSchema).and(
  type({ debtorIban: 'unknown', creditor: 'unknown', amount: 'unknown', description: 'unknown' }),
)

export type CreateDraftTransferRequest = typeof CreateDraftTransferRequestSchema.infer

export const PayoutRequestSchema = type(EntityPayoutSchema).and(type({ balanceId: 'unknown' }))

export type PayoutRequest = typeof PayoutRequestSchema.infer

export const ListEntityBalanceSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
  ),
  id: BalanceTokenSchema.describe('The identifier uniquely referring to this balance.'),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: CurrenciesSchema.describe("The balance's ISO 4217 currency code."),
  description: type('string').describe(
    'The description or name of the balance. Can be used to denote the purpose of the balance.',
  ),
  status: BalanceStatusSchema,
  'transferFrequency?': BalanceTransferFrequencySchema,
  'transferThreshold?': type(AmountSchema).and(
    type('unknown').describe(
      'The minimum amount configured for scheduled automatic settlements. As soon as the amount on the balance exceeds\nthis threshold, the complete balance will be paid out to the transfer destination according to the configured\nfrequency.',
    ),
  ),
  'transferReference?': type('string | null').describe(
    'The transfer reference set to be included in all the transfers for this balance.',
  ),
  'transferDestination?': type(
    type({
      'type?': BalanceTransferDestinationTypeSchema,
      'bankAccount?': type('string').describe(
        'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
      ),
      'beneficiaryName?': type('string').describe(
        'The full name of the beneficiary the balance amount is to be transferred to.',
      ),
    }),
  )
    .or('null')
    .describe(
      'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
    ),
  availableAmount: type(AmountSchema).and(
    type('unknown').describe(
      'The amount directly available on the balance, e.g. `{"currency":"EUR", "value":"100.00"}`.',
    ),
  ),
  pendingAmount: type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is queued to be transferred to your balance. For example, a credit card payment can take a\nfew days to clear.',
    ),
  ),
  _links: type({ 'self?': UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityBalance = typeof ListEntityBalanceSchema.infer

export const ListEntityPaymentSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
  ),
  'id?': PaymentTokenSchema.describe(
    'The identifier uniquely referring to this payment. Mollie assigns this identifier at payment creation time. Mollie\nwill always refer to the payment by this ID. Example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    ),
  'amount?': AmountSchema.describe(
    'The amount that you want to charge, e.g. `{currency:"EUR", value:"1000.00"}` if you would want to charge €1000.00.\n\nYou can find the minimum and maximum amounts per payment method in our help center. Additionally, they can be\nretrieved using the Get method endpoint.\n\nIf a tip was added for a Point-of-Sale payment, the amount will be updated to reflect the initial amount plus the\ntip amount.',
  ),
  'amountRefunded?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already refunded. Only available when refunds are available for this payment. For some\npayment methods, this amount may be higher than the payment amount, for example to allow reimbursement of the\ncosts for a return shipment to the customer.',
    ),
  ),
  'amountRemaining?': type(AmountSchema).and(
    type('unknown').describe(
      'The remaining amount that can be refunded. Only available when refunds are available for this payment.',
    ),
  ),
  'amountCaptured?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that is already captured for this payment. Only available when this payment supports captures.',
    ),
  ),
  'amountChargedBack?': type(AmountSchema).and(
    type('unknown').describe(
      'The total amount that was charged back for this payment. Only available when the total charged back amount is not\nzero.',
    ),
  ),
  'redirectUrl?': type('string | null').describe(
    'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  ),
  'cancelUrl?': type('string | null').describe(
    'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  ),
  'webhookUrl?': type('string | null').describe(
    "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  ),
  'lines?': type(
    type(
      type(PaymentLineItemResponseSchema).and(
        type({
          'recurring?': RecurringLineItemSchema.describe(
            'The details of subsequent recurring billing cycles. These parameters are used in the Mollie Checkout\nto inform the shopper of the details for recurring products in the payments.',
          ),
        }),
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
    ),
  'billingAddress?': type(PaymentAddressSchema)
    .and(
      type({
        'organizationName?': type('unknown').describe(
          'The name of the organization, in case the addressee is an organization.\n\nRequired for payment method `billie`.',
        ),
      }),
    )
    .describe(
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    ),
  'shippingAddress?': PaymentAddressSchema.describe(
    "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
  ),
  'locale?': type(LocaleResponseSchema)
    .or('null')
    .describe(
      'Allows you to preset the language to be used in the hosted payment pages shown to the customer. Setting a locale\nis highly recommended and will greatly improve your conversion rate. When this parameter is omitted the browser\nlanguage will be used instead if supported by the payment method. You can provide any `xx_XX` format ISO 15897\nlocale, but our hosted payment pages currently only support the specified languages.\n\nFor bank transfer payments specifically, the locale will determine the target bank account the customer has to\ntransfer the money to. We have dedicated bank accounts for Belgium, Germany, and The Netherlands. Having the\ncustomer use a local bank account greatly increases the conversion and speed of payment.',
    ),
  'countryCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe(
      "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
    ),
  'method?': 'unknown',
  'issuer?': type('string | null').describe(
    '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
  ),
  'restrictPaymentMethodsToCountry?': type('string | null').describe(
    "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  ),
  'metadata?': MetadataSchema,
  'captureMode?': CaptureModeResponseSchema,
  'captureDelay?': type(type('string').and(/^\d+ (hours?|days?)$/))
    .or('null')
    .describe(
      "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
    ),
  'captureBefore?': type('string | null').describe(
    'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
  ),
  'applicationFee?': type(
    type({
      amount: AmountSchema.describe(
        "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
      ),
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
        ),
    }),
  )
    .or('null')
    .describe(
      "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
    ),
  'routing?': type(type(EntityPaymentRouteResponseSchema).array())
    .or('null')
    .describe(
      "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
    ),
  'sequenceType?': SequenceTypeResponseSchema.describe(
    "**Only relevant for recurring payments.**\n\nIndicate which part of a recurring sequence this payment is for.\n\nRecurring payments can only take place if a mandate is available. A common way to establish such a mandate is\nthrough a `first` payment. With a `first` payment, the customer agrees to automatic recurring charges taking place\non their account in the future.\n\nIf set to `recurring`, the customer's card is charged automatically.\n\nDefaults to `oneoff`, which is a regular non-recurring payment.\n\nFor PayPal payments, recurring is only possible if your connected PayPal account allows it. You can call our\n[Methods API](list-methods) with parameter `sequenceType: first` to discover which payment methods on your account\nare set up correctly for recurring payments.",
  ),
  'subscriptionId?': type(SubscriptionTokenSchema)
    .or('null')
    .describe(
      'If the payment was automatically created via a subscription, the ID of the [subscription](get-subscription) will\nbe added to the response.',
    ),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe(
      "**Only relevant for recurring payments and stored cards.**\n\nWhen creating recurring or stored cards payments, the ID of a specific [mandate](get-mandate) can be supplied to indicate which of\nthe customer's accounts should be debited.",
    ),
  'customerId?': type(CustomerTokenSchema)
    .or('null')
    .describe(
      'The ID of the [customer](get-customer) the payment is being created for. This is used primarily for recurring\npayments, but can also be used on regular payments to enable single-click payments.\n\nIf `sequenceType` is set to `recurring`, this field is required.',
    ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the [settlement](get-settlement) this payment was settled with.',
    ),
  'orderId?': type(OrderTokenSchema)
    .or('null')
    .describe(
      'If the payment was created for an [order](get-order), the ID of that order will be part of the response.',
    ),
  'status?': PaymentStatusSchema,
  'statusReason?': StatusReasonSchema,
  'isCancelable?': type('boolean | null').describe(
    'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
  ),
  'details?': PaymentDetailsSchema,
  'createdAt?': CreatedAtSchema,
  'authorizedAt?': type('string | null').describe(
    'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
  ),
  'paidAt?': type('string | null').describe(
    'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
  ),
  'expiresAt?': type('string | null').describe(
    'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
  ),
  'expiredAt?': type('string | null').describe(
    'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
  ),
  'failedAt?': type('string | null').describe(
    'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
  ),
  'dueDate?': type('string | null').describe(
    'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
  ),
  'storeCredentials?': type('boolean').describe(
    'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
  ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    'checkout?': UrlSchema.describe(
      'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
    ),
    'mobileAppCheckout?': UrlSchema.describe(
      'The deeplink URL to the app of the payment method. Currently only available for `bancontact`.',
    ),
    'changePaymentState?': UrlNullableSchema.describe(
      'For test mode payments in certain scenarios, a hosted interface is available to help you test different\npayment states.\n\nFirstly, for recurring test mode payments. Recurring payments do not have a checkout URL, because these\npayments are executed without any user interaction.\n\nSecondly, for paid test mode payments. The payment state screen will then allow you to create a refund or\nchargeback for the test payment.',
    ),
    dashboard: UrlSchema.describe('Direct link to the payment in the Mollie Dashboard.'),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the [refunds](list-payment-refunds) that belong to this payment.',
    ),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the [chargebacks](list-payment-chargebacks) that belong to this\npayment.',
    ),
    'captures?': UrlSchema.describe(
      'The API resource URL of the [captures](list-payment-captures) that belong to this payment.',
    ),
    'settlement?': UrlSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this payment has been settled with.\nNot present if not yet settled.',
    ),
    'customer?': UrlSchema.describe('The API resource URL of the [customer](get-customer).'),
    'mandate?': UrlSchema.describe('The API resource URL of the [mandate](get-mandate).'),
    'subscription?': UrlSchema.describe(
      'The API resource URL of the [subscription](get-subscription).',
    ),
    'order?': UrlSchema.describe(
      'The API resource URL of the [order](get-order) this payment was created for. Not present if not created for an\norder.',
    ),
    'terminal?': UrlSchema.describe(
      'The API resource URL of the [terminal](get-terminal) this payment was created for. Only present for\npoint-of-sale payments.',
    ),
    'status?': UrlSchema.describe(
      'Link to customer-facing page showing the status of the bank transfer (to verify if the transaction was\nsuccessful).',
    ),
    'payOnline?': UrlSchema.describe(
      'Link to Mollie Checkout page allowing customers to select a different payment method instead of legacy\nbank transfer.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityPayment = typeof ListEntityPaymentSchema.infer

export const ListPaymentResponseSchema = type(ListEntityPaymentSchema).and(
  type({
    'method?': MethodResponseSchema.describe(
      'The payment method used for this transaction. If a specific method was selected during payment initialization,\nthis field reflects that choice.',
    ),
  }),
)

export type ListPaymentResponse = typeof ListPaymentResponseSchema.infer

export const ListSettlementPaymentResponseSchema = type(ListPaymentResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementPaymentStatusSchema,
    'settlementAmount?': type(AmountSchema).and(
      type('unknown').describe(
        'The amount settled to your account for this payment, converted to the currency your account is settled in.\n\nAmounts not settled by Mollie are not reflected here (e.g. PayPal or gift cards). If no amount is settled by\nMollie, this field is omitted from the response.',
      ),
    ),
  }),
)

export type ListSettlementPaymentResponse = typeof ListSettlementPaymentResponseSchema.infer

export const ListEntityCaptureSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
  ),
  'id?': CaptureTokenSchema.describe(
    'The identifier uniquely referring to this capture. Example: `cpt_mNepDkEtco6ah3QNPUGYH`.',
  ),
  'mode?': ModeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the capture.'),
  'amount?': AmountNullableSchema.describe(
    'The amount captured. If no amount is provided, the full authorized amount is captured.',
  ),
  'status?': CaptureStatusResponseSchema,
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this capture was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'shipmentId?': type(ShipmentTokenSchema)
    .or('null')
    .describe(
      'The unique identifier of the shipment that triggered the creation of this capture, if applicable. For example:\n`shp_gNapNy9qQTUFZYnCrCF7J`.',
    ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this capture was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the capture is not settled (yet).',
    ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this capture belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this capture has been settled with. Not present if\nnot yet settled.',
    ),
    'shipment?': UrlNullableSchema.describe(
      "The API resource URL of the [shipment](get-shipment) this capture is associated with. Not present if\nit isn't associated with a shipment.",
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityCapture = typeof ListEntityCaptureSchema.infer

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export type ListCaptureResponse = typeof ListCaptureResponseSchema.infer

export const ListSettlementCaptureResponseSchema = type(ListCaptureResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementCaptureStatusSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount settled to your account for this capture, converted to the currency your account is settled in.',
    ),
  }),
)

export type ListSettlementCaptureResponse = typeof ListSettlementCaptureResponseSchema.infer

export const ListEntityRefundSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
  ),
  'id?': RefundTokenSchema.describe(
    'The identifier uniquely referring to this refund. Mollie assigns this identifier at refund creation time. Mollie\nwill always refer to the refund by this ID. Example: `re_4qqhO89gsT`.',
  ),
  'mode?': ModeSchema,
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'The description of the refund that may be shown to your customer, depending on the payment method used.',
    ),
  'amount?': AmountSchema.describe(
    'The amount refunded to your customer with this refund. The amount is allowed to be lower than the original payment\namount.',
  ),
  'metadata?': MetadataSchema,
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment this refund was created for.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this refund was settled with. This field is omitted if the refund is not settled (yet).',
    ),
  'status?': RefundStatusResponseSchema,
  'createdAt?': CreatedAtSchema,
  'externalReference?': type({
    'type?': RefundExternalReferenceTypeResponseSchema,
    'id?': type('string').describe('Unique reference from the payment provider'),
  }),
  'reverseRouting?': type('boolean | null').describe(
    '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
  ),
  'routingReversals?': type(
    type(
      type({
        'amount?': AmountSchema.describe('The amount that will be pulled back.'),
        'source?': type({
          'type?': RefundRoutingReversalsSourceTypeResponseSchema,
          'organizationId?': OrganizationTokenSchema.describe(
            'Required for source type `organization`. The ID of the connected organization the funds should be pulled\nback from.',
          ),
        }).describe('Where the funds will be pulled back from.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      '*This feature is only available to marketplace operators.*\n\nWhen creating refunds for *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back funds from the connected merchant(s), you can use this parameter to specify what amount\nneeds to be reversed from which merchant(s).\n\nIf you simply want to fully reverse the routed funds, you can also use the `reverseRouting` parameter instead.',
    ),
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this refund belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this refund has been settled with. Not present if not\nyet settled.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityRefund = typeof ListEntityRefundSchema.infer

export const ListRefundResponseSchema = ListEntityRefundSchema

export type ListRefundResponse = typeof ListRefundResponseSchema.infer

export const ListSettlementRefundResponseSchema = type(ListRefundResponseSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'status?': SettlementRefundStatusSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount deducted from your account balance for this refund, converted to the currency your account is\nsettled in. Always a **negative** amount.\n\nFor refunds not directly processed by Mollie (e.g. PayPal), the settlement amount is zero.',
    ),
  }),
)

export type ListSettlementRefundResponse = typeof ListSettlementRefundResponseSchema.infer

export const ListEntityChargebackSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
  ),
  id: ChargebackTokenSchema.describe(
    'The identifier uniquely referring to this chargeback. Example: `chb_n9z0tp`.',
  ),
  amount: AmountSchema.describe('The amount charged back by the customer.'),
  'reason?': type(
    type({
      code: type('string').describe('Technical code provided by the bank.'),
      description: type('string').describe('A more detailed human-friendly description.'),
    }),
  )
    .or('null')
    .describe(
      'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
    ),
  paymentId: PaymentTokenSchema.describe(
    'The unique identifier of the payment this chargeback was created for. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'settlementId?': type(SettlementTokenSchema)
    .or('null')
    .describe(
      'The identifier referring to the settlement this payment was settled with. For example, `stl_BkEjN2eBb`. This field\nis omitted if the refund is not settled (yet).',
    ),
  createdAt: CreatedAtSchema,
  'reversedAt?': type('string | null').describe(
    'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  _links: type({
    self: UrlSchema,
    payment: UrlSchema.describe(
      'The API resource URL of the [payment](get-payment) that this chargeback belongs to.',
    ),
    'settlement?': UrlNullableSchema.describe(
      'The API resource URL of the [settlement](get-settlement) this chargeback has been settled with. Not present if\nnot yet settled.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityChargeback = typeof ListEntityChargebackSchema.infer

export const ListSettlementChargebackResponseSchema = type(ListEntityChargebackSchema).and(
  type({
    'mode?': SettlementModeSchema,
    'settlementAmount?': AmountNullableSchema.describe(
      'The amount deducted from your account balance for this chargeback, converted to the currency your account is\nsettled in. Always a **negative** amount.',
    ),
  }),
)

export type ListSettlementChargebackResponse = typeof ListSettlementChargebackResponseSchema.infer

export const ListEntityInvoiceSchema = type({
  resource: type('string').describe(
    'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
  ),
  id: InvoiceTokenSchema,
  reference: type('string').describe(
    'The reference number of the invoice. An example value would be: `2024.10000`.',
  ),
  vatNumber: type('string | null').describe(
    'The VAT number to which the invoice was issued to, if applicable.',
  ),
  status: InvoiceStatusSchema,
  netAmount: type(AmountSchema).and(
    type('unknown').describe('Total amount of the invoice, excluding VAT.'),
  ),
  vatAmount: type(AmountSchema).and(
    type('unknown').describe(
      'VAT amount of the invoice. Only applicable to merchants registered in the Netherlands. For EU merchants, VAT will\nbe shifted to the recipient (as per article 44 and 196 in the EU VAT Directive 2006/112). For merchants outside\nthe EU, no VAT will be charged.',
    ),
  ),
  grossAmount: type(AmountSchema).and(
    type('unknown').describe('Total amount of the invoice, including VAT.'),
  ),
  lines: type(
    type({
      period: type('string').describe(
        'The administrative period in `YYYY-MM` on which the line should be booked.',
      ),
      description: type('string').describe('Description of the product.'),
      count: type('number.integer').describe(
        'Number of products invoiced. For example, the number of payments.',
      ),
      vatPercentage: type('number.integer').describe(
        'VAT percentage rate that applies to this product.',
      ),
      amount: AmountSchema.describe('Line item amount excluding VAT.'),
    }),
  )
    .array()
    .describe('The collection of products which make up the invoice.'),
  issuedAt: type('string').describe('The invoice date in `YYYY-MM-DD` format.'),
  'paidAt?': type('string | null').describe(
    'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
  ),
  'dueAt?': type('string | null').describe(
    'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
  ),
  _links: type({
    'self?': UrlSchema.describe('URL to the current invoice resource.'),
    'pdf?': UrlSchema.describe('URL to a downloadable PDF of the invoice.'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityInvoice = typeof ListEntityInvoiceSchema.infer

export const ListEntityPermissionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
  ),
  id: PermissionTokenSchema.describe(
    'The identifier uniquely referring to this permission. Example: `payments.read`.',
  ),
  description: type('string').describe(
    'A short description of what kind of access the permission enables.',
  ),
  granted: type('boolean').describe(
    'Whether this permission is granted to the app by the organization.',
  ),
  _links: type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityPermission = typeof ListEntityPermissionSchema.infer

export const ListEntityProfileSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
  ),
  'id?': type('string').describe(
    'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string').describe(
    "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
  ),
  'website?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    ),
  'email?': type('string').describe(
    "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
  ),
  'phone?': type('string').describe(
    "The phone number associated with the profile's trade name or brand.",
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe("The products or services offered by the profile's website or application."),
  'countriesOfActivity?': type('string[]').describe(
    "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
  ),
  'businessCategory?': type('string | null').describe(
    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  ),
  'status?': ProfileStatusResponseSchema,
  'review?': type({ 'status?': ProfileReviewStatusResponseSchema }).describe(
    'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
  ),
  'createdAt?': CreatedAtSchema,
  '_links?': type({
    'self?': UrlSchema,
    'dashboard?': UrlSchema.describe('Link to the profile in the Mollie dashboard.'),
    'chargebacks?': UrlSchema.describe(
      'The API resource URL of the chargebacks that belong to this profile.',
    ),
    'methods?': UrlSchema.describe(
      'The API resource URL of the methods that are enabled for this profile.',
    ),
    'payments?': UrlSchema.describe(
      'The API resource URL of the payments that belong to this profile.',
    ),
    'refunds?': UrlSchema.describe(
      'The API resource URL of the refunds that belong to this profile.',
    ),
    'checkoutPreviewUrl?': UrlSchema.describe(
      'The hosted checkout preview URL. You need to be logged in to access this page.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityProfile = typeof ListEntityProfileSchema.infer

export const ListProfileResponseSchema = type(ListEntityProfileSchema).and(
  type({
    businessCategory: type(BusinessCategorySchema).or('null'),
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    name: 'unknown',
    website: 'unknown',
    email: 'unknown',
    phone: 'unknown',
    status: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type ListProfileResponse = typeof ListProfileResponseSchema.infer

export const ListEntityClientSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
  ),
  id: OrganizationTokenSchema.describe(
    'The identifier uniquely referring to this client. Example: `org_12345678`.',
  ),
  'commission?': type(type({ 'count?': type('number.integer').describe('The commission count.') }))
    .or('null')
    .describe('The commission object.'),
  'organizationCreatedAt?': type('string').describe(
    'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  _links: type({
    self: UrlSchema,
    'organization?': UrlSchema.describe("The API resource URL of the client's organization."),
    'onboarding?': UrlSchema.describe("The API resource URL of the client's onboarding status."),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityClient = typeof ListEntityClientSchema.infer

export const ListEntityWebhookSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
  ),
  id: type('string').describe('The identifier uniquely referring to this subscription.'),
  url: type('string').describe("The subscription's events destination."),
  profileId: type('string | null').describe(
    'The identifier uniquely referring to the profile that created the subscription.',
  ),
  createdAt: type('string').describe("The subscription's date time of creation."),
  name: type('string').describe("The subscription's name."),
  eventTypes: type(WebhookEventTypesResponseSchema)
    .array()
    .describe('The events types that are subscribed.'),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityWebhook = typeof ListEntityWebhookSchema.infer

export const ListEntityUnmatchedCreditTransferSchema = type({
  resource: type('string').describe(
    'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
  ),
  id: UnmatchedCreditTransferTokenSchema.describe(
    'The identifier uniquely referring to this unmatched credit transfer.',
  ),
  profileId: ProfileTokenSchema,
  amount: AmountSchema,
  source: type({
    format: type('string').describe('The format of the source account. Currently always `iban`.'),
    accountHolderName: type('string').describe(
      'The name of the account holder who sent the unmatched credit transfer.',
    ),
    iban: type('string').describe("The IBAN of the sender's bank account."),
    bic: type('string').describe("The BIC of the sender's bank."),
  }).describe('Details about the sender of the credit transfer.'),
  remittanceInformation: type({
    'unstructured?': type('string').describe(
      'Unstructured remittance information, such as a free-text payment description.',
    ),
    'references?': type({
      'creditorReference?': type('string | null').describe('The creditor reference.'),
      'endToEndId?': type('string').describe('The end-to-end identifier.'),
    }).describe('Structured references provided with the unmatched credit transfer.'),
  }).describe('Remittance information provided with the unmatched credit transfer.'),
  status: UnmatchedCreditTransferStatusSchema.describe(
    'The status of the unmatched credit transfer.',
  ),
  createdAt: CreatedAtSchema,
  expiresAt: type('string').describe(
    'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  'paymentIds?': type(PaymentTokenSchema)
    .array()
    .describe(
      'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
    ),
  _links: type({
    'self?': type({ 'href?': 'string', 'type?': 'string' }).describe(
      'The URL to this unmatched credit transfer.',
    ),
  }).describe('Links to related resources.'),
})

export type ListEntityUnmatchedCreditTransfer = typeof ListEntityUnmatchedCreditTransferSchema.infer

export const ListEntityMethodSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
  ),
  id: MethodIdSchema.describe(
    'The unique identifier of the payment method. When used during [payment creation](create-payment), the payment\nmethod selection screen will be skipped.',
  ),
  description: type('string').describe(
    'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
  ),
  minimumAmount: type(AmountSchema).and(
    type('unknown').describe('The minimum payment amount required to use this payment method.'),
  ),
  maximumAmount: AmountNullableSchema.describe(
    'The maximum payment amount allowed when using this payment method. If there is no method-specific maximum, `null`\nis returned instead.',
  ),
  image: type({
    size1x: type('string').describe('The URL pointing to an icon of 32 by 24 pixels.'),
    size2x: type('string').describe('The URL pointing to an icon of 64 by 48 pixels.'),
    svg: type('string').describe(
      'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
    ),
  }).describe('URLs of images representing the payment method.'),
  status: MethodStatusSchema,
  'issuers?': type(
    type({
      resource: 'string',
      id: 'string',
      name: type('string').describe('The full name of the issuer.'),
      image: type({
        'size1x?': type('string').describe('The URL pointing to an icon of 32 by 24 pixels.'),
        'size2x?': type('string').describe('The URL pointing to an icon of 64 by 48 pixels.'),
        'svg?': type('string').describe(
          'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        ),
      }).describe(
        'URLs of images representing the issuer.\nrequired:\n  - size1x\n  - size2x\n  - svg',
      ),
    }),
  )
    .array()
    .describe(
      "**Optional include.** Array of objects for each 'issuer' that is available for this payment method. Only relevant\nfor iDEAL, KBC/CBC, gift cards, and vouchers.",
    ),
  _links: type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityMethod = typeof ListEntityMethodSchema.infer

export const ListEntityMethodAllSchema = type(ListEntityMethodSchema).and(
  type({
    'pricing?': type(
      type({
        description: type('string').describe(
          'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
        ),
        fixed: AmountSchema.describe('The fixed price charged per payment.'),
        variable: type('string').describe(
          'The variable price charged per payment, as a percentage string.',
        ),
        'feeRegion?': type('string | null').describe(
          'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
        ),
      }),
    )
      .array()
      .describe(
        '**Optional include.** Array of objects describing the pricing configuration applicable for this payment method on\nyour account.',
      ),
  }),
)

export type ListEntityMethodAll = typeof ListEntityMethodAllSchema.infer

export const ListEntityTerminalSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
  ),
  id: TerminalTokenSchema.describe(
    'The identifier uniquely referring to this terminal. Example: `term_7MgL4wea46qkRcoTZjWEH`.',
  ),
  mode: ModeSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
    ),
  status: TerminalStatusSchema,
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: type('string | null').describe(
    'The serial number of the terminal. The serial number is provided at terminal creation time.',
  ),
  currency: type('string').describe(
    'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
  ),
  profileId: ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  createdAt: CreatedAtSchema,
  updatedAt: type('string').describe(
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  ),
  _links: type({ self: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityTerminal = typeof ListEntityTerminalSchema.infer

export const ListEntityDisputeSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  ),
  id: DisputeTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the latest accepted update to the dispute.'),
  responseDueBefore: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  ),
  reason: type({
    'code?': type('string').describe('The reason code received from the payment method provider.'),
    'description?': type('string').describe('A human-readable description of the dispute reason.'),
  }).describe('Details about the dispute reason.'),
  status: DisputeStatusSchema,
  amount: AmountSchema,
  paymentId: PaymentTokenSchema,
  _links: type({ 'self?': UrlSchema, 'payment?': UrlSchema, 'defenses?': UrlSchema }).describe(
    'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
  ),
})

export type ListEntityDispute = typeof ListEntityDisputeSchema.infer

export const ListEntityDisputeDefenseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
  ),
  id: DisputeDefenseTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: DefenseSubmitterSchema,
  status: DefenseStatusSchema,
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .or('null')
    .describe('Additional information provided with the defense.'),
  evidence: type(
    type(
      type({
        fileId: type(FileTokenSchema).and(type('unknown').describe('The ID of the uploaded file.')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Description of the evidence.'),
        type: EvidenceTypeResponseSchema,
      }),
    ).array(),
  )
    .and(type('unknown[] <= 50'))
    .describe('Evidence files attached to the defense. A defense can contain up to 50 items.'),
  _links: type({ 'self?': UrlSchema }).describe(
    'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
  ),
})

export type ListEntityDisputeDefense = typeof ListEntityDisputeDefenseSchema.infer

export const ListEntityFileSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
  ),
  id: FileTokenSchema,
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: type('string').describe(
    "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  ),
  filename: type('string').describe('The original filename.'),
  sizeInBytes: type('number.integer').describe('File size in bytes.'),
  purpose: FilePurposeResponseSchema,
  'profileId?': type('string').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.',
  ),
  status: FileStatusSchema,
  'statusReason?': type('string | null').describe(
    "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
  ),
  _links: type({ 'self?': UrlSchema }).describe(
    'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
  ),
})

export type ListEntityFile = typeof ListEntityFileSchema.infer

export const ListEntityRouteSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
  ),
  'id?': ConnectRouteTokenSchema.describe(
    'The identifier uniquely referring to this route. Mollie assigns this identifier at route creation time. Mollie\nwill always refer to the route by this ID. Example: `crt_dyARQ3JzCgtPDhU2Pbq3J`.',
  ),
  'paymentId?': PaymentTokenSchema.describe(
    'The unique identifier of the payment. For example: `tr_5B8cwPMGnU6qLbRvo7qEZo`.\nThe full payment object can be retrieved via the payment URL in the `_links` object.',
  ),
  'amount?': AmountSchema.describe(
    'The amount of the route.\nThat amount that will be routed to the specified destination.',
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The description of the route. This description is shown in the reports.'),
  'destination?': type({
    type: RouteDestinationTypeResponseSchema,
    organizationId: OrganizationTokenSchema.describe(
      'Required for destination type `organization`. The ID of the connected organization the funds should be\nrouted to.',
    ),
  }).describe('The destination of the route.'),
  'testmode?': TestmodeCreateSchema,
  'createdAt?': CreatedAtSchema,
  '_links?': type({ self: UrlSchema, payment: UrlSchema }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityRoute = typeof ListEntityRouteSchema.infer

export const ListRouteGetResponseSchema = type(ListEntityRouteSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    paymentId: 'unknown',
    amount: 'unknown',
    description: 'unknown',
    destination: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type ListRouteGetResponse = typeof ListRouteGetResponseSchema.infer

export const ListEntityCustomerSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
  ),
  'id?': CustomerTokenSchema.describe(
    'The identifier uniquely referring to this customer. Example: `cst_vsKJpSsabw`.',
  ),
  'mode?': ModeSchema,
  'name?': type('string | null').describe('The full name of the customer.'),
  'email?': type('string | null').describe(
    'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
  ),
  'locale?': type(LocaleResponseSchema)
    .or('null')
    .describe(
      'Preconfigure the language to be used in the hosted payment pages shown to the customer. Should only be provided if\nabsolutely necessary. If not provided, the browser language will be used which is typically highly accurate.',
    ),
  'metadata?': MetadataSchema,
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    dashboard: UrlSchema,
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) linked to this customer. Omitted if no such payments\nexist (yet).',
    ),
    'mandates?': UrlNullableSchema.describe(
      'The API resource URL of the [mandates](list-mandates) linked to this customer. Omitted if no such mandates\nexist (yet).',
    ),
    'subscriptions?': UrlNullableSchema.describe(
      'The API resource URL of the [subscriptions](list-subscriptions) linked to this customer. Omitted if no such\nsubscriptions exist (yet).',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityCustomer = typeof ListEntityCustomerSchema.infer

export const ListCustomerResponseSchema = type(ListEntityCustomerSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    name: 'unknown',
    email: 'unknown',
    locale: 'unknown',
    metadata: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type ListCustomerResponse = typeof ListCustomerResponseSchema.infer

export const ListEntityMandateSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
  ),
  'id?': MandateTokenSchema.describe(
    'The identifier uniquely referring to this mandate. Example: `mdt_pWUnw6pkBN`.',
  ),
  'mode?': ModeSchema,
  'method?': MandateMethodResponseSchema,
  'consumerName?': type('string').describe("The customer's name."),
  'consumerAccount?': type('string | null').describe(
    "The customer's IBAN. Required for SEPA Direct Debit mandates.",
  ),
  'consumerBic?': type('string | null').describe("The BIC of the customer's bank."),
  'consumerEmail?': type('string | null').describe(
    "The customer's email address. Required for PayPal mandates.",
  ),
  'details?': type({
    'consumerName?': type('string | null').describe(
      "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerAccount?': type('string | null').describe(
      "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
    ),
    'consumerBic?': type('string | null').describe(
      "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
    ),
    'cardHolder?': type('string | null').describe(
      "The card holder's name. Available for card mandates.",
    ),
    'cardNumber?': type('string | null').describe(
      'The last four digits of the card number. Available for card mandates.',
    ),
    'cardExpiryDate?': type('string | null').describe(
      "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
    ),
    'cardLabel?': MandateDetailsCardLabelResponseSchema,
    'cardFingerprint?': type('string | null').describe(
      'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
    ),
  }),
  'signatureDate?': type('string | null').describe(
    'The date when the mandate was signed in `YYYY-MM-DD` format.',
  ),
  'mandateReference?': type('string | null').describe(
    'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
  ),
  'paypalBillingAgreementId?': type('string | null').describe(
    'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
  ),
  'payPalVaultId?': type('string | null').describe(
    'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
  ),
  'scopes?': type(type(MandateScopesResponseSchema).array())
    .or('null')
    .describe(
      'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
    ),
  'status?': MandateStatusResponseSchema,
  'customerId?': CustomerTokenSchema.describe(
    'The identifier referring to the [customer](get-customer) this mandate was linked to.',
  ),
  'createdAt?': CreatedAtSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) that this mandate belongs to.',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityMandate = typeof ListEntityMandateSchema.infer

export const ListMandateResponseSchema = type(ListEntityMandateSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    status: 'unknown',
    method: 'unknown',
    details: 'unknown',
    customerId: 'unknown',
    mandateReference: 'unknown',
    signatureDate: 'unknown',
    createdAt: 'unknown',
    _links: 'unknown',
  }),
)

export type ListMandateResponse = typeof ListMandateResponseSchema.infer

export const ListEntitySubscriptionSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
  ),
  id: SubscriptionTokenSchema.describe(
    'The identifier uniquely referring to this subscription. Example: `sub_rVKGtNd6s3`.',
  ),
  mode: ModeSchema,
  status: SubscriptionStatusResponseSchema,
  amount: AmountSchema.describe(
    'The amount for each individual payment that is charged with this subscription. For example, for a monthly\nsubscription of €10, the subscription amount should be set to €10.',
  ),
  'times?': type('number.integer | null').describe(
    'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
  ),
  'timesRemaining?': type('number.integer | null').describe(
    'Number of payments left for the subscription.',
  ),
  interval: type('string')
    .and(/^\d+ (days?|weeks?|months?)$/)
    .describe(
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    ),
  startDate: type('string').describe('The start date of the subscription in `YYYY-MM-DD` format.'),
  'nextPaymentDate?': type('string | null').describe(
    'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
  ),
  'description?': type('string').describe(
    "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
  ),
  'method?': SubscriptionMethodResponseSchema,
  'applicationFee?': type({ amount: AmountSchema, description: 'string' }).describe(
    'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
  ),
  'metadata?': MetadataSchema.describe(
    'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity.\nWhenever you fetch the entity with our API, we will also include the metadata. You can use up to approximately\n1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
  ),
  'webhookUrl?': type('string | null').describe(
    "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
  ),
  customerId: CustomerTokenSchema.describe('The customer this subscription belongs to.'),
  'mandateId?': type(MandateTokenSchema)
    .or('null')
    .describe('The mandate used for this subscription, if any.'),
  createdAt: CreatedAtSchema,
  'canceledAt?': type('string | null').describe(
    "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
  ),
  'profileId?': ProfileTokenSchema.describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nWhen using an API Key, the `profileId` must not be sent since it is linked to the key. However, for OAuth and\nOrganization tokens, the `profileId` is required.\n\nFor more information, see [Authentication](authentication).',
  ),
  'testmode?': TestmodeCreateSchema,
  _links: type({
    self: UrlSchema,
    customer: UrlSchema.describe(
      'The API resource URL of the [customer](get-customer) this subscription was created for.',
    ),
    'mandate?': UrlNullableSchema.describe(
      'The API resource URL of the [mandate](get-mandate) this subscription was created for.',
    ),
    profile: UrlSchema.describe(
      'The API resource URL of the [profile](get-profile) this subscription was created for.',
    ),
    'payments?': UrlNullableSchema.describe(
      'The API resource URL of the [payments](list-payments) created for this subscription. Omitted if no such\npayments exist (yet).',
    ),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntitySubscription = typeof ListEntitySubscriptionSchema.infer

export const ListSubscriptionResponseSchema = type(ListEntitySubscriptionSchema).and(
  type({
    resource: 'unknown',
    id: 'unknown',
    mode: 'unknown',
    customerId: 'unknown',
    createdAt: 'unknown',
    status: 'unknown',
    amount: 'unknown',
    description: 'unknown',
    method: 'unknown',
    times: 'unknown',
    timesRemaining: 'unknown',
    interval: 'unknown',
    startDate: 'unknown',
    webhookUrl: 'unknown',
    metadata: 'unknown',
    _links: 'unknown',
  }),
)

export type ListSubscriptionResponse = typeof ListSubscriptionResponseSchema.infer

export const ListEntitySalesInvoiceSchema = type({
  'resource?': type('string').describe(
    'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
  ),
  'id?': SalesInvoiceTokenSchema.describe(
    'The identifier uniquely referring to this invoice. Example: `invoice_4Y0eZitmBnQ6IDoMqZQKh`.',
  ),
  'mode?': ModeSchema,
  'testmode?': TestmodeCreateSchema,
  'invoiceNumber?': type('string | null').describe(
    'When issued, an invoice number will be set for the sales invoice.',
  ),
  'profileId?': type('string | null').describe(
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
  ),
  'status?': 'string',
  'eInvoiceStatus?': SalesInvoiceEInvoiceStatusSchema,
  'vatScheme?': SalesInvoiceVatSchemeResponseSchema,
  'vatMode?': SalesInvoiceVatModeResponseSchema,
  'memo?': type('string | null').describe(
    'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
  ),
  'metadata?': type(type({ '+': 'delete' }))
    .or('null')
    .describe(
      'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
    ),
  'paymentTerm?': SalesInvoicePaymentTermResponseSchema,
  'paymentDetails?': type('unknown').describe(
    'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
  ),
  'emailDetails?': SalesInvoiceEmailDetailsSchema.describe(
    'Used when setting an invoice to status of either `issued` or `paid`. Will be used to issue the invoice to the\nrecipient with the provided `subject` and `body`. Required for `issued` status.',
  ),
  'customerId?': type('string').describe(
    'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'mandateId?': type('string').describe(
    'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
  ),
  'recipientIdentifier?': type('string').describe(
    "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
  ),
  'recipient?': SalesInvoiceRecipientResponseSchema,
  'lines?': type(type(SalesInvoiceLineItemResponseSchema).array())
    .or('null')
    .describe(
      'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
    ),
  'discount?': SalesInvoiceDiscountResponseSchema.describe(
    'The discount to be applied to the entire invoice, applied on top of any line item discounts.',
  ),
  'isEInvoice?': type('boolean').describe(
    "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
  ),
  'amountDue?': type(AmountSchema).and(
    type('unknown').describe('The amount that is left to be paid.'),
  ),
  'subtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT before discounts.'),
  ),
  'totalAmount?': type(AmountSchema).and(type('unknown').describe('The total amount with VAT.')),
  'totalVatAmount?': type(AmountSchema).and(type('unknown').describe('The total VAT amount.')),
  'discountedSubtotalAmount?': type(AmountSchema).and(
    type('unknown').describe('The total amount without VAT after discounts.'),
  ),
  'createdAt?': CreatedAtSchema,
  'issuedAt?': type('string | null').describe(
    'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'paidAt?': type('string | null').describe(
    'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  'dueAt?': type('string | null').describe(
    'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
  ),
  '_links?': type({
    'self?': UrlSchema,
    'invoicePayment?': UrlSchema.describe(
      'The URL your customer should visit to make payment for the invoice. This is where you should redirect the\ncustomer to unless the `status` is set to `paid`.',
    ),
    'pdfLink?': type(UrlSchema)
      .or('null')
      .describe('The URL the invoice is available at, if generated.'),
    'next?': type(UrlSchema).or('null'),
    'previous?': type(UrlSchema).or('null'),
  }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntitySalesInvoice = typeof ListEntitySalesInvoiceSchema.infer

export const ListSalesInvoiceResponseSchema = type(ListEntitySalesInvoiceSchema).and(
  type({
    'status?': SalesInvoiceStatusResponseSchema,
    'paymentDetails?': type(SalesInvoicePaymentDetailsResponseSchema)
      .array()
      .describe(
        'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      ),
  }),
)

export type ListSalesInvoiceResponse = typeof ListSalesInvoiceResponseSchema.infer

export const ListBusinessAccountResponseSchema = type(EntityBusinessAccountSchema).and(
  type({
    '_links?': type({
      self: UrlSchema.describe('The URL to this business account.'),
      documentation: UrlSchema.describe('The URL to the business account endpoint documentation.'),
    }).describe(
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    ),
  }),
)

export type ListBusinessAccountResponse = typeof ListBusinessAccountResponseSchema.infer

export const ListEntityPayoutSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
  ),
  id: type('string').describe(
    'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
  ),
  balanceId: type('string').describe(
    'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  ),
  'amount?': AmountNullableSchema.describe(
    'The amount to pay out. When omitted from the request, the full available balance minus any configured\nbalance reserve is paid out.\n\nMerchants registered in the United Kingdom cannot specify a custom amount — omit this field to pay out\nthe full available balance.\n\nThe value in the response reflects the amount paid out, excluding any applicable fees.',
  ),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The description that will appear on the bank statement for this payout.'),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  'initiatedAt?': type('string | null').describe(
    'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
  ),
  'completedAt?': type('string | null').describe(
    'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
  ),
  'canceledAt?': type('string | null').describe(
    'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
  ),
  mode: ModeSchema,
  'testmode?': TestmodeCreateSchema,
  '_links?': type({ self: UrlSchema.describe('The URL to the current resource.') }).describe(
    'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
  ),
})

export type ListEntityPayout = typeof ListEntityPayoutSchema.infer

export const BalanceTransferPartyTypeResponseSchema = type("'organization'").describe(
  'Defines the type of the party. At the moment, only `organization` is supported.',
)

export type BalanceTransferPartyTypeResponse = typeof BalanceTransferPartyTypeResponseSchema.infer

export const EntityBalanceTransferPartyResponseSchema = type({
  type: BalanceTransferPartyTypeResponseSchema,
  id: OrganizationTokenSchema.describe(
    'Identifier of the party. For example, this contains the organization token if the type is `organization`.',
  ),
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    ),
}).describe('A party involved in the balance transfer, either the sender or the receiver.')

export type EntityBalanceTransferPartyResponse =
  typeof EntityBalanceTransferPartyResponseSchema.infer

export const BalanceTransferStatusReasonResponseSchema = type(
  "'request_created' | 'success' | 'source_not_allowed' | 'destination_not_allowed' | 'insufficient_funds' | 'invalid_source_balance' | 'invalid_destination_balance' | 'transfer_request_expired' | 'transfer_limit_reached'",
).describe("A machine-readable code that indicates the reason for the transfer's status.")

export type BalanceTransferStatusReasonResponse =
  typeof BalanceTransferStatusReasonResponseSchema.infer

export const BalanceTransferCategoryResponseSchema = type(
  "'invoice_collection' | 'purchase' | 'chargeback' | 'refund' | 'service_penalty' | 'discount_compensation' | 'manual_correction' | 'other_fee'",
).describe('The type of the transfer. Different fees may apply to different types of transfers.')

export type BalanceTransferCategoryResponse = typeof BalanceTransferCategoryResponseSchema.infer

export const EntityBalanceTransferResponseSchema = type({
  resource: type('string').describe(
    'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
  ),
  id: ConnectBalanceTransferTokenSchema.describe(
    'The identifier uniquely referring to this balance transfer. Mollie assigns this identifier at balance transfer creation time. Mollie\nwill always refer to the balance transfer by this ID. Example: `cbtr_j8NvRAM2WNZtsykpLEX8J`.',
  ),
  amount: AmountSchema.describe(
    'The amount to be transferred, e.g. `{"currency":"EUR", "value":"1000.00"}` if you would like to transfer €1000.00.',
  ),
  source: EntityBalanceTransferPartyResponseSchema,
  destination: EntityBalanceTransferPartyResponseSchema,
  description: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The transfer description for initiating party.'),
  status: BalanceTransferStatusSchema,
  statusReason: type({
    code: BalanceTransferStatusReasonResponseSchema,
    message: type('string').describe(
      'A description of the status reason, localized according to the transfer.',
    ),
  }).describe('The reason for the current status of the transfer, if applicable.'),
  'category?': BalanceTransferCategoryResponseSchema,
  'metadata?': type('unknown').describe(
    'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
  ),
  createdAt: CreatedAtSchema,
  'executedAt?': type('string | null').describe(
    'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
  ),
  'testmode?': OauthTestmodeCreateSchema,
  mode: ModeSchema,
})

export type EntityBalanceTransferResponse = typeof EntityBalanceTransferResponseSchema.infer

export const ListFromParamsSchema = type('string | null')
export const ListLimitParamsSchema = type('unknown').pipe(
  (data) => (data === 'null' ? null : data),
  type(
    type('string')
      .pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      })
      .to('number.integer >= 1 & number.integer <= 250'),
  ).or('null'),
)
export const OauthTestmodeParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ParentBalanceIdParamsSchema = BalanceTokenSchema
export const ParentReportIdParamsSchema = ReportTokenSchema
export const ParentSettlementIdParamsSchema = SettlementTokenSchema
export const ListSortParamsSchema = SortingSchema
export const ProfileIdParamsSchema = ProfileTokenSchema
export const EmbedParamsSchema = type('string | null')
export const TestmodeParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ParentInvoiceIdParamsSchema = InvoiceTokenSchema
export const ParentPermissionIdParamsSchema = PermissionTokenSchema
export const ParentOrganizationIdParamsSchema = OrganizationTokenSchema
export const ParentProfileIdParamsSchema = ProfileTokenSchema
export const ParentWebhookIdParamsSchema = WebhookTokenSchema
export const ParentWebhookEventIdParamsSchema = WebhookEventTokenSchema
export const ParentConnectBalanceTransferIdParamsSchema = ConnectBalanceTransferTokenSchema
export const IncludeParamsSchema = type('string | null')
export const ParentPaymentIdParamsSchema = PaymentTokenSchema
export const ParentUnmatchedCreditTransferIdParamsSchema = UnmatchedCreditTransferTokenSchema
export const ParentSessionIdParamsSchema = SessionTokenSchema
export const LocaleParamsSchema = LocaleSchema
export const ParentMethodIdParamsSchema = MethodIdSchema
export const ParentProfileAndMeIdParamsSchema = ProfileTokenSchema
export const ParentMethodWithIssuerIdParamsSchema = MethodIdWithIssuerSchema
export const ParentIssuerIdParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
export const BalanceIdParamsSchema = type(type('string').and(/^bal_.+/)).or('null')
export const ParentPayoutIdParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')
export const XClientSignatureParamsSchema = type('string')
export const XClientSignedAtParamsSchema = type('string')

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
  header: {
    '~standard': type({
      authorization: 'string',
      'content-type?': 'string',
      'idempotency-key?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      grant_type: OauthGrantTypeSchema.describe(
        'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
      ),
      'code?': type('string').describe(
        'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
      ),
      'refresh_token?': type('string').describe(
        'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
      ),
      'redirect_uri?': type('string').describe(
        'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'access_token?': type('string').describe(
        "The app access token, with which you will be able to access the Mollie API on the merchant's behalf.",
      ),
      'refresh_token?': type('string').describe(
        'The refresh token, with which you will be able to retrieve new app access tokens on this endpoint. The\nrefresh token does not expire.',
      ),
      'expires_in?': type('number.integer').describe(
        'The number of seconds left before the app access token expires. Be sure to renew your app access token\nbefore this reaches zero.',
      ),
      'token_type?': type('string').describe(
        'As per OAuth standards, the provided app access token can only be used with `bearer` authentication.\n\nPossible values: `bearer`',
      ),
      'scope?': type('string').describe(
        'A space-separated list of [permissions](https://docs.mollie.com/docs/permissions).',
      ),
    })['~standard'],
  },
})

export const deleteOauth2TokensHandler = defineHandler({
  header: {
    '~standard': type({
      authorization: 'string',
      'content-type?': 'string',
      'idempotency-key?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      token_type_hint: OauthTokenTypeHintSchema.describe('The type of token you want to revoke.'),
      token: type('string').describe('The token you want to revoke.'),
    })['~standard'],
  },
})

export const getV2BalancesHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': 'string | null',
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        balances: type(ListEntityBalanceSchema)
          .array()
          .describe(
            'An array of balance objects. For a complete reference of\nthe balance object, refer to the [Get balance endpoint](get-balance) documentation.',
          ),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2BalancesBalanceIdHandler = defineHandler({
  param: { '~standard': type({ balanceId: BalanceTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityBalanceSchema['~standard'] },
})

export const getV2BalancesPrimaryHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityBalanceSchema['~standard'] },
})

export const getV2BalancesBalanceIdReportHandler = defineHandler({
  param: { '~standard': type({ balanceId: BalanceTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      from: 'string',
      until: 'string',
      'grouping?': BalanceReportGroupingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityBalanceReportSchema['~standard'] },
})

export const getV2BalancesBalanceIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ balanceId: BalanceTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        balance_transactions: type(EntityBalanceTransactionSchema)
          .array()
          .describe('An array of balance transaction objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2ReportsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateReportRequestSchema['~standard'] },
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ reportId: ReportTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityReportSchema['~standard'] },
})

export const getV2SettlementsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'balanceId?': type(BalanceTokenSchema).or('null'),
      'year?': 'string | null',
      'month?': 'string | null',
      'currencies?': type(CurrenciesSchema).or('null'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        settlements: type(EntitySettlementSchema)
          .array()
          .describe(
            'An array of settlement objects. For a complete reference\nof the settlement object, refer to the [Get settlement endpoint](get-settlement) documentation.',
          ),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2SettlementsSettlementIdHandler = defineHandler({
  param: { '~standard': type({ settlementId: SettlementTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntitySettlementSchema['~standard'] },
})

export const getV2SettlementsOpenHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(EntitySettlementBaseSchema).and(
      type({ 'id?': OpenSettlementIdSchema, '_links?': SettlementConvenienceLinksSchema }),
    )['~standard'],
  },
})

export const getV2SettlementsNextHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(EntitySettlementBaseSchema).and(
      type({ 'id?': NextSettlementIdSchema, '_links?': SettlementConvenienceLinksSchema }),
    )['~standard'],
  },
})

export const getV2SettlementsSettlementIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ settlementId: SettlementTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': PaymentTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'profileId?': ProfileTokenSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payments?': type(ListSettlementPaymentResponseSchema)
          .array()
          .describe('An array of payment objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2SettlementsSettlementIdCapturesHandler = defineHandler({
  param: { '~standard': type({ settlementId: SettlementTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': CaptureTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        captures: type(ListSettlementCaptureResponseSchema)
          .array()
          .describe('An array of capture objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2SettlementsSettlementIdRefundsHandler = defineHandler({
  param: { '~standard': type({ settlementId: SettlementTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': RefundTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        refunds: type(ListSettlementRefundResponseSchema)
          .array()
          .describe('An array of refund objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2SettlementsSettlementIdChargebacksHandler = defineHandler({
  param: { '~standard': type({ settlementId: SettlementTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': ChargebackTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        chargebacks: type(ListSettlementChargebackResponseSchema)
          .array()
          .describe('A list of chargeback objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2InvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'reference?': 'string | null',
      'year?': 'string | null',
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        invoices: type(ListEntityInvoiceSchema)
          .array()
          .describe(
            'An array of invoice objects. For a complete reference of\nthe invoice object, refer to the [Get invoice endpoint](get-invoice) documentation.',
          ),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2InvoicesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ invoiceId: InvoiceTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityInvoiceSchema['~standard'] },
})

export const getV2PermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        permissions: type(ListEntityPermissionSchema)
          .array()
          .describe('An array of permission objects.'),
      }),
      _links: type({
        self: UrlSchema.describe('The URL to the current set of items.'),
        documentation: UrlSchema,
      }).describe(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
    })['~standard'],
  },
})

export const getV2PermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ permissionId: PermissionTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPermissionSchema['~standard'] },
})

export const getV2OrganizationsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: OrganizationTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityOrganizationSchema['~standard'] },
})

export const getV2OrganizationsMeHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityOrganizationSchema['~standard'] },
})

export const getV2OrganizationsMePartnerHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      resource: type('string').describe(
        'Indicates the response contains a partner status object. Will always contain the string `partner` for\nthis endpoint.',
      ),
      partnerType: type("'oauth' | 'signuplink' | 'useragent' | null").describe(
        'Indicates the type of partner. Will be `null` if the currently authenticated organization is not\nenrolled as a partner.',
      ),
      'isCommissionPartner?': type('boolean').describe(
        'Whether the current organization is receiving commissions.',
      ),
      'userAgentTokens?': type(
        type({
          'token?': type('string').describe('The unique User-Agent token.'),
          'startsAt?': type('string').describe(
            'The date from which the token is active, in ISO 8601 format.',
          ),
          'endsAt?': type('string | null').describe(
            'The date until when the token will be active, in ISO 8601 format. Will be `null` if the token\ndoes not have an end date (yet).',
          ),
        }),
      )
        .array()
        .describe(
          'Array of User-Agent token objects. Present if the organization is a partner of type `useragent`, or if\nthey were in the past.',
        ),
      'partnerContractSignedAt?': type('string | null').describe(
        'The date the partner contract was signed, in ISO 8601 format. Omitted if no contract has been signed\n(yet).',
      ),
      'partnerContractUpdateAvailable?': type('boolean').describe(
        "Whether an update to the partner contract is available and requiring the organization's agreement.",
      ),
      'partnerContractExpiresAt?': type('string').describe(
        'The expiration date of the signed partner contract, in ISO 8601 format. Omitted if contract has no\nexpiration date (yet).',
      ),
      '_links?': type({
        'self?': UrlSchema,
        'signuplink?': UrlSchema.describe(
          'The URL that can be used to have new organizations sign up and be automatically linked to this\npartner. Will be omitted if the partner is not of type `signuplink`.',
        ),
        'documentation?': UrlSchema,
      }).describe(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
    })['~standard'],
  },
})

export const getV2ProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        profiles: type(ListProfileResponseSchema).array().describe('An array of profile objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2ProfilesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': ProfileRequestSchema['~standard'] },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const getV2ProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: ProfileTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const deleteV2ProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: ProfileTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
})

export const patchV2ProfilesProfileIdHandler = defineHandler({
  param: { '~standard': type({ profileId: ProfileTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string | null').describe(
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
      ),
      'website?': type('string | null').describe(
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
      ),
      'email?': type('string | null').describe(
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
      ),
      'phone?': type('string | null').describe(
        "The phone number associated with the profile's trade name or brand.",
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe("The products or services offered by the profile's website or application."),
      'countriesOfActivity?': type('string[] | null').describe(
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
      ),
      'businessCategory?': type('string | null').describe(
        "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
      ),
      'mode?': ModeSchema.describe(
        'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const getV2ProfilesMeHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const getV2OnboardingMeHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityOnboardingStatusSchema['~standard'] },
})

export const postV2OnboardingMeHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'organization?': type({
        'name?': type('string').describe('The name of the organization.'),
        'address?': AddressSchema.describe('The address of the organization.'),
        'registrationNumber?': type('string').describe(
          'The registration number of the organization at their local chamber of commerce.',
        ),
        'vatNumber?': type('string | null').describe(
          'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
        ),
        'vatRegulation?': OnboardingVatRegulationSchema,
      }),
      'profile?': type({
        'name?': type('string').describe(
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
        ),
        'url?': type('string').describe(
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
        ),
        'email?': type('string').describe(
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        ),
        'phone?': type('string').describe(
          "The phone number associated with the profile's trade name or brand.",
        ),
        'description?': type('string | null').describe(
          "The products or services offered by the profile's website or application.",
        ),
        'businessCategory?': type('string').describe(
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        ),
      }),
    })['~standard'],
  },
})

export const getV2CapabilitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe('The number of items in this result set.'),
      _embedded: type({ capabilities: type(EntityCapabilitySchema).array() }),
      _links: type({ 'documentation?': UrlSchema }),
    })['~standard'],
  },
})

export const getV2ClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'embed?': 'string | null',
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      '_embedded?': type({
        'clients?': type(
          type(ListEntityClientSchema).and(
            type({
              '_embedded?': type({
                'organization?': EntityOrganizationSchema,
                'onboarding?': EntityOnboardingStatusSchema,
                'capabilities?': type(EntityCapabilitySchema).array(),
              }),
            }),
          ),
        )
          .array()
          .describe(
            'An array of client objects. For a complete reference of the client object, refer to the\n[Get client endpoint](get-client) documentation.',
          ),
      }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const getV2ClientsOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: OrganizationTokenSchema })['~standard'] },
  query: { '~standard': type({ 'embed?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(EntityClientSchema).and(
      type({
        '_embedded?': type({
          'organization?': EntityOrganizationSchema,
          'onboarding?': EntityOnboardingStatusSchema,
          'capabilities?': type(EntityCapabilitySchema).array(),
        }),
      }),
    )['~standard'],
  },
})

export const postV2ClientLinksHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': ClientLinkRequestSchema['~standard'] },
  response: { '~standard': ClientLinkResponseSchema['~standard'] },
})

export const getV2WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'eventTypes?': WebhookEventTypesSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        webhooks: type(ListEntityWebhookSchema).array().describe('A list of webhooks.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2WebhooksHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('A name that identifies the webhook.'),
      url: type('string').describe(
        'The URL Mollie will send the events to. This URL must be publicly accessible.',
      ),
      eventTypes: type(
        type(WebhookEventTypesSchema)
          .array()
          .describe(
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          ),
      ).or(WebhookEventTypesSchema),
      'testmode?': OauthTestmodeCreateSchema,
    })['~standard'],
  },
  response: { '~standard': CreateWebhookSchema['~standard'] },
})

export const getV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: WebhookTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityWebhookSchema['~standard'] },
})

export const deleteV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: WebhookTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': OauthTestmodeSchema })['~standard'] },
})

export const patchV2WebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhookId: WebhookTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('A name that identifies the webhook.'),
      'url?': type('string').describe(
        'The URL Mollie will send the events to. This URL must be publicly accessible.',
      ),
      'eventTypes?': type(
        type(WebhookEventTypesSchema)
          .array()
          .describe(
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          ),
      ).or(WebhookEventTypesSchema),
      'testmode?': TestmodePatchSchema,
    })['~standard'],
  },
  response: { '~standard': EntityWebhookSchema['~standard'] },
})

export const postV2WebhooksWebhookIdPingHandler = defineHandler({
  param: { '~standard': type({ webhookId: WebhookTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': OauthTestmodeSchema })['~standard'] },
})

export const getV2EventsWebhookEventIdHandler = defineHandler({
  param: { '~standard': type({ webhookEventId: WebhookEventTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityWebhookEventSchema['~standard'] },
})

export const getV2ConnectBalanceTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        connect_balance_transfers: type(EntityBalanceTransferResponseSchema)
          .array()
          .describe('A list of Connect balance transfers.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2ConnectBalanceTransfersHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntityBalanceTransferSchema['~standard'] },
  response: { '~standard': EntityBalanceTransferResponseSchema['~standard'] },
})

export const getV2ConnectBalanceTransfersBalanceTransferIdHandler = defineHandler({
  param: {
    '~standard': type({ balanceTransferId: ConnectBalanceTransferTokenSchema })['~standard'],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityBalanceTransferResponseSchema['~standard'] },
})

export const getV2PaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': PaymentTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'profileId?': ProfileTokenSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payments?': type(ListPaymentResponseSchema)
          .array()
          .describe('An array of payment objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2PaymentsHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentRequestSchema['~standard'] },
  response: { '~standard': PaymentResponseSchema['~standard'] },
})

export const getV2PaymentsPaymentIdHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'include?': 'string | null',
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentResponseSchema['~standard'] },
})

export const deleteV2PaymentsPaymentIdHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeCreateSchema })['~standard'] },
  response: { '~standard': PaymentResponseSchema['~standard'] },
})

export const patchV2PaymentsPaymentIdHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': DescriptionSchema,
      'redirectUrl?': RedirectUrlSchema,
      'cancelUrl?': CancelUrlSchema,
      'webhookUrl?': WebhookUrlSchema,
      'metadata?': MetadataSchema,
      'method?': MethodRequestSchema,
      'locale?': Locale2Schema,
      'dueDate?': DueDateSchema,
      'restrictPaymentMethodsToCountry?': RestrictPaymentMethodsToCountrySchema,
      'testmode?': TestmodePatchSchema,
      'issuer?': IssuerSchema,
      'billingAddress?': BillingAddressSchema,
      'shippingAddress?': ShippingAddressSchema,
      'billingEmail?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentResponseSchema['~standard'] },
})

export const postV2PaymentsPaymentIdReleaseAuthorizationHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ 'profileId?': ProfileIdSchema, 'testmode?': TestmodeCreateSchema })[
      '~standard'
    ],
  },
})

export const getV2UnmatchedCreditTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'unmatched-credit-transfers': type(ListEntityUnmatchedCreditTransferSchema)
          .array()
          .describe('An array of unmatched credit transfer objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferIdHandler = defineHandler({
  param: {
    '~standard': type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityUnmatchedCreditTransferSchema['~standard'] },
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatchHandler = defineHandler({
  param: {
    '~standard': type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': UnmatchedCreditTransferMatchRequestSchema['~standard'] },
  response: { '~standard': UnmatchedCreditTransferActionResponseSchema['~standard'] },
})

export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturnHandler = defineHandler({
  param: {
    '~standard': type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': UnmatchedCreditTransferActionResponseSchema['~standard'] },
})

export const postV2SessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': SessionRequestSchema['~standard'] },
  response: { '~standard': SessionResponseSchema['~standard'] },
})

export const getV2SessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ sessionId: SessionTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': SessionResponseSchema['~standard'] },
})

export const getV2MethodsHandler = defineHandler({
  query: {
    '~standard': type({
      'sequenceType?': SequenceTypeSchema,
      'locale?': LocaleSchema,
      'amount?': AmountSchema,
      'resource?': MethodResourceParameterSchema,
      'billingCountry?': 'string',
      'includeWallets?': MethodIncludeWalletsParameterSchema,
      'orderLineCategories?': LineCategoriesSchema,
      'profileId?': ProfileTokenSchema,
      'include?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe(
        'The number of payment method objects in this result set.\nResults are **not** paginated.',
      ),
      _embedded: type({
        methods: type(ListEntityMethodSchema)
          .array()
          .describe(
            'An array of payment method objects. For a complete\nreference of the payment method object, refer\nto the [Get payment method endpoint](get-method)\ndocumentation.',
          ),
      }),
      _links: type({ self: UrlSchema, documentation: UrlSchema }),
    })['~standard'],
  },
})

export const getV2MethodsAllHandler = defineHandler({
  query: {
    '~standard': type({
      'locale?': LocaleSchema,
      'amount?': AmountSchema,
      'include?': 'string | null',
      'sequenceType?': SequenceTypeSchema,
      'profileId?': ProfileTokenSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: type('number.integer').describe(
        'The number of payment method objects in this result set. Results are **not** paginated.',
      ),
      _embedded: type({
        methods: type(ListEntityMethodAllSchema)
          .array()
          .describe(
            'An array of payment method objects. For a complete\nreference of the payment method object, refer to the [Get payment method endpoint](get-method)\ndocumentation.',
          ),
      }),
      _links: type({ self: UrlSchema, documentation: UrlSchema }),
    })['~standard'],
  },
})

export const getV2MethodsMethodIdHandler = defineHandler({
  param: { '~standard': type({ methodId: MethodIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'locale?': LocaleSchema,
      'currency?': 'string',
      'profileId?': ProfileTokenSchema,
      'include?': 'string | null',
      'sequenceType?': SequenceTypeSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityMethodGetSchema['~standard'] },
})

export const postV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityMethodGetSchema['~standard'] },
})

export const deleteV2ProfilesProfileIdMethodsMethodIdHandler = defineHandler({
  param: {
    '~standard': type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
})

export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: {
    '~standard': type({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'contractId?': type('string | null').describe(
        'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(GiftcardSchema).or(VoucherSchema)['~standard'] },
})

export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerIdHandler = defineHandler({
  param: {
    '~standard': type({
      profileId: ProfileTokenSchema,
      methodId: MethodIdWithIssuerSchema,
      issuerId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
})

export const getV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': RefundTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        refunds: type(ListRefundResponseSchema).array().describe('An array of refund objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2PaymentsPaymentIdRefundsHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': RefundRequestSchema['~standard'] },
  response: { '~standard': RefundResponseSchema['~standard'] },
})

export const getV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })['~standard'],
  },
  query: {
    '~standard': type({
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': RefundResponseSchema['~standard'] },
})

export const deleteV2PaymentsPaymentIdRefundsRefundIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })['~standard'],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
})

export const getV2RefundsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': RefundTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'embed?': 'string | null',
      'profileId?': ProfileTokenSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        refunds: type(ListRefundResponseSchema).array().describe('An array of refund objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2PaymentsPaymentIdChargebacksHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': ChargebackTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        chargebacks: type(ListEntityChargebackSchema)
          .array()
          .describe('A list of chargeback objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2PaymentsPaymentIdChargebacksChargebackIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityChargebackSchema['~standard'] },
})

export const getV2ChargebacksHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': ChargebackTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
      'sort?': SortingSchema,
      'profileId?': type(ProfileTokenSchema).or('null'),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        chargebacks: type(ListEntityChargebackSchema)
          .array()
          .describe('A list of chargeback objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': CaptureTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        captures: type(ListCaptureResponseSchema).array().describe('An array of capture objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2PaymentsPaymentIdCapturesHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntityCaptureSchema['~standard'] },
  response: { '~standard': CaptureResponseSchema['~standard'] },
})

export const getV2PaymentsPaymentIdCapturesCaptureIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'embed?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': CaptureResponseSchema['~standard'] },
})

export const postV2WalletsApplepaySessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      validationUrl: type('string').describe(
        'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
      ),
      domain: type('string').describe(
        "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
      ),
      'profileId?': type(ProfileTokenSchema)
        .or('null')
        .describe(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
        ),
    })['~standard'],
  },
  response: { '~standard': EntitySession2Schema['~standard'] },
})

export const getV2PaymentLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': PaymentLinkTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payment_links?': type(PaymentLinkResponseSchema)
          .array()
          .describe('An array of payment link objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2PaymentLinksHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'resource?': type('string').describe(
        'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
      ),
      'id?': PaymentLinkTokenSchema.describe(
        'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
      ),
      'mode?': ModeSchema,
      description: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
        ),
      'amount?': AmountNullableSchema.describe(
        'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
      ),
      'minimumAmount?': AmountNullableSchema.describe(
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
      ),
      'archived?': type('boolean').describe(
        'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
      ),
      'redirectUrl?': type('string | null').describe(
        'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
      ),
      'webhookUrl?': type('string | null').describe(
        "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      ),
      'lines?': type(type(PaymentLineItemSchema).array())
        .or('null')
        .describe(
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        ),
      'billingAddress?': PaymentAddressSchema.describe(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
      ),
      'shippingAddress?': PaymentAddressSchema.describe(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
      'profileId?': type('string | null').describe(
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      ),
      'reusable?': type('boolean | null').describe(
        'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
      ),
      'createdAt?': CreatedAtSchema,
      'paidAt?': type('string | null').describe(
        'The date and time the payment link became paid, in ISO 8601 format.',
      ),
      'expiresAt?': type('string | null').describe(
        'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
      ),
      'allowedMethods?': PaymentLinkMethodsSchema,
      'applicationFee?': type({
        amount: AmountSchema.describe(
          "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
        ),
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          ),
      }).describe(
        "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
      ),
      'sequenceType?': PaymentLinkSequenceTypeSchema.describe(
        'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
      ),
      'customerId?': type('string | null').describe(
        '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
      ),
      'testmode?': TestmodeCreateSchema,
      '_links?': type({
        self: UrlSchema,
        paymentLink: UrlSchema.describe(
          'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
        ),
      }).describe(
        'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})

export const getV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: PaymentLinkTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})

export const deleteV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: PaymentLinkTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeSchema })['~standard'] },
})

export const patchV2PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: PaymentLinkTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
        ),
      'minimumAmount?': AmountSchema.describe(
        'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
      ),
      'archived?': type('boolean').describe(
        'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
      ),
      'allowedMethods?': PaymentLinkMethodsSchema,
      'lines?': type(type(PaymentLineItemSchema).array())
        .or('null')
        .describe(
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        ),
      'billingAddress?': PaymentAddressSchema.describe(
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
      ),
      'shippingAddress?': PaymentAddressSchema.describe(
        "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
      ),
      'testmode?': TestmodePatchSchema,
    })['~standard'],
  },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})

export const getV2PaymentLinksPaymentLinkIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: PaymentLinkTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': PaymentTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payments?': type(ListPaymentResponseSchema)
          .array()
          .describe('An array of payment objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2TerminalsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': TerminalTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'terminals?': type(ListEntityTerminalSchema)
          .array()
          .describe('An array of terminal objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2TerminalsTerminalIdHandler = defineHandler({
  param: { '~standard': type({ terminalId: TerminalTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityTerminalSchema['~standard'] },
})

export const getV2TerminalsPairingCodesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'profileId?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      '_embedded?': type({
        'terminal-pairing-codes?': type(type({}))
          .array()
          .describe(
            'An array of terminal pairing code objects. For a complete reference of the terminal pairing code\nobject, refer to the [Get terminal pairing code endpoint](terminals-get-pairing-code)\ndocumentation.',
          ),
      }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const postV2TerminalsPairingCodesHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      profileId: type('string').describe('The ID of the profile to pair the terminal with.'),
    })['~standard'],
  },
  response: { '~standard': EntityPairingCodeSchema['~standard'] },
})

export const getV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: { '~standard': type({ pairingCodeId: TerminalPairingCodeTokenSchema })['~standard'] },
  query: { '~standard': type({ 'include?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPairingCodeSchema['~standard'] },
})

export const deleteV2TerminalsPairingCodesPairingCodeIdHandler = defineHandler({
  param: { '~standard': type({ pairingCodeId: TerminalPairingCodeTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPairingCodeSchema['~standard'] },
})

export const getV2PaymentsPaymentIdDisputesHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      '_embedded?': type({ 'disputes?': type(EntityDisputeEmbeddedSchema).array() }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const getV2DisputesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'status?': DisputeStatusSchema,
      'paymentId?': PaymentTokenSchema,
      'sort[responseDueBefore]?': DisputeSortResponseDueBeforeSchema,
      'sort[updatedAt]?': DisputeSortUpdatedAtSchema,
      'updatedSince?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'cursor?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      'updatedUntil?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'The fixed upper watermark for an update-time synchronization scan. Not present on ordinary list\nrequests.',
        ),
      '_embedded?': type({
        'disputes?': type(ListEntityDisputeSchema).array().describe('An array of dispute objects.'),
      }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const getV2DisputesDisputeIdHandler = defineHandler({
  param: { '~standard': type({ disputeId: DisputeTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'embed?': DisputeEmbedSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityDisputeEmbeddedSchema['~standard'] },
})

export const getV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: { '~standard': type({ disputeId: DisputeTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      '_embedded?': type({
        'disputeDefenses?': type(ListEntityDisputeDefenseSchema)
          .array()
          .describe('An array of dispute defense objects.'),
      }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const postV2DisputesDisputeIdDefensesHandler = defineHandler({
  param: { '~standard': type({ disputeId: DisputeTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateDefenseRequestSchema['~standard'] },
})

export const postV2DisputesDisputeIdResolutionsHandler = defineHandler({
  param: { '~standard': type({ disputeId: DisputeTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      ).or('null'),
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ type: ResolutionTypeSchema })['~standard'] },
})

export const getV2DisputesDisputeIdDefensesDefenseIdHandler = defineHandler({
  param: {
    '~standard': type({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityDisputeDefenseSchema['~standard'] },
})

export const getV2FilesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'from?': 'string | null',
      'purpose?': FilePurposeSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({ 'files?': type(ListEntityFileSchema).array() }),
      'count?': ListCountSchema,
      '_links?': type({ 'self?': UrlSchema, 'documentation?': UrlSchema }),
    })['~standard'],
  },
})

export const postV2FilesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      file: type('File').describe(
        'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
      ),
      purpose: FilePurposeSchema,
      'profileId?': type('string').describe(
        'The identifier referring to the [profile](get-profile) this entity will belong to.',
      ),
    })['~standard'],
  },
  response: { '~standard': EntityFileSchema['~standard'] },
})

export const getV2FilesFileIdHandler = defineHandler({
  param: { '~standard': type({ fileId: FileTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityFileSchema['~standard'] },
})

export const getV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        routes: type(ListRouteGetResponseSchema).array().describe('An array of route objects.'),
      }),
      _links: type({
        'self?': UrlSchema.describe('The URL to the current set of items.'),
        'documentation?': UrlSchema,
      }).describe(
        'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
      ),
    })['~standard'],
  },
})

export const postV2PaymentsPaymentIdRoutesHandler = defineHandler({
  param: { '~standard': type({ paymentId: PaymentTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': RouteCreateRequestSchema['~standard'] },
  response: { '~standard': RouteCreateResponseSchema['~standard'] },
})

export const getV2PaymentsPaymentIdRoutesRouteIdHandler = defineHandler({
  param: {
    '~standard': type({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': RouteGetResponseSchema['~standard'] },
})

export const getV2CustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': CustomerTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        customers: type(ListCustomerResponseSchema)
          .array()
          .describe('An array of customer objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2CustomersHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': EntityCustomerSchema['~standard'] },
  response: { '~standard': CustomerResponseSchema['~standard'] },
})

export const getV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerResponseSchema['~standard'] },
})

export const deleteV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeSchema })['~standard'] },
})

export const patchV2CustomersCustomerIdHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(EntityCustomerSchema).and(type({ 'testmode?': TestmodePatchSchema }))[
      '~standard'
    ],
  },
  response: { '~standard': CustomerResponseSchema['~standard'] },
})

export const getV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': PaymentTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'profileId?': ProfileTokenSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payments?': type(ListPaymentResponseSchema)
          .array()
          .describe('An array of payment objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2CustomersCustomerIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentRequestSchema['~standard'] },
  response: { '~standard': PaymentResponseSchema['~standard'] },
})

export const getV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': MandateTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MandateScopesSchema).array(),
      ),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        mandates: type(ListMandateResponseSchema).array().describe('An array of mandate objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2CustomersCustomerIdMandatesHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': MandateRequestSchema['~standard'] },
  response: { '~standard': MandateResponseSchema['~standard'] },
})

export const getV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': MandateResponseSchema['~standard'] },
})

export const deleteV2CustomersCustomerIdMandatesMandateIdHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeSchema })['~standard'] },
})

export const getV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'from?': SubscriptionTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'subscriptions?': type(ListSubscriptionResponseSchema)
          .array()
          .describe('An array of subscription objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2CustomersCustomerIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ customerId: CustomerTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': SubscriptionRequestSchema['~standard'] },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeSchema })['~standard'] },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const patchV2CustomersCustomerIdSubscriptionsSubscriptionIdHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'amount?': AmountSchema.describe(
        'Update the amount for future payments of this subscription.',
      ),
      'description?': type('string').describe(
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      ),
      'interval?': type('string')
        .and(/^\d+ (days?|weeks?|months?)$/)
        .describe(
          'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
        ),
      'startDate?': type('string').describe(
        'The start date of the subscription in `YYYY-MM-DD` format.',
      ),
      'times?': type('number.integer').describe(
        'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      ),
      'metadata?': MetadataSchema.describe(
        'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
      ),
      'webhookUrl?': type('string').describe(
        "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
      ),
      'mandateId?': MandateTokenSchema.describe('The mandate used for this subscription, if any.'),
      'testmode?': TestmodePatchSchema,
    })['~standard'],
  },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const getV2SubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'profileId?': 'string | null',
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'subscriptions?': type(ListSubscriptionResponseSchema)
          .array()
          .describe('A list of subscription objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPaymentsHandler = defineHandler({
  param: {
    '~standard': type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'from?': PaymentTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'profileId?': ProfileTokenSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'payments?': type(ListPaymentResponseSchema)
          .array()
          .describe('An array of payment objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const getV2SalesInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'count?': ListCountSchema,
      '_embedded?': type({
        'invoices?': type(ListSalesInvoiceResponseSchema)
          .array()
          .describe(
            'An array of sales invoice objects. For a complete reference of the sales invoice object, refer to\nthe [Get sales invoice endpoint](get-sales-invoice) documentation.',
          ),
      }),
      '_links?': ListLinksSchema,
    })['~standard'],
  },
})

export const postV2SalesInvoicesHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': SalesInvoiceRequestSchema['~standard'] },
  response: { '~standard': SalesInvoiceResponseSchema['~standard'] },
})

export const getV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ salesInvoiceId: SalesInvoiceTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': SalesInvoiceResponseSchema['~standard'] },
})

export const deleteV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ salesInvoiceId: SalesInvoiceTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': DeleteValuesSalesInvoiceSchema['~standard'] },
})

export const patchV2SalesInvoicesSalesInvoiceIdHandler = defineHandler({
  param: { '~standard': type({ salesInvoiceId: SalesInvoiceTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(UpdateValuesSalesInvoiceSchema).and(
      type({ 'testmode?': TestmodePatchSchema }),
    )['~standard'],
  },
  response: { '~standard': SalesInvoiceResponseSchema['~standard'] },
})

export const getV2BusinessAccountsAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'iban?': 'string',
      'from?': BusinessAccountTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'businessAccounts?': type(ListBusinessAccountResponseSchema)
          .array()
          .describe('An array of business account objects.'),
      }),
    })['~standard'],
  },
})

export const postV2BusinessAccountsAccountsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
        .describe('The name of the business account, as shown to the account holder.'),
      currency: AccountCurrencySchema,
      'testmode?': OauthTestmodeCreateSchema,
    })['~standard'],
  },
  response: { '~standard': BusinessAccountResponseSchema['~standard'] },
})

export const getV2BusinessAccountsAccountsBusinessAccountIdHandler = defineHandler({
  param: { '~standard': type({ businessAccountId: BusinessAccountTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': BusinessAccountResponseSchema['~standard'] },
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsHandler = defineHandler({
  param: { '~standard': type({ businessAccountId: BusinessAccountTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'creditDebitIndicator?': CreditDebitIndicatorSchema,
      'processedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'processedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'from?': BusinessAccountTransactionTokenSchema,
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        'transactions?': type(TransactionResponseSchema)
          .array()
          .describe('An array of transaction objects.'),
      }),
    })['~standard'],
  },
})

export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      })['~standard'],
    },
    query: {
      '~standard': type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      })['~standard'],
    },
    response: { '~standard': TransactionResponseSchema['~standard'] },
  })

export const postV2BusinessAccountsTransfersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-client-signature': 'string',
      'x-client-signed-at': 'string',
      'idempotency-key': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferRequestSchema['~standard'] },
  response: { '~standard': TransferResponseSchema['~standard'] },
})

export const getV2BusinessAccountsTransfersBusinessAccountsTransferIdHandler = defineHandler({
  param: {
    '~standard': type({ businessAccountsTransferId: BusinessAccountTransferTokenSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransferResponseSchema['~standard'] },
})

export const postV2BusinessAccountsPayeeVerificationsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': VerificationOfPayeeRequestSchema['~standard'] },
  response: { '~standard': VerificationOfPayeeResponseSchema['~standard'] },
})

export const getV2BusinessAccountsDraftTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'status?': DraftTransferStatusSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        draft_transfers: type(DraftTransferResponseSchema)
          .array()
          .describe('An array of draft transfer objects.'),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2BusinessAccountsDraftTransfersHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateDraftTransferRequestSchema['~standard'] },
  response: { '~standard': DraftTransferResponseSchema['~standard'] },
})

export const getV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: { '~standard': type({ draftTransferId: DraftTransferTokenSchema })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': DraftTransferResponseSchema['~standard'] },
})

export const deleteV2BusinessAccountsDraftTransfersDraftTransferIdHandler = defineHandler({
  param: { '~standard': type({ draftTransferId: DraftTransferTokenSchema })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'testmode?': TestmodeSchema })['~standard'] },
  response: { '~standard': DraftTransferResponseSchema['~standard'] },
})

export const getV2PayoutsHandler = defineHandler({
  query: {
    '~standard': type({
      'balanceId?': type(type('string').and(/^bal_.+/)).or('null'),
      'from?': 'string | null',
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 250'),
        ).or('null'),
      ),
      'sort?': SortingSchema,
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      count: ListCountSchema,
      _embedded: type({
        payouts: type(ListEntityPayoutSchema)
          .array()
          .describe(
            'An array of payout objects. For a complete reference of the payout object, refer to the\n[Get payout endpoint](get-payout) documentation.',
          ),
      }),
      _links: ListLinksSchema,
    })['~standard'],
  },
})

export const postV2PayoutsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  json: { '~standard': PayoutRequestSchema['~standard'] },
  response: { '~standard': EntityPayoutResponseSchema['~standard'] },
})

export const getV2PayoutsPayoutIdHandler = defineHandler({
  param: { '~standard': type({ payoutId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPayoutResponseSchema['~standard'] },
})

export const deleteV2PayoutsPayoutIdHandler = defineHandler({
  param: { '~standard': type({ payoutId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'idempotency-key?': 'string',
      'x-client-signature?': 'string',
      'x-client-signed-at?': 'string',
    })['~standard'],
  },
  response: { '~standard': EntityPayoutResponseSchema['~standard'] },
})
