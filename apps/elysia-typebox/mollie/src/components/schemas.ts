import { t } from 'elysia'

export const OauthGrantTypeSchema = t.UnionEnum(['authorization_code', 'refresh_token'], {
  example: 'authorization_code',
  default: undefined,
})

export const OauthTokenTypeHintSchema = t.UnionEnum(['access_token', 'refresh_token'], {
  example: 'access_token',
  default: undefined,
})

export const ListCountSchema = t.Integer({
  minimum: 0,
  maximum: 250,
  example: 5,
  description:
    'The number of items in this result set. If more items are available, a `_links.next` URL will be present in the result\nas well.\n\nThe maximum number of items per result set is controlled by the `limit` property provided in the request. The default\nlimit is 50 items.',
})

export const BalanceTokenSchema = t.String({
  pattern: '^bal_.+$',
  example: 'bal_gVMhHKqSSRYJyPsuoPNFH',
})

export const ModeSchema = t.UnionEnum(['live', 'test'], {
  example: 'live',
  description: 'Whether this entity was created in live mode or in test mode.',
  readOnly: true,
  default: undefined,
})

export const CreatedAtSchema = t.String({
  example: '2024-03-20T09:13:37+00:00',
  description:
    "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  readOnly: true,
})

export const CurrenciesSchema = t.UnionEnum(
  ['EUR', 'GBP', 'CHF', 'DKK', 'NOK', 'PLN', 'SEK', 'USD', 'CZK', 'HUF', 'AUD', 'CAD', 'RON'],
  { example: 'EUR', default: undefined },
)

export const BalanceStatusSchema = t.UnionEnum(['active', 'inactive'], {
  example: 'active',
  description: 'The status of the balance.',
  default: undefined,
})

export const BalanceTransferFrequencySchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'daily',
    description:
      'The frequency with which the available amount on the balance will be settled to the configured transfer\ndestination.\n\nSettlements created during weekends or on bank holidays will take place on the next business day.',
    default: undefined,
  },
)

export const AmountSchema = t.Object(
  {
    currency: t.String({
      example: 'EUR',
      description: 'A three-character ISO 4217 currency code.',
    }),
    value: t.String({
      example: '10.00',
      description: 'A string containing an exact monetary amount in the given currency.',
    }),
  },
  {
    description:
      'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
  },
)

export const BalanceTransferDestinationTypeSchema = t.Literal('bank-account', {
  example: 'bank-account',
  description:
    'The default destination of automatic scheduled transfers. Currently only `bank-account` is supported.\n\n* `bank-account` — Transfer the balance amount to an external bank account',
})

export const UrlSchema = t.Object(
  {
    href: t.String({ example: 'https://...', description: 'The actual URL string.' }),
    type: t.String({
      example: 'application/hal+json',
      description: 'The content type of the page or endpoint the URL points to.',
    }),
  },
  {
    description:
      'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
  },
)

export const EntityBalanceSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'balance',
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(BalanceTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: t.Readonly(CurrenciesSchema),
  description: t.Readonly(
    t.String({
      example: 'Balance description',
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(BalanceStatusSchema),
  transferFrequency: t.ReadonlyOptional(BalanceTransferFrequencySchema),
  transferThreshold: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  transferReference: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'RF12-3456-7890-1234',
        description:
          'The transfer reference set to be included in all the transfers for this balance.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  transferDestination: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          type: t.Optional(BalanceTransferDestinationTypeSchema),
          bankAccount: t.Optional(
            t.String({
              example: 123456,
              description:
                'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
            }),
          ),
          beneficiaryName: t.Optional(
            t.String({
              example: 'John Doe',
              description:
                'The full name of the beneficiary the balance amount is to be transferred to.',
            }),
          ),
        },
        {
          description:
            'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  availableAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  pendingAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const UrlNullableSchema = t.Union([
  t.Object(
    {
      href: t.Optional(t.String({ example: 'https://...', description: 'The actual URL string.' })),
      type: t.Optional(
        t.String({
          example: 'application/hal+json',
          description: 'The content type of the page or endpoint the URL points to.',
        }),
      ),
    },
    {
      description:
        'In v2 endpoints, URLs are commonly represented as objects with an `href` and `type` field.',
    },
  ),
  t.Null(),
])

export const ListLinksSchema = t.Object(
  {
    self: UrlSchema,
    previous: UrlNullableSchema,
    next: UrlNullableSchema,
    documentation: UrlSchema,
  },
  {
    description:
      'Links to help navigate through the lists of items. Every URL object will contain an `href` and a `type` field.',
  },
)

export const ErrorResponseSchema = t.Object(
  {
    status: t.Integer({
      minimum: 400,
      maximum: 599,
      example: 404,
      description:
        'The status code of the error message. This is always the same code as the status code of the HTTP message itself.',
    }),
    title: t.String({
      example: 'Not Found',
      description:
        'The HTTP reason phrase of the error. For example, for a `404` error, the `title` will be `Not Found`.',
    }),
    detail: t.String({
      example: 'The resource does not exist',
      description: 'A detailed human-readable description of the error that occurred.',
    }),
    field: t.Optional(
      t.String({
        example: 'description',
        description:
          'If the error was caused by a value provided by you in a specific field, the `field` property will contain the name\nof the field that caused the issue.',
      }),
    ),
    _links: t.Object({
      documentation: t.Object(
        {
          href: t.String({ example: 'https://docs.mollie.com/errors' }),
          type: t.String({ example: 'text/html' }),
        },
        { description: 'The URL to the generic Mollie API error handling guide.' },
      ),
    }),
  },
  { description: 'An error response object.' },
)

export const BalanceReportGroupingSchema = t.UnionEnum(
  ['status-balances', 'transaction-categories'],
  { example: 'status-balances', default: undefined },
)

export const PaymentMethodSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('alma'),
      t.Literal('bacs'),
      t.Literal('applepay'),
      t.Literal('bancomatpay'),
      t.Literal('bancontact'),
      t.Literal('banktransfer'),
      t.Literal('belfius'),
      t.Literal('billie'),
      t.Literal('billink'),
      t.Literal('bizum'),
      t.Literal('bitcoin'),
      t.Literal('blik'),
      t.Literal('creditcard'),
      t.Literal('directdebit'),
      t.Literal('eps'),
      t.Literal('giftcard'),
      t.Literal('giropay'),
      t.Literal('googlepay'),
      t.Literal('ideal'),
      t.Literal('in3'),
      t.Literal('inghomepay'),
      t.Literal('kbc'),
      t.Literal('klarnapaylater'),
      t.Literal('klarnapaynow'),
      t.Literal('klarnasliceit'),
      t.Literal('klarna'),
      t.Literal('mbway'),
      t.Literal('mobilepay'),
      t.Literal('multibanco'),
      t.Literal('mybank'),
      t.Literal('paybybank'),
      t.Literal('paypal'),
      t.Literal('paysafecard'),
      t.Literal('przelewy24'),
      t.Literal('riverty'),
      t.Literal('satispay'),
      t.Literal('podiumcadeaukaart'),
      t.Literal('pointofsale'),
      t.Literal('sofort'),
      t.Literal('swish'),
      t.Literal('trustly'),
      t.Literal('twint'),
      t.Literal('vipps'),
      t.Literal('voucher'),
      t.Literal('wero'),
    ],
    { example: 'creditcard', description: 'The payment method, if applicable' },
  ),
  t.Null(),
])

export const BalanceCardIssuerSchema = t.UnionEnum(['amex', 'maestro', 'carte-bancaire', 'other'], {
  example: 'amex',
  default: undefined,
})

export const BalanceCardAudienceSchema = t.UnionEnum(['corporate', 'other'], {
  example: 'other',
  default: undefined,
})

export const BalanceCardRegionSchema = t.UnionEnum(['intra-eea', 'intra-eu', 'domestic', 'other'], {
  example: 'domestic',
  default: undefined,
})

export const BalanceFeeTypeSchema = t.UnionEnum(
  [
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
  ],
  { example: 'payment-fee', default: undefined },
)

export const BalancePrepaymentPartTypeSchema = t.UnionEnum(
  ['fee', 'fee-reimbursement', 'fee-discount', 'fee-vat', 'fee-rounding-compensation'],
  { example: 'fee', default: undefined },
)

export const BalanceTransactionTypeSchema = t.UnionEnum(
  [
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
  ],
  { example: 'payment', default: undefined },
)

export const SubTotalsSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'Number of transactions of this type',
    }),
  ),
  method: t.Optional(PaymentMethodSchema),
  cardIssuer: t.Optional(BalanceCardIssuerSchema),
  cardAudience: t.Optional(BalanceCardAudienceSchema),
  cardRegion: t.Optional(BalanceCardRegionSchema),
  feeType: t.Optional(BalanceFeeTypeSchema),
  prepaymentPartType: t.Optional(BalancePrepaymentPartTypeSchema),
  transactionType: t.Optional(BalanceTransactionTypeSchema),
})

export const SubTotals2Schema = t.Object({
  'sub-totals': t.Optional(t.Union([t.Array(SubTotalsSchema), t.Null()])),
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'Number of transactions of this type',
    }),
  ),
  method: t.Optional(PaymentMethodSchema),
  cardIssuer: t.Optional(BalanceCardIssuerSchema),
  cardAudience: t.Optional(BalanceCardAudienceSchema),
  cardRegion: t.Optional(BalanceCardRegionSchema),
  feeType: t.Optional(BalanceFeeTypeSchema),
  prepaymentPartType: t.Optional(BalancePrepaymentPartTypeSchema),
  transactionType: t.Optional(BalanceTransactionTypeSchema),
})

export const SubGroupSchema = t.Object({
  amount: t.Optional(AmountSchema),
  subtotals: t.Optional(t.Union([t.Array(SubTotals2Schema), t.Null()])),
})

export const EntityBalanceReportSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'balance-report',
      description:
        'Indicates the response contains a balance report object. Will always contain the string `balance-report` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  balanceId: BalanceTokenSchema,
  timeZone: t.String({
    example: 'Europe/Amsterdam',
    description:
      'The time zone used for the from and until parameters. Currently only time zone `Europe/Amsterdam` is supported.',
  }),
  from: t.String({
    example: '2025-03-31',
    description:
      "The start date of the report, in `YYYY-MM-DD` format. The from date is 'inclusive', and in Central European Time.\nThis means a report with for example `from=2024-01-01` will include movements of 2024-01-01 00:00:00 CET and\nonwards.",
  }),
  until: t.String({
    example: '2025-03-31',
    description:
      "The end date of the report, in `YYYY-MM-DD` format. The until date is 'exclusive', and in Central European Time.\nThis means a report with for example `until=2024-02-01` will include movements up until 2024-01-31 23:59:59 CET.",
  }),
  grouping: BalanceReportGroupingSchema,
  totals: t.Object(
    {
      pendingBalance: t.Optional(
        t.Union([
          t.Object(
            {
              open: t.Optional(SubGroupSchema),
              close: t.Optional(SubGroupSchema),
              pending: t.Optional(SubGroupSchema),
              movedToAvailable: t.Optional(SubGroupSchema),
            },
            {
              description: 'The pending balance. Only available if grouping is `status-balances`.',
            },
          ),
          t.Null(),
        ]),
      ),
      availableBalance: t.Optional(
        t.Union([
          t.Object(
            {
              open: t.Optional(SubGroupSchema),
              movedFromPending: t.Optional(SubGroupSchema),
              immediatelyAvailable: t.Optional(SubGroupSchema),
              close: t.Optional(SubGroupSchema),
            },
            {
              description:
                'The available balance. Only available if grouping is `status-balances`.',
            },
          ),
          t.Null(),
        ]),
      ),
      open: t.Optional(
        t.Object(
          { pending: t.Optional(SubGroupSchema), available: t.Optional(SubGroupSchema) },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      close: t.Optional(
        t.Object(
          { pending: t.Optional(SubGroupSchema), available: t.Optional(SubGroupSchema) },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      payments: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      refunds: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      chargebacks: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      capital: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      transfers: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      'fee-prepayments': t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      corrections: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
          },
          { description: 'Only available on `transaction-categories` grouping.' },
        ),
      ),
      topups: t.Optional(
        t.Object(
          {
            pending: t.Optional(SubGroupSchema),
            movedToAvailable: t.Optional(SubGroupSchema),
            immediatelyAvailable: t.Optional(SubGroupSchema),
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
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const BalanceTransactionTokenSchema = t.String({
  pattern: '^baltr_.+$',
  example: 'baltr_QM24QwzUWR4ev4Xfgyt29d',
})

export const AmountNullableSchema = t.Union([
  t.Object(
    {
      currency: t.String({
        example: 'EUR',
        description: 'A three-character ISO 4217 currency code.',
      }),
      value: t.String({
        example: '10.00',
        description: 'A string containing an exact monetary amount in the given currency.',
      }),
    },
    {
      description:
        'In v2 endpoints, monetary amounts are represented as objects with a `currency` and `value` field.',
    },
  ),
  t.Null(),
])

export const PaymentTokenSchema = t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })

export const CaptureTokenSchema = t.String({
  pattern: '^cpt_.+$',
  example: 'cpt_vytxeTZskVKR7C7WgdSP3d',
})

export const RefundTokenSchema = t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' })

export const ChargebackTokenSchema = t.String({
  pattern: '^chb_.+$',
  example: 'chb_xFzwUN4ci8HAmSGUACS4J',
})

export const TransferTokenSchema = t.String({ pattern: '^trf_.+$', example: 'trf_nyjwa2' })

export const SettlementTokenSchema = t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' })

export const InvoiceTokenSchema = t.String({ pattern: '^inv_.+$', example: 'inv_aHbjjdrUdm' })

export const OrganizationTokenSchema = t.String({ pattern: '^org_.+$', example: 'org_1234567' })

export const EntityBalanceTransactionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'balance-transaction',
      description:
        'Indicates the response contains a balance transaction object. Will always contain the string `balance-transaction`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(BalanceTransactionTokenSchema),
  type: BalanceTransactionTypeSchema,
  resultAmount: AmountSchema,
  initialAmount: AmountSchema,
  deductions: t.Optional(AmountNullableSchema),
  deductionDetails: t.Optional(
    t.Union([
      t.Object(
        {
          fees: t.Optional(AmountNullableSchema),
          commissions: t.Optional(AmountNullableSchema),
          repayments: t.Optional(AmountNullableSchema),
          reservations: t.Optional(AmountNullableSchema),
        },
        {
          description:
            'A detailed breakdown of the deductions withheld from the movement. Each field represents a specific type of\ndeduction applied to the transaction. Only the applicable fields will be present.',
        },
      ),
      t.Null(),
    ]),
  ),
  context: t.Optional(
    t.Union([
      t.Object(
        {
          paymentId: t.Optional(PaymentTokenSchema),
          paymentDescription: t.Optional(t.String({ example: 'Payment Description' })),
          captureId: t.Optional(CaptureTokenSchema),
          captureDescription: t.Optional(t.String({ example: 'Capture Description' })),
          refundId: t.Optional(RefundTokenSchema),
          refundDescription: t.Optional(t.String({ example: 'Refund Description' })),
          chargebackId: t.Optional(ChargebackTokenSchema),
          chargebackDescription: t.Optional(t.String({ example: 'Chargeback Description' })),
          transferId: t.Optional(TransferTokenSchema),
          settlementId: t.Optional(SettlementTokenSchema),
          invoiceId: t.Optional(InvoiceTokenSchema),
          payingOwner: t.Optional(OrganizationTokenSchema),
          paymentOwner: t.Optional(OrganizationTokenSchema),
          organizationId: t.Optional(OrganizationTokenSchema),
          feeType: t.Optional(t.String({ example: 'feeType' })),
          feeId: t.Optional(t.String({ example: 'feeId' })),
        },
        {
          description:
            'Depending on the type of the balance transaction, we will try to give more context about the specific event that\ntriggered it. For example, the context object for a payment transaction will look like\n`{"paymentId": "tr_5B8cwPMGnU6qLbRvo7qEZo", "paymentDescription": "Description"}`.\n\nBelow is a complete list of the context values that each type of transaction will have.\n\n* Type `payment`: `paymentId`, `paymentDescription`\n* Type `capture`: `paymentId` `captureId`, `paymentDescription`, `captureDescription`\n* Type `capture-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `capture-rolling-reserve-release`: `paymentId`, `paymentDescription`, `captureId`, `captureDescription`\n* Type `unauthorized-direct-debit`: `paymentId`, `paymentDescription`\n* Type `failed-payment`: `paymentId`, `paymentDescription`\n* Type `refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-refund-compensation`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-reversal`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-chargeback-compensation`: `paymentId`, `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `outgoing-transfer`: `settlementId` `transferId`\n* Type `canceled-outgoing-transfer`: `settlementId` `transferId`\n* Type `returned-transfer`: `settlementId` `transferId`\n* Type `invoice-compensation`: `invoiceId`\n* Type `balance-correction`: none\n* Type `application-fee`: `paymentId`, `paymentDescription`, `payingOwner`\n* Type `split-payment`: `paymentId`, `paymentDescription`, `paymentOwner`\n* Type `platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `returned-platform-payment-refund`: `paymentId` `refundId`, `paymentDescription`, `refundDescription`\n* Type `platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `reversed-platform-payment-chargeback`: `paymentId` `chargebackId`, `paymentDescription`, `chargebackDescription`\n* Type `payment-commission`: `paymentId`, `paymentDescription`, `organizationId`\n* Type `reimbursement-fee`: `paymentId`, `paymentDescription`\n* Type `failed-payment-fee`: `paymentId`, `paymentDescription`\n* Type `payment-fee`: `paymentId`, `paymentDescription`\n* Type `cash-advance-loan`: none\n* Type `platform-connected-organizations-fee`: none\n* Type `managed-fee`: `feeType`, `<name of the fee>Id`\n* Type `returned-managed-fee`:  `feeType`, `<name of the fee>Id`\n* Type `topup`: none\n* Type `balance-reserve`: none\n* Type `balance-reserve-return`: none\n* Type `movement`: none\n* Type `post-payment-split-payment`: `paymentId`\n* Type `cash-collateral-issuance`: none\n* Type `cash-collateral-release`: none',
        },
      ),
      t.Null(),
    ]),
  ),
  createdAt: CreatedAtSchema,
})

export const ReportTypeSchema = t.Literal('transaction-margin', {
  example: 'transaction-margin',
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
})

export const CreateReportRequestSchema = t.Object(
  {
    reportType: ReportTypeSchema,
    fromDate: t.Date({
      example: '2026-08-01',
      description:
        "The start date of the report period, in `YYYY-MM-DD` format. Must be strictly before `untilDate`; a\nreport can't cover a single day. Data is available from 2026-01-01 onwards.",
    }),
    untilDate: t.Date({
      example: '2026-08-31',
      description:
        'The end date of the report period, in `YYYY-MM-DD` format. Must be strictly after `fromDate`.',
    }),
  },
  { description: 'Generate a transaction margin report for your organization over a date range.' },
)

export const ReportTokenSchema = t.String({
  pattern: '^rpt_.+$',
  example: 'rpt_XRAG3v9EUyCDcX99pJ2Vc',
})

export const ReportStatusSchema = t.UnionEnum(['pending', 'completed', 'failed'], {
  example: 'completed',
  description: "The report's current status.",
  readOnly: true,
  default: undefined,
})

export const ReportTypeResponseSchema = t.Literal('transaction-margin', {
  example: 'transaction-margin',
  description:
    'The type of report to generate. Determines which other fields the request needs, and which fields show up\non the resulting report.',
})

export const CreateReportResponseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'report',
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(t.Intersect([ReportTokenSchema, t.Unknown()], { readOnly: true })),
  reportType: ReportTypeResponseSchema,
  fromDate: t.ReadonlyOptional(
    t.Date({
      example: '2026-08-01',
      description: 'The start date of the report period. Only present for date-range report types.',
      readOnly: true,
    }),
  ),
  untilDate: t.ReadonlyOptional(
    t.Date({
      example: '2026-08-31',
      description: 'The end date of the report period. Only present for date-range report types.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(ReportStatusSchema),
  createdAt: CreatedAtSchema,
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ReportStatusReasonCodeSchema = t.UnionEnum(
  ['generation-failed', 'validation-failed', 'empty-report'],
  {
    example: 'generation-failed',
    description: 'A machine-readable code for the failure reason.',
    readOnly: true,
    default: undefined,
  },
)

export const ReportStatusReasonSchema = t.Object(
  {
    code: ReportStatusReasonCodeSchema,
    message: t.String({
      example:
        'An error occurred while generating the report. Please try again or contact support if the issue persists.',
      description: 'A human-readable explanation of why the report failed.',
    }),
  },
  { description: 'Present when `status` is `failed`. Explains what went wrong.', readOnly: true },
)

export const EntityReportSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'report',
      description:
        'Indicates the response contains a report object. Will always contain the string `report` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(t.Intersect([ReportTokenSchema, t.Unknown()], { readOnly: true })),
  reportType: ReportTypeResponseSchema,
  fromDate: t.ReadonlyOptional(
    t.Date({
      example: '2026-08-01',
      description: 'The start date of the report period. Only present for date-range report types.',
      readOnly: true,
    }),
  ),
  untilDate: t.ReadonlyOptional(
    t.Date({
      example: '2026-08-31',
      description: 'The end date of the report period. Only present for date-range report types.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(ReportStatusSchema),
  statusReason: t.Optional(ReportStatusReasonSchema),
  createdAt: CreatedAtSchema,
  completedAt: t.ReadonlyOptional(
    t.Date({
      example: '2026-09-01T09:01:12+00:00',
      description:
        'The date and time the report finished generating, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      readOnly: true,
    }),
  ),
  failedAt: t.ReadonlyOptional(
    t.Date({
      example: '2026-09-01T09:03:00+00:00',
      description:
        'The date and time the report failed to generate, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `failed`.',
      readOnly: true,
    }),
  ),
  downloadExpiresAt: t.ReadonlyOptional(
    t.Date({
      example: '2026-09-01T09:16:12+00:00',
      description:
        'The date and time the `_links.download` link expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Only present when `status` is `completed`.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: UrlSchema,
        download: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SettlementStatusSchema = t.UnionEnum(
  ['open', 'pending', 'processing', 'processing-at-bank', 'paidout', 'failed'],
  { example: 'paidout', description: 'The status of the settlement.', default: undefined },
)

export const SettlementMethodSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('alma'),
      t.Literal('applicationfee'),
      t.Literal('authorizationreversal'),
      t.Literal('bacs'),
      t.Literal('bancomatpay'),
      t.Literal('bancontact'),
      t.Literal('banktransfer'),
      t.Literal('belfius'),
      t.Literal('billie'),
      t.Literal('billink'),
      t.Literal('bitcoin'),
      t.Literal('bizum'),
      t.Literal('blik'),
      t.Literal('capture'),
      t.Literal('chargeback'),
      t.Literal('creditcard'),
      t.Literal('directdebit'),
      t.Literal('eps'),
      t.Literal('giftcard'),
      t.Literal('giropay'),
      t.Literal('ideal'),
      t.Literal('in3'),
      t.Literal('inghomepay'),
      t.Literal('kbc'),
      t.Literal('kickback'),
      t.Literal('klarna'),
      t.Literal('klarnapaylater'),
      t.Literal('klarnapaynow'),
      t.Literal('klarnasliceit'),
      t.Literal('mbway'),
      t.Literal('mobilepay'),
      t.Literal('multibanco'),
      t.Literal('mybank'),
      t.Literal('paybybank'),
      t.Literal('paypal'),
      t.Literal('paysafecard'),
      t.Literal('podiumcadeaukaart'),
      t.Literal('pointofsale'),
      t.Literal('przelewy24'),
      t.Literal('refund'),
      t.Literal('riverty'),
      t.Literal('rollingreserve'),
      t.Literal('satispay'),
      t.Literal('shiftedfee'),
      t.Literal('sofort'),
      t.Literal('swish'),
      t.Literal('trustly'),
      t.Literal('twint'),
      t.Literal('vipps'),
      t.Literal('voucher'),
      t.Literal('wero'),
    ],
    {
      example: 'creditcard',
      description:
        'The method the cost or revenue subtotal applies to. This is usually a payment method, but can also represent a\ncorrection or transaction type that is not tied to a specific payment method.',
    },
  ),
  t.Null(),
])

export const EntitySettlementBaseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'settlement',
      description:
        'Indicates the response contains a settlement object. Will always contain the string `settlement` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'stl_5B8cwPMGnU',
      description: 'The identifier uniquely referring to this settlement.',
      readOnly: true,
    }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  reference: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '07049691.2406.01',
        description:
          "The settlement's bank reference, as found in your Mollie account and on your bank statement.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  settledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-03-31T12:54:39+00:00',
        description:
          'The date on which the settlement was settled, in ISO 8601 format.\n\nFor an [open settlement](get-open-settlement) or for the [next settlement](get-next-settlement), no settlement\ndate is available.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.Readonly(SettlementStatusSchema),
  amount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  balanceId: t.Readonly(BalanceTokenSchema),
  invoiceId: t.ReadonlyOptional(t.Union([InvoiceTokenSchema, t.Null()])),
  periods: t.ReadonlyOptional(
    t.Record(
      t.String(),
      t.Record(
        t.String(),
        t.Object({
          costs: t.Optional(
            t.Array(
              t.Object({
                description: t.String({
                  example: 'Credit card - Visa debit consumer domestic',
                  description: 'A description of the cost subtotal',
                }),
                method: SettlementMethodSchema,
                count: t.Integer({
                  maximum: 9007199254740991,
                  example: 10,
                  description: 'The number of fees',
                }),
                rate: t.Object(
                  {
                    fixed: AmountNullableSchema,
                    percentage: t.Union([t.String({ example: '2.5' }), t.Null()]),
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
          revenue: t.Optional(
            t.Array(
              t.Object({
                description: t.String({
                  example: 'Credit card',
                  description: 'A description of the revenue subtotal',
                }),
                method: SettlementMethodSchema,
                count: t.Integer({
                  maximum: 9007199254740991,
                  example: 10,
                  description: 'The number of payments',
                }),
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
          invoiceId: t.Optional(InvoiceTokenSchema),
          invoiceReference: t.Optional(
            t.Union([
              t.String({
                example: 'MOLR2021.0001399669',
                description: 'The invoice reference, if the invoice has been created already.',
              }),
              t.Null(),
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
  _links: t.Readonly(
    t.Object(
      {},
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SettlementIdSchema = SettlementTokenSchema

export const SettlementLinksSchema = t.Object(
  {
    self: UrlSchema,
    payments: t.Optional(UrlSchema),
    captures: t.Optional(UrlSchema),
    refunds: t.Optional(UrlSchema),
    chargebacks: t.Optional(UrlSchema),
    invoice: t.Optional(UrlNullableSchema),
    documentation: t.Optional(UrlSchema),
  },
  {
    description:
      'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
    readOnly: true,
  },
)

export const EntitySettlementSchema = t.Intersect([
  EntitySettlementBaseSchema,
  t.Object({ id: t.Optional(SettlementIdSchema), _links: t.Optional(SettlementLinksSchema) }),
])

export const OpenSettlementIdSchema = t.Literal('open', { example: 'open', readOnly: true })

export const SettlementConvenienceLinksSchema = t.Object(
  { self: UrlSchema, documentation: t.Optional(UrlSchema) },
  {
    description:
      "An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.\n\nThis endpoint always points to your organization's current open or next settlement rather than one specific\nsettlement, so it doesn't return links to that settlement's payments, captures, refunds, chargebacks, or invoice.",
    readOnly: true,
  },
)

export const NextSettlementIdSchema = t.Literal('next', { example: 'next', readOnly: true })

export const SortingSchema = t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })

export const ProfileTokenSchema = t.String({
  pattern: '^pfl_.+$',
  example: 'pfl_5B8cwPMGnU',
  description:
    'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
})

export const PaymentLineTypeSchema = t.UnionEnum(
  [
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ],
  {
    example: 'physical',
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    default: undefined,
  },
)

export const LineCategoriesSchema = t.UnionEnum(
  ['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume'],
  { example: 'eco', default: undefined },
)

export const PaymentLineItemSchema = t.Object({
  type: t.Optional(PaymentLineTypeSchema),
  description: t.String({
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  quantityUnit: t.Optional(
    t.String({
      example: 'pcs',
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
    }),
  ),
  unitPrice: AmountSchema,
  discountAmount: t.Optional(AmountSchema),
  totalAmount: AmountSchema,
  vatRate: t.Optional(
    t.String({
      example: '21.00',
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
    }),
  ),
  vatAmount: t.Optional(AmountSchema),
  sku: t.Optional(
    t.String({
      maxLength: 64,
      example: '9780241661628',
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
    }),
  ),
  categories: t.Optional(
    t.Array(LineCategoriesSchema, {
      example: ['meal', 'eco'],
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
    }),
  ),
  imageUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to an image of the product sold.',
    }),
  ),
  productUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to the product page in your web shop of the product sold.',
    }),
  ),
})

export const RecurringLineItemSchema = t.Object({
  description: t.Optional(
    t.String({
      example: 'Gym subscription',
      description:
        'A description of the recurring item. If not present, the main description of the item will be used.',
    }),
  ),
  interval: t.String({
    pattern: '^(\\d+) (days?|weeks?|months?)$',
    example: '12 months',
    description:
      'Cadence unit of the recurring item. For example: `12 months`, `52 weeks` or `365 days`.\n\nPossible values: `... days`, `... weeks`, `... months`.',
  }),
  amount: t.Optional(AmountSchema),
  times: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Total number of charges for the subscription to complete. Leave empty for ongoing subscription.',
    }),
  ),
  startDate: t.Optional(
    t.Union([
      t.String({
        example: '2024-12-12',
        description:
          'The start date of the subscription if it does not start right away (format `YYYY-MM-DD`)',
      }),
      t.Null(),
    ]),
  ),
})

export const PaymentAddressSchema = t.Object({
  title: t.Optional(
    t.String({
      example: 'Mr.',
      description: 'The title of the person, for example *Mr.* or *Mrs.*.',
    }),
  ),
  givenName: t.Optional(
    t.String({
      example: 'Piet',
      description:
        'The given name (first name) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
  familyName: t.Optional(
    t.String({
      example: 'Mondriaan',
      description:
        'The given family name (surname) of the person should be at least two characters and cannot contain only\nnumbers.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
  organizationName: t.Optional(
    t.String({
      example: 'Mollie B.V.',
      description: 'The name of the organization, in case the addressee is an organization.',
    }),
  ),
  streetAndNumber: t.Optional(
    t.String({
      example: 'Keizersgracht 126',
      description:
        'A street and street number.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
  streetAdditional: t.Optional(
    t.String({
      example: 'Apt. 1',
      description: 'Any additional addressing details, for example an apartment number.',
    }),
  ),
  postalCode: t.Optional(
    t.String({
      example: '1234AB',
      description:
        'A postal code. This field may be required if the provided country has a postal code system.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'piet@example.org',
      description:
        'A valid e-mail address.\n\nIf you provide the email address for a `banktransfer` payment, we will automatically send the instructions\nemail upon payment creation. The language of the email will follow the locale parameter of the payment.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    }),
  ),
  phone: t.Optional(
    t.String({
      example: 31208202070,
      description:
        'If provided, it must be in the [E.164](https://en.wikipedia.org/wiki/E.164) format. For example: +31208202070.',
    }),
  ),
  city: t.Optional(
    t.String({
      example: 'Amsterdam',
      description:
        'A city name.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
  region: t.Optional(
    t.String({
      example: 'Noord-Holland',
      description:
        'The top-level administrative subdivision of the country. For example: Noord-Holland.',
    }),
  ),
  country: t.Optional(
    t.String({
      example: 'NL',
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.\n\nRequired for payment methods `alma`, `billie`, `in3`, `klarna` and `riverty`.',
    }),
  ),
})

export const LocaleSchema = t.Union([
  t.Union(
    [
      t.Literal('ca_ES'),
      t.Literal('cs_CZ'),
      t.Literal('da_DK'),
      t.Literal('de_AT'),
      t.Literal('de_CH'),
      t.Literal('de_DE'),
      t.Literal('de_LU'),
      t.Literal('el_GR'),
      t.Literal('en_BE'),
      t.Literal('en_GB'),
      t.Literal('en_NL'),
      t.Literal('en_US'),
      t.Literal('es_ES'),
      t.Literal('fi_FI'),
      t.Literal('fr_BE'),
      t.Literal('fr_FR'),
      t.Literal('fr_LU'),
      t.Literal('hu_HU'),
      t.Literal('is_IS'),
      t.Literal('it_IT'),
      t.Literal('lt_LT'),
      t.Literal('lv_LV'),
      t.Literal('nb_NO'),
      t.Literal('nl_BE'),
      t.Literal('nl_NL'),
      t.Literal('pl_PL'),
      t.Literal('pt_PT'),
      t.Literal('sk_SK'),
      t.Literal('sl_SI'),
      t.Literal('sv_SE'),
      t.Literal('tr_TR'),
      t.Null(),
    ],
    {
      example: 'en_US',
      description: 'Sets the language for customer-facing content and communications.',
    },
  ),
  t.Null(),
])

export const MetadataSchema = t.Union(
  [t.String(), t.Number(), t.Object({}), t.Array(t.String()), t.Null()],
  {
    description:
      'Provide any data you like, for example a string or a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
  },
)

export const CaptureModeSchema = t.Union([
  t.UnionEnum(['automatic', 'manual'], {
    example: 'manual',
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    default: undefined,
  }),
  t.Null(),
])

export const RouteTokenSchema = t.String({ pattern: '^rt_.+$', example: 'rt_5B8cwPMGnU' })

export const RouteDestinationTypeSchema = t.Literal('organization', {
  example: 'organization',
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
})

export const EntityPaymentRouteSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'route',
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(RouteTokenSchema),
  mode: ModeSchema,
  amount: AmountSchema,
  destination: t.Object(
    { type: RouteDestinationTypeSchema, organizationId: OrganizationTokenSchema },
    { description: 'The destination of this portion of the payment.' },
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2024-12-12T10:00:00+00:00',
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      readOnly: true,
    }),
  ),
  releaseDate: t.Optional(
    t.Union([
      t.String({
        example: '2024-12-12',
        description:
          'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SequenceTypeSchema = t.UnionEnum(['oneoff', 'first', 'recurring'], {
  example: 'oneoff',
  default: undefined,
})

export const SubscriptionTokenSchema = t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' })

export const MandateTokenSchema = t.String({ pattern: '^mdt_.+$', example: 'mdt_5B8cwPMGnU' })

export const CustomerTokenSchema = t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' })

export const OrderTokenSchema = t.String({ pattern: '^ord_.+$', example: 'ord_5B8cwPMGnU' })

export const PaymentStatusSchema = t.UnionEnum(
  ['open', 'pending', 'authorized', 'paid', 'canceled', 'expired', 'failed'],
  {
    example: 'open',
    description:
      "The payment's status. Refer to the [documentation regarding statuses](https://docs.mollie.com/docs/handling-payment-status) for more info about which\nstatuses occur at what point.",
    readOnly: true,
    default: undefined,
  },
)

export const StatusReasonCardSchemeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonMerchantSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonTerminalSchema = t.UnionEnum(['terminal_busy', 'terminal_unreachable'], {
  default: undefined,
})

export const StatusReasonVoucherSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonCardSchemeResponseSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonMerchantResponseSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonTerminalResponseSchema = t.UnionEnum(
  ['terminal_busy', 'terminal_unreachable'],
  { default: undefined },
)

export const StatusReasonVoucherResponseSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StatusReasonSchema = t.Union([
  t.Object(
    {
      code: t.Intersect([
        t.String({
          example: 'insufficient_funds',
          description:
            "A machine-readable code that indicates the reason for the payment's status.",
        }),
        t.Union([
          StatusReasonCardSchemeResponseSchema,
          StatusReasonMerchantResponseSchema,
          StatusReasonTerminalResponseSchema,
          StatusReasonVoucherResponseSchema,
        ]),
      ]),
      message: t.String({
        example:
          'The account associated with the card has insufficient funds. The shopper should use another payment method or\ncontact their bank.',
        description:
          'A description of the status reason, localized according to the payment `locale`.',
      }),
    },
    {
      description:
        'This object offers details about the status of a payment. Currently it is only available for point-of-sale\npayments.\n\nYou can find more information about the possible values of this object on\n[this page](status-reasons).**',
      readOnly: true,
    },
  ),
  t.Null(),
])

export const PaymentDetailsCardAuditionSchema = t.Union([
  t.UnionEnum(['consumer', 'business'], {
    example: 'consumer',
    description: "The card's target audience, if known.",
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsCardLabelSchema = t.Union([
  t.Union(
    [
      t.Literal('American Express'),
      t.Literal('Carta Si'),
      t.Literal('Carte Bleue'),
      t.Literal('Cartes Bancaires'),
      t.Literal('Dankort'),
      t.Literal('Diners Club'),
      t.Literal('Discover'),
      t.Literal('JCB'),
      t.Literal('Laser'),
      t.Literal('Maestro'),
      t.Literal('Mastercard'),
      t.Literal('Unionpay'),
      t.Literal('Visa'),
      t.Literal('Vpay'),
      t.Null(),
    ],
    { example: 'Mastercard', description: "The card's label, if known." },
  ),
  t.Null(),
])

export const PaymentDetailsCardFundingSchema = t.Union([
  t.UnionEnum(['debit', 'credit', 'prepaid', 'deferred-debit'], {
    example: 'credit',
    description: 'The card type.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsCardSecuritySchema = t.Union([
  t.UnionEnum(['normal', '3dsecure'], {
    example: 'normal',
    description: 'The level of security applied during card processing.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsFeeRegionSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    { example: 'maestro', description: 'The applicable card fee region.', default: undefined },
  ),
  t.Null(),
])

export const PaymentDetailsFailureReasonSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'card_declined',
      description: 'A failure code to help understand why the payment failed.',
      default: undefined,
    },
  ),
  t.Null(),
])

export const PaymentDetailsWalletSchema = t.Union([
  t.UnionEnum(['applepay', 'googlepay'], {
    example: 'applepay',
    description: 'The wallet used when creating the payment.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsSellerProtectionSchema = t.Union([
  t.UnionEnum(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'], {
    example: 'ELIGIBLE',
    description:
      "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsCardAuditionResponseSchema = t.Union([
  t.UnionEnum(['consumer', 'business'], {
    example: 'consumer',
    description: "The card's target audience, if known.",
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsCardLabelResponseSchema = t.Union([
  t.Union(
    [
      t.Literal('American Express'),
      t.Literal('Carta Si'),
      t.Literal('Carte Bleue'),
      t.Literal('Cartes Bancaires'),
      t.Literal('Dankort'),
      t.Literal('Diners Club'),
      t.Literal('Discover'),
      t.Literal('JCB'),
      t.Literal('Laser'),
      t.Literal('Maestro'),
      t.Literal('Mastercard'),
      t.Literal('Unionpay'),
      t.Literal('Visa'),
      t.Literal('Vpay'),
      t.Null(),
    ],
    { example: 'Mastercard', description: "The card's label, if known." },
  ),
  t.Null(),
])

export const PaymentDetailsCardFundingResponseSchema = t.Union([
  t.UnionEnum(['debit', 'credit', 'prepaid', 'deferred-debit'], {
    example: 'credit',
    description: 'The card type.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsCardSecurityResponseSchema = t.Union([
  t.UnionEnum(['normal', '3dsecure'], {
    example: 'normal',
    description: 'The level of security applied during card processing.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsFeeRegionResponseSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    { example: 'maestro', description: 'The applicable card fee region.', default: undefined },
  ),
  t.Null(),
])

export const PaymentDetailsFailureReasonResponseSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'card_declined',
      description: 'A failure code to help understand why the payment failed.',
      default: undefined,
    },
  ),
  t.Null(),
])

export const PaymentDetailsWalletResponseSchema = t.Union([
  t.UnionEnum(['applepay', 'googlepay'], {
    example: 'applepay',
    description: 'The wallet used when creating the payment.',
    default: undefined,
  }),
  t.Null(),
])

export const PaymentDetailsSellerProtectionResponseSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'ELIGIBLE',
      description:
        "Indicates to what extent the payment is eligible for PayPal's Seller Protection. Only available for PayPal\npayments, and if the information is made available by PayPal.",
      default: undefined,
    },
  ),
  t.Null(),
])

export const PaymentDetailsSchema = t.Union([
  t.Object(
    {
      consumerName: t.Optional(
        t.Union([
          t.String({
            example: 'John Doe',
            description:
              "The customer's name, if made available by the payment method. For card payments, refer to `details.cardHolder`.",
          }),
          t.Null(),
        ]),
      ),
      consumerAccount: t.Optional(
        t.Union([
          t.String({
            example: 'NL91ABNA0417164300',
            description:
              "The customer's account reference.\n\nFor banking-based payment methods — such as iDEAL — this is normally either an IBAN or a domestic bank\naccount number.\n\nFor PayPal, the account reference is an email address.\n\nFor card and Bancontact payments, refer to `details.cardNumber`.",
          }),
          t.Null(),
        ]),
      ),
      consumerBic: t.Optional(
        t.Union([
          t.String({
            example: 'ABNANL2A',
            description: "The BIC of the customer's bank account, if applicable.",
          }),
          t.Null(),
        ]),
      ),
      shippingAddress: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'For wallet payment methods — such as Apple Pay and PayPal — the shipping address is often already known by\nthe wallet provider. In these cases the shipping address may be available as a payment detail.',
            },
          ),
          t.Null(),
        ]),
      ),
      cardNumber: t.Optional(
        t.Union([
          t.String({
            example: '************1234',
            description: "The customer's masked card number.",
          }),
          t.Null(),
        ]),
      ),
      bankName: t.Optional(
        t.String({
          example: 'Mollie Bank',
          description:
            'The name of the bank that the customer will need to make the bank transfer payment towards.',
        }),
      ),
      bankAccount: t.Optional(
        t.String({
          example: 'NL91ABNA0417164300',
          description:
            'The bank account number the customer will need to make the bank transfer payment towards.',
        }),
      ),
      bankBic: t.Optional(
        t.String({
          example: 'ABNANL2A',
          description:
            'The BIC of the bank the customer will need to make the bank transfer payment towards.',
        }),
      ),
      transferReference: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description:
              'The Mollie-generated reference the customer needs to use when transfering the amount. Do not apply any\nformatting here; show it to the customer as-is.',
          }),
          t.Null(),
        ]),
      ),
      bizumReference: t.Optional(
        t.Union([
          t.String({
            example: '2901tq2ure1d',
            description: 'Bizum payment reference of the transaction.',
          }),
          t.Null(),
        ]),
      ),
      cardFingerprint: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description:
              'A unique fingerprint for this specific card. Can be used to identify returning customers.',
          }),
          t.Null(),
        ]),
      ),
      cardHolder: t.Optional(
        t.Union([
          t.String({
            example: 'John Doe',
            description: "The customer's name as shown on their card.",
          }),
          t.Null(),
        ]),
      ),
      cardAudience: t.Optional(PaymentDetailsCardAuditionResponseSchema),
      cardLabel: t.Optional(PaymentDetailsCardLabelResponseSchema),
      cardCountryCode: t.Optional(
        t.Union([
          t.String({
            example: 'NL',
            description:
              'The ISO 3166-1 alpha-2 country code of the country the card was issued in.',
          }),
          t.Null(),
        ]),
      ),
      cardExpiryDate: t.Optional(
        t.Union([
          t.String({
            example: '12/25',
            description: 'The expiry date (`MM/YY`) of the card as displayed on the card.',
          }),
          t.Null(),
        ]),
      ),
      cardFunding: t.Optional(PaymentDetailsCardFundingResponseSchema),
      cardSecurity: t.Optional(PaymentDetailsCardSecurityResponseSchema),
      feeRegion: t.Optional(PaymentDetailsFeeRegionResponseSchema),
      cardMaskedNumber: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The first6 and last4 digits of the card number.',
          }),
          t.Null(),
        ]),
      ),
      card3dsEci: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description:
              'The outcome of authentication attempted on transactions enforced by 3DS (ie valid only for `oneoff` and `first`).',
          }),
          t.Null(),
        ]),
      ),
      cardBin: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The first6 digit of the card bank identification number.',
          }),
          t.Null(),
        ]),
      ),
      cardIssuer: t.Optional(
        t.Union([t.String({ example: '...', description: 'The issuer of the Card.' }), t.Null()]),
      ),
      failureReason: t.Optional(PaymentDetailsFailureReasonResponseSchema),
      failureMessage: t.Optional(
        t.Union([
          t.String({
            example: 'Your card was declined.',
            description:
              "A human-friendly failure message that can be shown to the customer. The message is translated in accordance\nwith the payment's locale setting.",
          }),
          t.Null(),
        ]),
      ),
      wallet: t.Optional(PaymentDetailsWalletResponseSchema),
      multibancoReference: t.Optional(
        t.Union([
          t.String({
            example: 123456789,
            description: 'Multibanco payment reference of the transaction.',
          }),
          t.Null(),
        ]),
      ),
      multibancoEntity: t.Optional(
        t.Union([
          t.String({
            example: 98765,
            description: 'Multibanco entity reference of the transaction.',
          }),
          t.Null(),
        ]),
      ),
      paypalReference: t.Optional(
        t.Union([
          t.String({ example: '...', description: "PayPal's reference for the payment." }),
          t.Null(),
        ]),
      ),
      paypalPayerId: t.Optional(
        t.Union([
          t.String({ example: '...', description: "ID of the customer's PayPal account." }),
          t.Null(),
        ]),
      ),
      sellerProtection: t.Optional(PaymentDetailsSellerProtectionResponseSchema),
      paypalFee: t.Optional(AmountNullableSchema),
      customerReference: t.Optional(
        t.String({
          example: '...',
          description:
            'The paysafecard customer reference either provided via the API or otherwise auto-generated by Mollie.',
        }),
      ),
      terminalId: t.Optional(
        t.String({
          example: 'term_12345',
          description: 'The ID of the terminal device where the payment took place on.',
        }),
      ),
      maskedNumber: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: "The first 6 digits & last 4 digits of the customer's masked card number.",
          }),
          t.Null(),
        ]),
      ),
      creditorIdentifier: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description:
              'The creditor identifier indicates who is authorized to execute the payment. In this case, it is a reference\nto Mollie.',
          }),
          t.Null(),
        ]),
      ),
      dueDate: t.Optional(
        t.Union([
          t.Date({
            example: '2025-01-01',
            description:
              "Estimated date the payment is debited from the customer's bank account, in `YYYY-MM-DD` format.",
          }),
          t.Null(),
        ]),
      ),
      signatureDate: t.Optional(
        t.Union([
          t.Date({
            example: '2024-03-20',
            description:
              'Date the payment has been signed by the customer, in `YYYY-MM-DD` format. Only available if the payment has\nbeen signed.',
          }),
          t.Null(),
        ]),
      ),
      bankReasonCode: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description:
              'The official reason why this payment has failed. A detailed description of each reason is available on the\nwebsite of the European Payments Council.',
          }),
          t.Null(),
        ]),
      ),
      bankReason: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'A human-friendly description of the failure reason.',
          }),
          t.Null(),
        ]),
      ),
      endToEndIdentifier: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The end-to-end identifier you provided in the batch file.',
          }),
          t.Null(),
        ]),
      ),
      mandateReference: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The mandate reference you provided in the batch file.',
          }),
          t.Null(),
        ]),
      ),
      batchReference: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The batch reference you provided in the batch file.',
          }),
          t.Null(),
        ]),
      ),
      fileReference: t.Optional(
        t.Union([
          t.String({
            example: '...',
            description: 'The file reference you provided in the batch file.',
          }),
          t.Null(),
        ]),
      ),
      qrCode: t.Optional(
        t.Object(
          {
            height: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 300,
                description: 'The height of the QR code image in pixels.',
              }),
            ),
            width: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 300,
                description: 'The width of the QR code image in pixels.',
              }),
            ),
            src: t.Optional(
              t.String({
                example: 'https://www.mollie.com/images/qr-code.png',
                description: 'The URL to the QR code image.',
              }),
            ),
          },
          {
            description:
              '**Optional include.** If a QR code was requested during payment creation for a QR-compatible payment method,\nthe QR code details will be available in this object.\n\nThe QR code can be scanned by the customer to complete the payment on their mobile device. For example,\nBancontact QR payments can be completed by the customer using the Bancontact app.\n\n* `height` _integer_\n* `width` _integer_\n* `src` _string_',
          },
        ),
      ),
      voucherNumber: t.Optional(
        t.String({
          example: '...',
          description:
            'For payments with gift cards: the masked gift card number of the first gift card applied to the payment.',
        }),
      ),
      giftcards: t.Optional(
        t.Array(t.Object({}), {
          description:
            'An array of detail objects for each gift card that was used on this payment, if any.',
        }),
      ),
      issuer: t.Optional(
        t.String({
          example: '...',
          description: 'For payments with vouchers: the brand name of the first voucher applied.',
        }),
      ),
      vouchers: t.Optional(
        t.Array(t.Object({}), {
          description:
            'An array of detail objects for each voucher that was used on this payment, if any.',
        }),
      ),
      remainderAmount: t.Optional(AmountSchema),
      remainderMethod: t.Optional(
        t.String({
          example: 'creditcard',
          description:
            'The payment method used to pay the remainder amount, after all gift cards or vouchers were applied.',
        }),
      ),
      remainderDetails: t.Optional(
        t.Object(
          {},
          {
            description:
              '**Optional include.** The full payment method details of the remainder payment.',
          },
        ),
      ),
    },
    {
      description:
        "An object containing payment details collected during the payment process. For example, details may include the\ncustomer's card or bank details and a payment reference. For the full list of details, please refer to the\n[method-specific parameters](extra-payment-parameters) guide.",
      readOnly: true,
    },
  ),
  t.Null(),
])

export const TestmodeCreateSchema = t.Union([
  t.Boolean({
    example: false,
    description:
      'Whether to create the entity in test mode or live mode.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
    writeOnly: true,
  }),
  t.Null(),
])

export const EntityPaymentSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'payment',
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(PaymentTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Chess Board',
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    }),
  ),
  amount: t.Optional(AmountSchema),
  amountRefunded: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountRemaining: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountCaptured: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountChargedBack: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  redirectUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/redirect',
        description:
          'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      }),
      t.Null(),
    ]),
  ),
  cancelUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/cancel',
        description:
          'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      }),
      t.Null(),
    ]),
  ),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/webhooks',
        description:
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      }),
      t.Null(),
    ]),
  ),
  lines: t.Optional(
    t.Union([
      t.Array(
        t.Intersect([
          PaymentLineItemSchema,
          t.Object({ recurring: t.Optional(RecurringLineItemSchema) }),
        ]),
        {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
        },
      ),
      t.Null(),
    ]),
  ),
  billingAddress: t.Optional(
    t.Intersect([PaymentAddressSchema, t.Object({ organizationName: t.Optional(t.Unknown()) })], {
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: t.Optional(PaymentAddressSchema),
  locale: t.Optional(LocaleSchema),
  countryCode: t.ReadonlyOptional(
    t.Union([
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'BE',
        description:
          "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  method: t.Optional(t.Unknown()),
  issuer: t.Optional(
    t.Union([
      t.String({
        example: 'ideal_INGBNL2A',
        description:
          '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  restrictPaymentMethodsToCountry: t.Optional(
    t.Union([
      t.String({
        example: 'NL',
        description:
          "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(MetadataSchema),
  captureMode: t.Optional(CaptureModeSchema),
  captureDelay: t.Optional(
    t.Union([
      t.String({
        pattern: '^\\d+ (hours?|days?)$',
        example: '8 hours',
        description:
          "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      }),
      t.Null(),
    ]),
  ),
  captureBefore: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  applicationFee: t.Optional(
    t.Union([
      t.Object(
        {
          amount: AmountSchema,
          description: t.String({
            maxLength: 255,
            example: 'Platform fee',
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          }),
        },
        {
          description:
            "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
        },
      ),
      t.Null(),
    ]),
  ),
  routing: t.Optional(
    t.Union([
      t.Array(EntityPaymentRouteSchema, {
        description:
          "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      }),
      t.Null(),
    ]),
  ),
  sequenceType: t.Optional(SequenceTypeSchema),
  subscriptionId: t.ReadonlyOptional(t.Union([SubscriptionTokenSchema, t.Null()])),
  mandateId: t.Optional(t.Union([MandateTokenSchema, t.Null()])),
  customerId: t.Optional(CustomerTokenSchema),
  profileId: t.Optional(ProfileTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  orderId: t.ReadonlyOptional(t.Union([OrderTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(PaymentStatusSchema),
  statusReason: t.Optional(StatusReasonSchema),
  isCancelable: t.ReadonlyOptional(
    t.Union([
      t.Boolean({
        example: true,
        description:
          'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.Optional(PaymentDetailsSchema),
  createdAt: t.Optional(CreatedAtSchema),
  authorizedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiresAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiredAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  failedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  storeCredentials: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      writeOnly: true,
    }),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        checkout: t.Optional(UrlSchema),
        mobileAppCheckout: t.Optional(UrlSchema),
        changePaymentState: t.Optional(UrlNullableSchema),
        dashboard: UrlSchema,
        refunds: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        captures: t.Optional(UrlSchema),
        settlement: t.Optional(UrlSchema),
        customer: t.Optional(UrlSchema),
        mandate: t.Optional(UrlSchema),
        subscription: t.Optional(UrlSchema),
        order: t.Optional(UrlSchema),
        terminal: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
        status: t.Optional(UrlSchema),
        payOnline: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const MethodSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('alma'),
      t.Literal('applepay'),
      t.Literal('bacs'),
      t.Literal('bancomatpay'),
      t.Literal('bancontact'),
      t.Literal('banktransfer'),
      t.Literal('belfius'),
      t.Literal('billie'),
      t.Literal('billink'),
      t.Literal('bizum'),
      t.Literal('blik'),
      t.Literal('creditcard'),
      t.Literal('directdebit'),
      t.Literal('eps'),
      t.Literal('giftcard'),
      t.Literal('ideal'),
      t.Literal('in3'),
      t.Literal('kbc'),
      t.Literal('klarna'),
      t.Literal('mbway'),
      t.Literal('mobilepay'),
      t.Literal('multibanco'),
      t.Literal('mybank'),
      t.Literal('paybybank'),
      t.Literal('paypal'),
      t.Literal('paysafecard'),
      t.Literal('pointofsale'),
      t.Literal('przelewy24'),
      t.Literal('riverty'),
      t.Literal('satispay'),
      t.Literal('swish'),
      t.Literal('trustly'),
      t.Literal('twint'),
      t.Literal('vipps'),
      t.Literal('voucher'),
      t.Literal('wero'),
    ],
    { example: 'ideal' },
  ),
  t.Null(),
])

export const PaymentLineTypeResponseSchema = t.UnionEnum(
  [
    'physical',
    'digital',
    'shipping_fee',
    'discount',
    'store_credit',
    'gift_card',
    'surcharge',
    'tip',
  ],
  {
    example: 'physical',
    description:
      'The type of product purchased. For example, a physical or a digital product.\n\nThe `tip` payment line type is not available when creating a payment.',
    default: undefined,
  },
)

export const LineCategoriesResponseSchema = t.UnionEnum(
  ['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume'],
  { example: 'eco', default: undefined },
)

export const PaymentLineItemResponseSchema = t.Object({
  type: t.Optional(PaymentLineTypeResponseSchema),
  description: t.String({
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  quantityUnit: t.Optional(
    t.String({
      example: 'pcs',
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
    }),
  ),
  unitPrice: AmountSchema,
  discountAmount: t.Optional(AmountSchema),
  totalAmount: AmountSchema,
  vatRate: t.Optional(
    t.String({
      example: '21.00',
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
    }),
  ),
  vatAmount: t.Optional(AmountSchema),
  sku: t.Optional(
    t.String({
      maxLength: 64,
      example: '9780241661628',
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
    }),
  ),
  categories: t.Optional(
    t.Array(LineCategoriesResponseSchema, {
      example: ['meal', 'eco'],
      description:
        'An array with the voucher categories, in case of a line eligible for a voucher. See the\n[Integrating Vouchers](https://docs.mollie.com/docs/integrating-vouchers/) guide for more information.',
    }),
  ),
  imageUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to an image of the product sold.',
    }),
  ),
  productUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to the product page in your web shop of the product sold.',
    }),
  ),
})

export const LocaleResponseSchema = t.Union([
  t.Union(
    [
      t.Literal('ca_ES'),
      t.Literal('cs_CZ'),
      t.Literal('da_DK'),
      t.Literal('de_AT'),
      t.Literal('de_CH'),
      t.Literal('de_DE'),
      t.Literal('de_LU'),
      t.Literal('el_GR'),
      t.Literal('en_BE'),
      t.Literal('en_GB'),
      t.Literal('en_NL'),
      t.Literal('en_US'),
      t.Literal('es_ES'),
      t.Literal('fi_FI'),
      t.Literal('fr_BE'),
      t.Literal('fr_FR'),
      t.Literal('fr_LU'),
      t.Literal('hu_HU'),
      t.Literal('is_IS'),
      t.Literal('it_IT'),
      t.Literal('lt_LT'),
      t.Literal('lv_LV'),
      t.Literal('nb_NO'),
      t.Literal('nl_BE'),
      t.Literal('nl_NL'),
      t.Literal('pl_PL'),
      t.Literal('pt_PT'),
      t.Literal('sk_SK'),
      t.Literal('sl_SI'),
      t.Literal('sv_SE'),
      t.Literal('tr_TR'),
      t.Null(),
    ],
    {
      example: 'en_US',
      description: 'Sets the language for customer-facing content and communications.',
    },
  ),
  t.Null(),
])

export const CaptureModeResponseSchema = t.Union([
  t.UnionEnum(['automatic', 'manual'], {
    example: 'manual',
    description:
      'Indicate if the funds should be captured immediately or if you want to [place a hold](https://docs.mollie.com/docs/place-a-hold-for-a-payment#/) \nand capture at a later time.\n\nThis field needs to be set to `manual` for method `riverty`.',
    default: undefined,
  }),
  t.Null(),
])

export const RouteDestinationTypeResponseSchema = t.Literal('organization', {
  example: 'organization',
  description:
    'The type of destination. Currently only the destination type `organization` is supported.',
})

export const EntityPaymentRouteResponseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'route',
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(RouteTokenSchema),
  mode: ModeSchema,
  amount: AmountSchema,
  destination: t.Object(
    { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
    { description: 'The destination of this portion of the payment.' },
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2024-12-12T10:00:00+00:00',
      description:
        'The date and time when the route was created. The date is given in ISO 8601 format.',
      readOnly: true,
    }),
  ),
  releaseDate: t.Optional(
    t.Union([
      t.String({
        example: '2024-12-12',
        description:
          'Optionally, schedule this portion of the payment to be transferred to its destination on a later date. The\ndate must be given in `YYYY-MM-DD` format.\n\nIf no date is given, the funds become available to the connected merchant as soon as the payment succeeds.',
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SequenceTypeResponseSchema = t.UnionEnum(['oneoff', 'first', 'recurring'], {
  example: 'oneoff',
  default: undefined,
})

export const EntityPaymentResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'payment',
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(PaymentTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Chess Board',
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    }),
  ),
  amount: t.Optional(AmountSchema),
  amountRefunded: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountRemaining: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountCaptured: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountChargedBack: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  redirectUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/redirect',
        description:
          'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      }),
      t.Null(),
    ]),
  ),
  cancelUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/cancel',
        description:
          'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      }),
      t.Null(),
    ]),
  ),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/webhooks',
        description:
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      }),
      t.Null(),
    ]),
  ),
  lines: t.Optional(
    t.Union([
      t.Array(
        t.Intersect([
          PaymentLineItemResponseSchema,
          t.Object({ recurring: t.Optional(RecurringLineItemSchema) }),
        ]),
        {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
        },
      ),
      t.Null(),
    ]),
  ),
  billingAddress: t.Optional(
    t.Intersect([PaymentAddressSchema, t.Object({ organizationName: t.Optional(t.Unknown()) })], {
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: t.Optional(PaymentAddressSchema),
  locale: t.Optional(LocaleResponseSchema),
  countryCode: t.ReadonlyOptional(
    t.Union([
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'BE',
        description:
          "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  method: t.Optional(t.Unknown()),
  issuer: t.Optional(
    t.Union([
      t.String({
        example: 'ideal_INGBNL2A',
        description:
          '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  restrictPaymentMethodsToCountry: t.Optional(
    t.Union([
      t.String({
        example: 'NL',
        description:
          "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(MetadataSchema),
  captureMode: t.Optional(CaptureModeResponseSchema),
  captureDelay: t.Optional(
    t.Union([
      t.String({
        pattern: '^\\d+ (hours?|days?)$',
        example: '8 hours',
        description:
          "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      }),
      t.Null(),
    ]),
  ),
  captureBefore: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  applicationFee: t.Optional(
    t.Union([
      t.Object(
        {
          amount: AmountSchema,
          description: t.String({
            maxLength: 255,
            example: 'Platform fee',
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          }),
        },
        {
          description:
            "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
        },
      ),
      t.Null(),
    ]),
  ),
  routing: t.Optional(
    t.Union([
      t.Array(EntityPaymentRouteResponseSchema, {
        description:
          "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      }),
      t.Null(),
    ]),
  ),
  sequenceType: t.Optional(SequenceTypeResponseSchema),
  subscriptionId: t.ReadonlyOptional(t.Union([SubscriptionTokenSchema, t.Null()])),
  mandateId: t.Optional(t.Union([MandateTokenSchema, t.Null()])),
  customerId: t.Optional(CustomerTokenSchema),
  profileId: t.Optional(ProfileTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  orderId: t.ReadonlyOptional(t.Union([OrderTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(PaymentStatusSchema),
  statusReason: t.Optional(StatusReasonSchema),
  isCancelable: t.ReadonlyOptional(
    t.Union([
      t.Boolean({
        example: true,
        description:
          'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.Optional(PaymentDetailsSchema),
  createdAt: t.Optional(CreatedAtSchema),
  authorizedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiresAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiredAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  failedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  storeCredentials: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      writeOnly: true,
    }),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        checkout: t.Optional(UrlSchema),
        mobileAppCheckout: t.Optional(UrlSchema),
        changePaymentState: t.Optional(UrlNullableSchema),
        dashboard: UrlSchema,
        refunds: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        captures: t.Optional(UrlSchema),
        settlement: t.Optional(UrlSchema),
        customer: t.Optional(UrlSchema),
        mandate: t.Optional(UrlSchema),
        subscription: t.Optional(UrlSchema),
        order: t.Optional(UrlSchema),
        terminal: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
        status: t.Optional(UrlSchema),
        payOnline: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const MethodResponseSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('alma'),
      t.Literal('applepay'),
      t.Literal('bacs'),
      t.Literal('bancomatpay'),
      t.Literal('bancontact'),
      t.Literal('banktransfer'),
      t.Literal('belfius'),
      t.Literal('billie'),
      t.Literal('billink'),
      t.Literal('bizum'),
      t.Literal('blik'),
      t.Literal('creditcard'),
      t.Literal('directdebit'),
      t.Literal('eps'),
      t.Literal('giftcard'),
      t.Literal('ideal'),
      t.Literal('in3'),
      t.Literal('kbc'),
      t.Literal('klarna'),
      t.Literal('mbway'),
      t.Literal('mobilepay'),
      t.Literal('multibanco'),
      t.Literal('mybank'),
      t.Literal('paybybank'),
      t.Literal('paypal'),
      t.Literal('paysafecard'),
      t.Literal('pointofsale'),
      t.Literal('przelewy24'),
      t.Literal('riverty'),
      t.Literal('satispay'),
      t.Literal('swish'),
      t.Literal('trustly'),
      t.Literal('twint'),
      t.Literal('vipps'),
      t.Literal('voucher'),
      t.Literal('wero'),
      t.Literal('klarnapaylater'),
      t.Literal('klarnapaynow'),
      t.Literal('klarnasliceit'),
      t.Literal('payconiq'),
    ],
    { example: 'ideal' },
  ),
  t.Null(),
])

export const PaymentResponseSchema = t.Intersect([
  EntityPaymentResponseSchema,
  t.Object({ method: t.Optional(MethodResponseSchema) }),
])

export const SettlementModeSchema = t.Literal('live', {
  example: 'live',
  description:
    'Whether this entity was created in live mode or in test mode. Settlements are always in live mode.',
  readOnly: true,
})

export const SettlementPaymentStatusSchema = t.Literal('paid', {
  example: 'paid',
  description: "The payment's status. Settlement payments always have a status of `paid`.",
  readOnly: true,
})

export const SettlementPaymentResponseSchema = t.Intersect([
  PaymentResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementPaymentStatusSchema),
    settlementAmount: t.ReadonlyOptional(
      t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
    ),
  }),
])

export const CaptureStatusSchema = t.UnionEnum(['pending', 'succeeded', 'failed'], {
  example: 'succeeded',
  description: "The capture's status.",
  default: undefined,
})

export const ShipmentTokenSchema = t.String({
  pattern: '^shp_.+$',
  example: 'shp_5x4xQJDWGNcY3tKGL7X5J',
})

export const EntityCaptureSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'capture',
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CaptureTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Capture for cart #12345',
      description: 'The description of the capture.',
    }),
  ),
  amount: t.Optional(AmountNullableSchema),
  status: t.ReadonlyOptional(CaptureStatusSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  shipmentId: t.ReadonlyOptional(t.Union([ShipmentTokenSchema, t.Null()])),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        shipment: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const CaptureStatusResponseSchema = t.UnionEnum(['pending', 'succeeded', 'failed'], {
  example: 'succeeded',
  description: "The capture's status.",
  default: undefined,
})

export const EntityCaptureResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'capture',
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CaptureTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Capture for cart #12345',
      description: 'The description of the capture.',
    }),
  ),
  amount: t.Optional(AmountNullableSchema),
  status: t.ReadonlyOptional(CaptureStatusResponseSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  shipmentId: t.ReadonlyOptional(t.Union([ShipmentTokenSchema, t.Null()])),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        shipment: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const CaptureResponseSchema = EntityCaptureResponseSchema

export const SettlementCaptureStatusSchema = t.Literal('succeeded', {
  example: 'succeeded',
  description: "The capture's status. Settlement captures always have a status of `succeeded`.",
  readOnly: true,
})

export const SettlementCaptureResponseSchema = t.Intersect([
  CaptureResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementCaptureStatusSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const RefundStatusSchema = t.UnionEnum(
  ['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled'],
  { example: 'queued', default: undefined },
)

export const RefundExternalReferenceTypeSchema = t.Literal('acquirer-reference', {
  example: 'acquirer-reference',
  description: 'Specifies the reference type',
})

export const RefundRoutingReversalsSourceTypeSchema = t.Literal('organization', {
  example: 'organization',
  description: 'The type of source. Currently only the source type `organization` is supported.',
})

export const EntityRefundSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'refund',
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(RefundTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'Refunding a Chess Board',
        description:
          'The description of the refund that may be shown to your customer, depending on the payment method used.',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(AmountSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(RefundStatusSchema),
  createdAt: t.Optional(CreatedAtSchema),
  externalReference: t.ReadonlyOptional(
    t.Object(
      {
        type: t.Optional(RefundExternalReferenceTypeSchema),
        id: t.Optional(
          t.String({
            example: 123456789012345,
            description: 'Unique reference from the payment provider',
          }),
        ),
      },
      { readOnly: true },
    ),
  ),
  reverseRouting: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  routingReversals: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          amount: t.Optional(AmountSchema),
          source: t.Optional(
            t.Object(
              {
                type: t.Optional(RefundRoutingReversalsSourceTypeSchema),
                organizationId: t.Optional(OrganizationTokenSchema),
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
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const RefundStatusResponseSchema = t.UnionEnum(
  ['queued', 'pending', 'processing', 'refunded', 'failed', 'canceled'],
  { example: 'queued', default: undefined },
)

export const RefundExternalReferenceTypeResponseSchema = t.Literal('acquirer-reference', {
  example: 'acquirer-reference',
  description: 'Specifies the reference type',
})

export const RefundRoutingReversalsSourceTypeResponseSchema = t.Literal('organization', {
  example: 'organization',
  description: 'The type of source. Currently only the source type `organization` is supported.',
})

export const EntityRefundResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'refund',
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(RefundTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'Refunding a Chess Board',
        description:
          'The description of the refund that may be shown to your customer, depending on the payment method used.',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(AmountSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(RefundStatusResponseSchema),
  createdAt: t.Optional(CreatedAtSchema),
  externalReference: t.ReadonlyOptional(
    t.Object(
      {
        type: t.Optional(RefundExternalReferenceTypeResponseSchema),
        id: t.Optional(
          t.String({
            example: 123456789012345,
            description: 'Unique reference from the payment provider',
          }),
        ),
      },
      { readOnly: true },
    ),
  ),
  reverseRouting: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  routingReversals: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          amount: t.Optional(AmountSchema),
          source: t.Optional(
            t.Object(
              {
                type: t.Optional(RefundRoutingReversalsSourceTypeResponseSchema),
                organizationId: t.Optional(OrganizationTokenSchema),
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
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const RefundResponseSchema = EntityRefundResponseSchema

export const SettlementRefundStatusSchema = t.UnionEnum(['refunded', 'failed'], {
  example: 'refunded',
  description:
    "The refund's status. Settlement refunds are normally `refunded`, but can be `failed` if the refund\ncould not be processed.",
  readOnly: true,
  default: undefined,
})

export const SettlementRefundResponseSchema = t.Intersect([
  RefundResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementRefundStatusSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const EntityChargebackSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'chargeback',
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(ChargebackTokenSchema),
  amount: AmountSchema,
  reason: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          code: t.String({ example: 'AC01', description: 'Technical code provided by the bank.' }),
          description: t.String({
            example: 'Account identifier incorrect (i.e. invalid IBAN)',
            description: 'A more detailed human-friendly description.',
          }),
        },
        {
          description:
            'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  paymentId: t.Readonly(PaymentTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  createdAt: CreatedAtSchema,
  reversedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-21T09:13:37+00:00',
        description:
          'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SettlementChargebackResponseSchema = t.Intersect([
  EntityChargebackSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const InvoiceStatusSchema = t.UnionEnum(['open', 'paid', 'overdue'], {
  example: 'open',
  description: 'Status of the invoice.',
  default: undefined,
})

export const EntityInvoiceSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'invoice',
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(InvoiceTokenSchema),
  reference: t.Readonly(
    t.String({
      example: '2024.10000',
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      readOnly: true,
    }),
  ),
  vatNumber: t.Readonly(
    t.Union([
      t.String({
        example: 'NL123456789B01',
        description: 'The VAT number to which the invoice was issued to, if applicable.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.Readonly(InvoiceStatusSchema),
  netAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  vatAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  grossAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  lines: t.Readonly(
    t.Array(
      t.Object({
        period: t.String({
          example: '2024-01',
          description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
        }),
        description: t.String({
          example: 'Product #1',
          description: 'Description of the product.',
        }),
        count: t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of products invoiced. For example, the number of payments.',
        }),
        vatPercentage: t.Integer({
          maximum: 9007199254740991,
          example: 21,
          description: 'VAT percentage rate that applies to this product.',
        }),
        amount: AmountSchema,
      }),
      { description: 'The collection of products which make up the invoice.', readOnly: true },
    ),
  ),
  issuedAt: t.Readonly(
    t.String({
      example: '2024-01-15',
      description: 'The invoice date in `YYYY-MM-DD` format.',
      readOnly: true,
    }),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-01-20',
        description:
          'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-01-30',
        description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        pdf: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const PermissionTokenSchema = t.String({ minLength: 1, example: 'payments.read' })

export const EntityPermissionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'permission',
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(PermissionTokenSchema),
  description: t.Readonly(
    t.String({
      example: 'View your payments',
      description: 'A short description of what kind of access the permission enables.',
      readOnly: true,
    }),
  ),
  granted: t.Readonly(
    t.Boolean({
      example: true,
      description: 'Whether this permission is granted to the app by the organization.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const AddressSchema = t.Object({
  streetAndNumber: t.String({
    example: 'Keizersgracht 126',
    description: 'A street and street number.',
  }),
  postalCode: t.String({
    example: '1015 CW',
    description:
      'A postal code. This field may be required if the provided country has a postal code system.',
  }),
  city: t.String({ example: 'Amsterdam' }),
  country: t.String({
    example: 'NL',
    description:
      'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
  }),
})

export const OrganizationVatRegulationSchema = t.Union([
  t.UnionEnum(['dutch', 'british', 'shifted'], {
    example: 'dutch',
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in The United\nKingdom, and shifted VAT for merchants in the European Union.\n\nThe field is not present for merchants residing in other countries.',
    default: undefined,
  }),
  t.Null(),
])

export const EntityOrganizationSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'organization',
      description:
        'Indicates the response contains an organization object. Will always contain the string `organization` for this\nresource type.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(OrganizationTokenSchema),
  name: t.Readonly(
    t.String({
      example: 'My Online Store',
      description: 'The name of the organization.',
      readOnly: true,
    }),
  ),
  email: t.Readonly(
    t.String({
      example: 'example@mail.com',
      description:
        'The email address associated with the organization.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      readOnly: true,
    }),
  ),
  locale: t.Readonly(LocaleResponseSchema),
  address: t.Optional(AddressSchema),
  registrationNumber: t.Optional(
    t.Union([
      t.String({
        example: '12345678',
        description:
          'The registration number of the organization at their local chamber of commerce.',
      }),
      t.Null(),
    ]),
  ),
  vatNumber: t.Optional(
    t.Union([
      t.String({
        example: 'NL123456789B01',
        description:
          'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT numbers are\nverified against the international registry *VIES*.\n\nThe field is not present for merchants residing in other countries.',
      }),
      t.Null(),
    ]),
  ),
  vatRegulation: t.Optional(OrganizationVatRegulationSchema),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        dashboard: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ProfileStatusSchema = t.UnionEnum(['unverified', 'verified', 'blocked'], {
  example: 'unverified',
  description:
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  default: undefined,
})

export const ProfileReviewStatusSchema = t.UnionEnum(['pending', 'rejected'], {
  example: 'pending',
  description: 'The status of the requested changes.',
  default: undefined,
})

export const EntityProfileSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'profile',
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'pfl_QkEhN94Ba',
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      readOnly: true,
    }),
  ),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.String({
      example: 'My website name',
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
    }),
  ),
  website: t.Optional(
    t.String({
      maxLength: 255,
      example: 'https://example.com',
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'test@mollie.com',
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
    }),
  ),
  phone: t.Optional(
    t.String({
      example: '+31208202070',
      description: "The phone number associated with the profile's trade name or brand.",
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 500,
      example: 'My website description',
      description: "The products or services offered by the profile's website or application.",
    }),
  ),
  countriesOfActivity: t.Optional(
    t.Array(t.String(), {
      example: ['NL', 'GB'],
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
    }),
  ),
  businessCategory: t.Optional(
    t.Union([
      t.String({
        example: 'OTHER_MERCHANDISE',
        description:
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(ProfileStatusSchema),
  review: t.ReadonlyOptional(
    t.Object(
      { status: t.Optional(ProfileReviewStatusSchema) },
      {
        example: { status: 'pending' },
        description:
          'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
        readOnly: true,
      },
    ),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        dashboard: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        methods: t.Optional(UrlSchema),
        payments: t.Optional(UrlSchema),
        refunds: t.Optional(UrlSchema),
        checkoutPreviewUrl: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        example: {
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
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const BusinessCategorySchema = t.Union([
  t.String({
    example: 'OTHER_MERCHANDISE',
    description:
      "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
  }),
  t.Null(),
])

export const ProfileStatusResponseSchema = t.UnionEnum(['unverified', 'verified', 'blocked'], {
  example: 'unverified',
  description:
    'The profile status determines whether the profile is able to receive live payments.\n\n* `unverified`: The profile has not been verified yet and can only be used to create test payments.\n* `verified`: The profile has been verified and can be used to create live payments and test payments.\n* `blocked`: The profile is blocked and can no longer be used or changed.',
  default: undefined,
})

export const ProfileReviewStatusResponseSchema = t.UnionEnum(['pending', 'rejected'], {
  example: 'pending',
  description: 'The status of the requested changes.',
  default: undefined,
})

export const EntityProfileResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'profile',
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'pfl_QkEhN94Ba',
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      readOnly: true,
    }),
  ),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.String({
      example: 'My website name',
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
    }),
  ),
  website: t.Optional(
    t.String({
      maxLength: 255,
      example: 'https://example.com',
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'test@mollie.com',
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
    }),
  ),
  phone: t.Optional(
    t.String({
      example: '+31208202070',
      description: "The phone number associated with the profile's trade name or brand.",
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 500,
      example: 'My website description',
      description: "The products or services offered by the profile's website or application.",
    }),
  ),
  countriesOfActivity: t.Optional(
    t.Array(t.String(), {
      example: ['NL', 'GB'],
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
    }),
  ),
  businessCategory: t.Optional(
    t.Union([
      t.String({
        example: 'OTHER_MERCHANDISE',
        description:
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(ProfileStatusResponseSchema),
  review: t.ReadonlyOptional(
    t.Object(
      { status: t.Optional(ProfileReviewStatusResponseSchema) },
      {
        example: { status: 'pending' },
        description:
          'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
        readOnly: true,
      },
    ),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        dashboard: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        methods: t.Optional(UrlSchema),
        payments: t.Optional(UrlSchema),
        refunds: t.Optional(UrlSchema),
        checkoutPreviewUrl: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        example: {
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
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ProfileResponseSchema = t.Intersect([
  EntityProfileResponseSchema,
  t.Object({ businessCategory: BusinessCategorySchema }),
])

export const ProfileRequestSchema = t.Intersect([EntityProfileSchema, t.Object({})])

export const OnboardingStatusSchema = t.UnionEnum(['needs-data', 'in-review', 'completed'], {
  example: 'completed',
  description: "The current status of the organization's onboarding process.",
  default: undefined,
})

export const EntityOnboardingStatusSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'onboarding',
      description:
        'Indicates the response contains an onboarding status object. Will always contain the string `onboarding` for this\nresource type.',
      readOnly: true,
    }),
  ),
  name: t.Readonly(
    t.String({
      example: 'My webshop',
      description: 'The name of the organization.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(OnboardingStatusSchema),
  canReceivePayments: t.Readonly(
    t.Boolean({
      example: true,
      description: 'Whether the organization can receive payments.',
      readOnly: true,
    }),
  ),
  canReceiveSettlements: t.Readonly(
    t.Boolean({
      example: true,
      description:
        'Whether the organization can receive settlements to their external bank account.',
      readOnly: true,
    }),
  ),
  signedUpAt: t.Readonly(
    t.String({
      example: '2023-01-15T13:45:30+00:00',
      description:
        'The sign up date time of the organization in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        dashboard: t.Optional(UrlSchema),
        organization: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const OnboardingVatRegulationSchema = t.Union([
  t.UnionEnum(['dutch', 'british', 'shifted'], {
    example: 'dutch',
    description:
      'Mollie applies Dutch VAT for merchants based in The Netherlands, British VAT for merchants based in\nThe United Kingdom, and shifted VAT for merchants in the European Union.\n\nThe field can be omitted for merchants residing in other countries.',
    default: undefined,
  }),
  t.Null(),
])

export const CapabilityStatusSchema = t.UnionEnum(
  ['unrequested', 'enabled', 'disabled', 'pending'],
  { example: 'pending', default: undefined },
)

export const CapabilityStatusReasonSchema = t.Union([
  t.Union(
    [t.Literal('requirement-past-due'), t.Literal('onboarding-information-needed'), t.Null()],
    { example: 'requirement-past-due' },
  ),
  t.Null(),
])

export const CapabilityRequirementStatusSchema = t.UnionEnum(
  ['currently-due', 'past-due', 'requested'],
  {
    example: 'past-due',
    description:
      'The status of the requirement depends on its due date.\nIf no due date is given, the status will be `requested`.',
    default: undefined,
  },
)

export const EntityCapabilityRequirementSchema = t.Object({
  id: t.String({
    example: 'needs-data',
    description:
      'The name of this requirement, referring to the task to be fulfilled by the organization\nto enable or re-enable the capability. The name is unique among other requirements\nof the same capability. Examples include `needs-data` and `process-first-payment`.',
  }),
  status: CapabilityRequirementStatusSchema,
  dueDate: t.Union([
    t.String({
      example: '2024-01-01T12:00:00+00:00',
      description:
        'Due date until the requirement must be fulfilled, if any. The date is shown in ISO-8601 format.',
    }),
    t.Null(),
  ]),
  _links: t.Object({ dashboard: t.Optional(UrlSchema) }),
})

export const EntityCapabilitySchema = t.Object({
  resource: t.String({
    example: 'capability',
    description: 'Always the word `capability` for this resource type.',
  }),
  name: t.String({
    example: 'payments',
    description: 'A unique name for this capability like `payments` / `settlements`.',
  }),
  status: CapabilityStatusSchema,
  statusReason: CapabilityStatusReasonSchema,
  requirements: t.Array(EntityCapabilityRequirementSchema),
})

export const EntityClientSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'client',
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(OrganizationTokenSchema),
  commission: t.Optional(
    t.Union([
      t.Object(
        {
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The commission count.',
            }),
          ),
        },
        { description: 'The commission object.' },
      ),
      t.Null(),
    ]),
  ),
  organizationCreatedAt: t.ReadonlyOptional(
    t.String({
      example: '2023-01-15T13:45:30+00:00',
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: UrlSchema,
        organization: t.Optional(UrlSchema),
        onboarding: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const EntityClientLinkSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'client-link',
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'cl_vZCnNQsV2UtfXxYifWKWH',
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      readOnly: true,
    }),
  ),
  owner: t.Optional(
    t.Object(
      {
        email: t.String({
          example: 'john@example.org',
          description:
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        }),
        givenName: t.String({
          example: 'John',
          description: 'The given name (first name) of your customer.',
        }),
        familyName: t.String({
          example: 'Doe',
          description: 'The family name (surname) of your customer.',
        }),
        locale: t.Optional(LocaleResponseSchema),
      },
      { description: 'Personal data of your customer.', writeOnly: true },
    ),
  ),
  name: t.Optional(
    t.String({
      example: 'Acme Corporation',
      description: 'Name of the organization.',
      writeOnly: true,
    }),
  ),
  address: t.Optional(
    t.Object(
      {
        streetAndNumber: t.Optional(
          t.Union([
            t.String({
              example: 'Main Street 123',
              description: 'The street name and house number of the organization.',
            }),
            t.Null(),
          ]),
        ),
        postalCode: t.Optional(
          t.Union([
            t.String({
              example: '1234AB',
              description:
                'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
            }),
            t.Null(),
          ]),
        ),
        city: t.Optional(
          t.Union([
            t.String({
              example: 'Amsterdam',
              description:
                'The city of the organization. Required if a street address is provided.',
            }),
            t.Null(),
          ]),
        ),
        country: t.String({
          example: 'NL',
          description:
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        }),
      },
      { description: 'Address of the organization.', writeOnly: true },
    ),
  ),
  registrationNumber: t.Optional(
    t.Union([
      t.String({
        example: 12345678,
        description:
          'The registration number of the organization at their local chamber of commerce.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  vatNumber: t.Optional(
    t.Union([
      t.String({
        example: 'NL123456789B01',
        description:
          'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  legalEntity: t.Optional(
    t.String({
      example: 'nl-bv',
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      writeOnly: true,
    }),
  ),
  registrationOffice: t.Optional(
    t.String({
      example: 'aachen',
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      writeOnly: true,
    }),
  ),
  incorporationDate: t.Optional(
    t.Union([
      t.String({
        example: '2024-12-24',
        description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        clientLink: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ClientLinkRequestSchema = t.Intersect([EntityClientLinkSchema, t.Object({})])

export const EntityClientLinkResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'client-link',
      description:
        'Indicates the response contains a client link object. Will always contain the string `client-link` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'cl_vZCnNQsV2UtfXxYifWKWH',
      description:
        'The identifier uniquely referring to this client link. Example: `cl_vZCnNQsV2UtfXxYifWKWH`.',
      readOnly: true,
    }),
  ),
  owner: t.Optional(
    t.Object(
      {
        email: t.String({
          example: 'john@example.org',
          description:
            'The email address of your customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
        }),
        givenName: t.String({
          example: 'John',
          description: 'The given name (first name) of your customer.',
        }),
        familyName: t.String({
          example: 'Doe',
          description: 'The family name (surname) of your customer.',
        }),
        locale: t.Optional(LocaleResponseSchema),
      },
      { description: 'Personal data of your customer.', writeOnly: true },
    ),
  ),
  name: t.Optional(
    t.String({
      example: 'Acme Corporation',
      description: 'Name of the organization.',
      writeOnly: true,
    }),
  ),
  address: t.Optional(
    t.Object(
      {
        streetAndNumber: t.Optional(
          t.Union([
            t.String({
              example: 'Main Street 123',
              description: 'The street name and house number of the organization.',
            }),
            t.Null(),
          ]),
        ),
        postalCode: t.Optional(
          t.Union([
            t.String({
              example: '1234AB',
              description:
                'The postal code of the organization. Required if a street address is provided and if the country has a postal\ncode system.',
            }),
            t.Null(),
          ]),
        ),
        city: t.Optional(
          t.Union([
            t.String({
              example: 'Amsterdam',
              description:
                'The city of the organization. Required if a street address is provided.',
            }),
            t.Null(),
          ]),
        ),
        country: t.String({
          example: 'NL',
          description:
            'The country of the address in\n[ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
        }),
      },
      { description: 'Address of the organization.', writeOnly: true },
    ),
  ),
  registrationNumber: t.Optional(
    t.Union([
      t.String({
        example: 12345678,
        description:
          'The registration number of the organization at their local chamber of commerce.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  vatNumber: t.Optional(
    t.Union([
      t.String({
        example: 'NL123456789B01',
        description:
          'The VAT number of the organization, if based in the European Union. VAT numbers are verified against the\ninternational registry *VIES*.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  legalEntity: t.Optional(
    t.String({
      example: 'nl-bv',
      description:
        'The legal entity type of the organization, based on its country of origin. Please refer to the\n[legal entity list](common-data-types#legal-entity) for all possible options.',
      writeOnly: true,
    }),
  ),
  registrationOffice: t.Optional(
    t.String({
      example: 'aachen',
      description:
        'The registration office that the organization was registered at. Please refer to the\n[registration office list](common-data-types#registration-office) for all possible options.',
      writeOnly: true,
    }),
  ),
  incorporationDate: t.Optional(
    t.Union([
      t.String({
        example: '2024-12-24',
        description: 'The incorporation date of the organization (format `YYYY-MM-DD`)',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        clientLink: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ClientLinkResponseSchema = t.Intersect([EntityClientLinkResponseSchema, t.Object({})])

export const WebhookEventTypesSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'payment-link.paid',
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    default: undefined,
  },
)

export const WebhookStatusSchema = t.UnionEnum(['enabled', 'blocked', 'disabled', 'deleted'], {
  example: 'enabled',
  description: "The subscription's current status.",
  default: undefined,
})

export const WebhookEventTypesResponseSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'payment-link.paid',
    description:
      "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
    default: undefined,
  },
)

export const EntityWebhookSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'webhook',
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'hook_tNP6fpF9fLJpFWziRcgiH',
      description: 'The identifier uniquely referring to this subscription.',
      readOnly: true,
    }),
  ),
  url: t.String({
    example: 'https://example.com/webhook-endpoint',
    description: "The subscription's events destination.",
  }),
  profileId: t.Readonly(
    t.Union([
      t.String({
        example: 'pfl_YyoaNFjtHc',
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2023-03-15T10:00:00+00:00',
      description: "The subscription's date time of creation.",
      readOnly: true,
    }),
  ),
  name: t.String({ example: 'Profile Updates Webhook', description: "The subscription's name." }),
  eventTypes: t.Array(WebhookEventTypesResponseSchema, {
    example: ['profile.create', 'profile.blocked'],
    description: 'The events types that are subscribed.',
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const OauthTestmodeCreateSchema = t.Boolean({
  example: false,
  description:
    'Whether to create the entity in test mode or live mode.\n\nYou can enable test mode by setting `testmode` to `true`.',
  writeOnly: true,
})

export const CreateWebhookSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'webhook',
      description:
        'Indicates the response contains a webhook subscription object. Will always contain the string `webhook` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'hook_tNP6fpF9fLJpFWziRcgiH',
      description: 'The identifier uniquely referring to this subscription.',
      readOnly: true,
    }),
  ),
  url: t.String({
    example: 'https://example.com/webhook-endpoint',
    description: "The subscription's events destination.",
  }),
  profileId: t.Readonly(
    t.Union([
      t.String({
        example: 'pfl_YyoaNFjtHc',
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2023-01-01T12:00:00+00:00',
      description: "The subscription's date time of creation.",
      readOnly: true,
    }),
  ),
  name: t.String({ example: 'Profile Updates Webhook', description: "The subscription's name." }),
  eventTypes: t.Array(WebhookEventTypesResponseSchema, {
    example: ['sales-invoice.paid, sales-invoice.canceled'],
    description: 'The events types that are subscribed.',
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  webhookSecret: t.String({ example: 'secret', description: "The subscription's secret." }),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const WebhookTokenSchema = t.String({ pattern: '^hook_.+$', example: 'hook_1234567890' })

export const OauthTestmodeSchema = t.Boolean({
  example: false,
  description:
    'You can enable test mode by setting `testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
  writeOnly: true,
})

export const TestmodePatchSchema = t.Boolean({
  example: false,
  description:
    'Whether the entity was created in test mode or live mode. This field does not update the mode of the entity.\n\nMost API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.',
  writeOnly: true,
})

export const WebhookEventTokenSchema = t.String({
  pattern: '^event_.+$',
  example: 'event_1234567890',
})

export const PaymentLinkTokenSchema = t.String({
  pattern: '^pl_.+$',
  example: 'pl_d9fQur83kFdhH8hIhaZfq',
})

export const PaymentLinkMethodSchema = t.UnionEnum(
  [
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
  ],
  { example: 'ideal', default: undefined },
)

export const PaymentLinkMethodsSchema = t.Union([
  t.Array(PaymentLinkMethodSchema, {
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  }),
  t.Null(),
])

export const PaymentLinkSequenceTypeSchema = t.UnionEnum(['oneoff', 'first'], {
  example: 'oneoff',
  default: undefined,
})

export const PaymentLinkMethodResponseSchema = t.UnionEnum(
  [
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
  ],
  { example: 'ideal', default: undefined },
)

export const PaymentLinkMethodsResponseSchema = t.Union([
  t.Array(PaymentLinkMethodResponseSchema, {
    description:
      'An array of payment methods that are allowed to be used for this payment link. When this parameter is\nnot provided or is an empty array, all enabled payment methods will be available.',
  }),
  t.Null(),
])

export const PaymentLinkSequenceTypeResponseSchema = t.UnionEnum(['oneoff', 'first'], {
  example: 'oneoff',
  default: undefined,
})

export const EntityPaymentLinkSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'payment-link',
      description:
        'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(PaymentLinkTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Chess Board',
      description:
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
    }),
  ),
  amount: t.Optional(AmountNullableSchema),
  minimumAmount: t.Optional(AmountNullableSchema),
  archived: t.ReadonlyOptional(
    t.Boolean({
      example: false,
      description:
        'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
      readOnly: true,
    }),
  ),
  redirectUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://webshop.example.org/payment-links/redirect/',
        description:
          'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
      }),
      t.Null(),
    ]),
  ),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://webshop.example.org/payment-links/webhook/',
        description:
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      }),
      t.Null(),
    ]),
  ),
  lines: t.Optional(
    t.Union([
      t.Array(PaymentLineItemResponseSchema, {
        description:
          'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
      }),
      t.Null(),
    ]),
  ),
  billingAddress: t.Optional(PaymentAddressSchema),
  shippingAddress: t.Optional(PaymentAddressSchema),
  profileId: t.Optional(
    t.Union([
      t.String({
        example: 'pfl_QkEhN94Ba',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
      t.Null(),
    ]),
  ),
  reusable: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-12-24T11:00:16+00:00',
        description: 'The date and time the payment link became paid, in ISO 8601 format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiresAt: t.Optional(
    t.Union([
      t.String({
        example: '2025-12-24T11:00:16+00:00',
        description:
          'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
      }),
      t.Null(),
    ]),
  ),
  allowedMethods: t.Optional(PaymentLinkMethodsResponseSchema),
  applicationFee: t.Optional(
    t.Object(
      {
        amount: AmountSchema,
        description: t.String({
          maxLength: 255,
          example: 'Platform fee',
          description:
            'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
        }),
      },
      {
        description:
          "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
      },
    ),
  ),
  sequenceType: t.Optional(PaymentLinkSequenceTypeResponseSchema),
  customerId: t.Optional(
    t.Union([
      t.String({
        example: 'cst_XimFHuaEzd',
        description:
          '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
      }),
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, paymentLink: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const PaymentLinkResponseSchema = EntityPaymentLinkSchema

export const PayoutStatusSchema = t.UnionEnum(
  ['requested', 'initiated', 'processing-at-bank', 'completed', 'failed', 'canceled'],
  {
    example: 'requested',
    description: 'The status of the payout.',
    readOnly: true,
    default: undefined,
  },
)

export const PayoutStatusReasonCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'requested',
    description: "A machine-readable code describing the reason for the payout's current status.",
    readOnly: true,
    default: undefined,
  },
)

export const PayoutStatusReasonSchema = t.Object(
  {
    code: PayoutStatusReasonCodeSchema,
    message: t.String({
      example: 'The payout has been requested.',
      description: 'A human-readable description of the status reason.',
    }),
  },
  { description: "The reason for the payout's current status.", readOnly: true },
)

export const EntityPayoutSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'payout',
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'payout_j8NvRAM2WNZtsykpLEX8J',
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      readOnly: true,
    }),
  ),
  balanceId: t.String({
    example: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  }),
  amount: t.Optional(AmountNullableSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'My payout description',
        description: 'The description that will appear on the bank statement for this payout.',
      }),
      t.Null(),
    ]),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:13:40+00:00',
        description:
          'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  completedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T14:00:00+00:00',
        description:
          'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: null,
        description:
          'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  mode: ModeSchema,
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SalesInvoiceTokenSchema = t.String({
  pattern: '^invoice_.+$',
  example: 'invoice_4Y0eZitmBnQ6IDoMqZQKh',
})

export const SalesInvoiceEInvoiceStatusSchema = t.UnionEnum(['issuing', 'issued', 'failed'], {
  example: 'issuing',
  description:
    'The e-invoice submission status for the invoice, if it was configured to be an e-invoice.',
  readOnly: true,
  default: undefined,
})

export const SalesInvoiceVatSchemeSchema = t.UnionEnum(['standard', 'one-stop-shop'], {
  example: 'standard',
  description:
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  default: undefined,
})

export const SalesInvoiceVatModeSchema = t.UnionEnum(['exclusive', 'inclusive'], {
  example: 'exclusive',
  description:
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  default: undefined,
})

export const SalesInvoicePaymentTermSchema = t.Union([
  t.UnionEnum(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days'], {
    example: '30 days',
    description: 'The payment term to be set on the invoice.',
    default: undefined,
  }),
  t.Null(),
])

export const SalesInvoiceEmailDetailsSchema = t.Union([
  t.Object({
    subject: t.String({
      example: 'Your invoice is available',
      description: 'The subject of the email to be sent.',
    }),
    body: t.String({
      example: 'Please find your invoice enclosed.',
      description:
        'The body of the email to be sent. To add newline characters, you can use `\\n`.',
    }),
  }),
  t.Null(),
])

export const SalesInvoiceRecipientTypeSchema = t.UnionEnum(['consumer', 'business'], {
  example: 'consumer',
  description:
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  default: undefined,
})

export const SalesInvoiceRecipientLocaleSchema = t.UnionEnum(
  ['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE'],
  {
    example: 'nl_NL',
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    default: undefined,
  },
)

export const SalesInvoiceRecipientSchema = t.Union([
  t.Object({
    type: SalesInvoiceRecipientTypeSchema,
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Mrs.',
          description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        }),
        t.Null(),
      ]),
    ),
    givenName: t.Optional(
      t.Union([
        t.String({
          example: 'Jane',
          description:
            'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        }),
        t.Null(),
      ]),
    ),
    familyName: t.Optional(
      t.Union([
        t.String({
          example: 'Doe',
          description:
            'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        }),
        t.Null(),
      ]),
    ),
    organizationName: t.Optional(
      t.Union([
        t.String({
          example: 'Organization Corp.',
          description: 'The trading name of the `business` type recipient.',
        }),
        t.Null(),
      ]),
    ),
    organizationNumber: t.Optional(
      t.Union([
        t.String({
          example: '12345678',
          description:
            'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        }),
        t.Null(),
      ]),
    ),
    vatNumber: t.Optional(
      t.Union([
        t.String({
          example: 'NL123456789B01',
          description:
            'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        }),
        t.Null(),
      ]),
    ),
    email: t.String({
      example: 'example@email.com',
      description:
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    }),
    phone: t.Optional(
      t.Union([
        t.String({ example: '+0123456789', description: 'The phone number of the recipient.' }),
        t.Null(),
      ]),
    ),
    streetAndNumber: t.String({
      example: 'Keizersgracht 126',
      description: 'A street and street number.',
    }),
    streetAdditional: t.Optional(
      t.Union([
        t.String({
          example: '4th floor',
          description: 'Any additional addressing details, for example an apartment number.',
        }),
        t.Null(),
      ]),
    ),
    postalCode: t.String({ example: '5678AB', description: 'A postal code.' }),
    city: t.String({ example: 'Amsterdam', description: "The recipient's city." }),
    region: t.Optional(
      t.Union([
        t.String({ example: 'Noord-Holland', description: "The recipient's region." }),
        t.Null(),
      ]),
    ),
    country: t.String({
      example: 'NL',
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    locale: SalesInvoiceRecipientLocaleSchema,
  }),
  t.Null(),
])

export const SalesInvoiceDiscountTypeSchema = t.UnionEnum(['amount', 'percentage'], {
  example: 'amount',
  description: 'The type of discount.',
  default: undefined,
})

export const SalesInvoiceDiscountSchema = t.Union([
  t.Object({
    type: SalesInvoiceDiscountTypeSchema,
    value: t.String({
      example: '10.00',
      description:
        'A string containing an exact monetary amount in the given currency, or the percentage.',
    }),
  }),
  t.Null(),
])

export const SalesInvoiceLineItemSchema = t.Object({
  description: t.String({
    maxLength: 100,
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  vatRate: t.String({
    example: '21.00',
    description: 'The vat rate to be applied to this line item.',
  }),
  unitPrice: AmountSchema,
  discount: t.Optional(SalesInvoiceDiscountSchema),
})

export const EntitySalesInvoiceSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'sales-invoice',
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(SalesInvoiceTokenSchema),
  mode: t.Optional(ModeSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  invoiceNumber: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'INV-0000001',
        description: 'When issued, an invoice number will be set for the sales invoice.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(
    t.Union([
      t.String({
        example: 'pfl_QkEhN94Ba',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(t.String({ example: 'draft' })),
  eInvoiceStatus: t.Optional(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: t.Optional(SalesInvoiceVatSchemeSchema),
  vatMode: t.Optional(SalesInvoiceVatModeSchema),
  memo: t.Optional(
    t.Union([
      t.String({
        example: 'This is a memo!',
        description:
          'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
        },
      ),
      t.Null(),
    ]),
  ),
  paymentTerm: t.Optional(SalesInvoicePaymentTermSchema),
  paymentDetails: t.Optional(t.Unknown()),
  emailDetails: t.Optional(SalesInvoiceEmailDetailsSchema),
  customerId: t.Optional(
    t.String({
      example: 'cst_8wmqcHMN4U',
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  mandateId: t.Optional(
    t.String({
      example: 'mdt_pWUnw6pkBN',
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  recipientIdentifier: t.Optional(
    t.String({
      example: 'customer-xyz-0123',
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
    }),
  ),
  recipient: t.Optional(SalesInvoiceRecipientSchema),
  lines: t.Optional(
    t.Union([
      t.Array(SalesInvoiceLineItemSchema, {
        description:
          'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      }),
      t.Null(),
    ]),
  ),
  discount: t.Optional(SalesInvoiceDiscountSchema),
  isEInvoice: t.Optional(
    t.Boolean({
      example: false,
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
    }),
  ),
  amountDue: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  subtotalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalVatAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  discountedSubtotalAmount: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  issuedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-03T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-04T10:47:38+00:00',
        description:
          'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-11-01T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        invoicePayment: t.Optional(UrlSchema),
        pdfLink: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
        next: t.Optional(UrlSchema),
        previous: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
        writeOnly: false,
      },
    ),
  ),
})

export const SalesInvoiceStatusResponseSchema = t.UnionEnum(
  [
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
  ],
  { example: 'draft', description: 'The current status of the invoice.', default: undefined },
)

export const SalesInvoicePaymentDetailsSourceSchema = t.UnionEnum(
  ['manual', 'payment-link', 'payment'],
  {
    example: 'payment-link',
    description: 'The way through which the invoice is to be set to paid.',
    default: undefined,
  },
)

export const SalesInvoicePaymentDetailsSchema = t.Object({
  source: SalesInvoicePaymentDetailsSourceSchema,
  sourceReference: t.Optional(
    t.Union([
      t.String({
        example: 'pl_d9fQur83kFdhH8hIhaZfq',
        description:
          'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      }),
      t.Null(),
    ]),
  ),
})

export const SalesInvoiceVatSchemeResponseSchema = t.UnionEnum(['standard', 'one-stop-shop'], {
  example: 'standard',
  description:
    'The VAT scheme to create the invoice for. You must be enrolled with One Stop Shop enabled to use it.',
  default: undefined,
})

export const SalesInvoiceVatModeResponseSchema = t.UnionEnum(['exclusive', 'inclusive'], {
  example: 'exclusive',
  description:
    'The VAT mode to use for VAT calculation. `exclusive` mode means we will apply the relevant VAT on top of the\nprice. `inclusive` means the prices you are providing to us already contain the VAT you want to apply.',
  default: undefined,
})

export const SalesInvoicePaymentTermResponseSchema = t.Union([
  t.UnionEnum(['7 days', '14 days', '30 days', '45 days', '60 days', '90 days', '120 days'], {
    example: '30 days',
    description: 'The payment term to be set on the invoice.',
    default: undefined,
  }),
  t.Null(),
])

export const SalesInvoiceRecipientTypeResponseSchema = t.UnionEnum(['consumer', 'business'], {
  example: 'consumer',
  description:
    'The type of recipient, either `consumer` or `business`. This will determine what further fields are\nrequired on the `recipient` object.',
  default: undefined,
})

export const SalesInvoiceRecipientLocaleResponseSchema = t.UnionEnum(
  ['en_US', 'en_GB', 'nl_NL', 'nl_BE', 'de_DE', 'de_AT', 'de_CH', 'fr_FR', 'fr_BE'],
  {
    example: 'nl_NL',
    description:
      'The locale for the recipient, to be used for translations in PDF generation and payment pages.',
    default: undefined,
  },
)

export const SalesInvoiceRecipientResponseSchema = t.Union([
  t.Object({
    type: SalesInvoiceRecipientTypeResponseSchema,
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Mrs.',
          description: 'The title of the `consumer` type recipient, for example Mr. or Mrs..',
        }),
        t.Null(),
      ]),
    ),
    givenName: t.Optional(
      t.Union([
        t.String({
          example: 'Jane',
          description:
            'The given name (first name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        }),
        t.Null(),
      ]),
    ),
    familyName: t.Optional(
      t.Union([
        t.String({
          example: 'Doe',
          description:
            'The given name (last name) of the `consumer` type recipient should be at least two characters and cannot contain\nonly numbers.',
        }),
        t.Null(),
      ]),
    ),
    organizationName: t.Optional(
      t.Union([
        t.String({
          example: 'Organization Corp.',
          description: 'The trading name of the `business` type recipient.',
        }),
        t.Null(),
      ]),
    ),
    organizationNumber: t.Optional(
      t.Union([
        t.String({
          example: '12345678',
          description:
            'The Chamber of Commerce number of the organization for a `business` type recipient. Either this or `vatNumber`\nhas to be provided.',
        }),
        t.Null(),
      ]),
    ),
    vatNumber: t.Optional(
      t.Union([
        t.String({
          example: 'NL123456789B01',
          description:
            'The VAT number of the organization for a `business` type recipient. Either this or `organizationNumber`\nhas to be provided.',
        }),
        t.Null(),
      ]),
    ),
    email: t.String({
      example: 'example@email.com',
      description:
        'The email address of the recipient.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
    }),
    phone: t.Optional(
      t.Union([
        t.String({ example: '+0123456789', description: 'The phone number of the recipient.' }),
        t.Null(),
      ]),
    ),
    streetAndNumber: t.String({
      example: 'Keizersgracht 126',
      description: 'A street and street number.',
    }),
    streetAdditional: t.Optional(
      t.Union([
        t.String({
          example: '4th floor',
          description: 'Any additional addressing details, for example an apartment number.',
        }),
        t.Null(),
      ]),
    ),
    postalCode: t.String({ example: '5678AB', description: 'A postal code.' }),
    city: t.String({ example: 'Amsterdam', description: "The recipient's city." }),
    region: t.Optional(
      t.Union([
        t.String({ example: 'Noord-Holland', description: "The recipient's region." }),
        t.Null(),
      ]),
    ),
    country: t.String({
      example: 'NL',
      description:
        'A country code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.',
    }),
    locale: SalesInvoiceRecipientLocaleResponseSchema,
  }),
  t.Null(),
])

export const SalesInvoiceDiscountTypeResponseSchema = t.UnionEnum(['amount', 'percentage'], {
  example: 'amount',
  description: 'The type of discount.',
  default: undefined,
})

export const SalesInvoiceDiscountResponseSchema = t.Union([
  t.Object({
    type: SalesInvoiceDiscountTypeResponseSchema,
    value: t.String({
      example: '10.00',
      description:
        'A string containing an exact monetary amount in the given currency, or the percentage.',
    }),
  }),
  t.Null(),
])

export const SalesInvoiceLineItemResponseSchema = t.Object({
  description: t.String({
    maxLength: 100,
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  vatRate: t.String({
    example: '21.00',
    description: 'The vat rate to be applied to this line item.',
  }),
  unitPrice: AmountSchema,
  discount: t.Optional(SalesInvoiceDiscountResponseSchema),
})

export const EntitySalesInvoiceResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'sales-invoice',
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(SalesInvoiceTokenSchema),
  mode: t.Optional(ModeSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  invoiceNumber: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'INV-0000001',
        description: 'When issued, an invoice number will be set for the sales invoice.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(
    t.Union([
      t.String({
        example: 'pfl_QkEhN94Ba',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(t.String({ example: 'draft' })),
  eInvoiceStatus: t.Optional(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: t.Optional(SalesInvoiceVatSchemeResponseSchema),
  vatMode: t.Optional(SalesInvoiceVatModeResponseSchema),
  memo: t.Optional(
    t.Union([
      t.String({
        example: 'This is a memo!',
        description:
          'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
        },
      ),
      t.Null(),
    ]),
  ),
  paymentTerm: t.Optional(SalesInvoicePaymentTermResponseSchema),
  paymentDetails: t.Optional(t.Unknown()),
  emailDetails: t.Optional(SalesInvoiceEmailDetailsSchema),
  customerId: t.Optional(
    t.String({
      example: 'cst_8wmqcHMN4U',
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  mandateId: t.Optional(
    t.String({
      example: 'mdt_pWUnw6pkBN',
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  recipientIdentifier: t.Optional(
    t.String({
      example: 'customer-xyz-0123',
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
    }),
  ),
  recipient: t.Optional(SalesInvoiceRecipientResponseSchema),
  lines: t.Optional(
    t.Union([
      t.Array(SalesInvoiceLineItemResponseSchema, {
        description:
          'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      }),
      t.Null(),
    ]),
  ),
  discount: t.Optional(SalesInvoiceDiscountResponseSchema),
  isEInvoice: t.Optional(
    t.Boolean({
      example: false,
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
    }),
  ),
  amountDue: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  subtotalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalVatAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  discountedSubtotalAmount: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  issuedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-03T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-04T10:47:38+00:00',
        description:
          'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-11-01T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        invoicePayment: t.Optional(UrlSchema),
        pdfLink: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
        next: t.Optional(UrlSchema),
        previous: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
        writeOnly: false,
      },
    ),
  ),
})

export const SalesInvoicePaymentDetailsSourceResponseSchema = t.UnionEnum(
  ['manual', 'payment-link', 'payment'],
  {
    example: 'payment-link',
    description: 'The way through which the invoice is to be set to paid.',
    default: undefined,
  },
)

export const SalesInvoicePaymentDetailsResponseSchema = t.Object({
  source: SalesInvoicePaymentDetailsSourceResponseSchema,
  sourceReference: t.Optional(
    t.Union([
      t.String({
        example: 'pl_d9fQur83kFdhH8hIhaZfq',
        description:
          'A reference to the payment the sales invoice is paid by. Required for `source` values `payment-link` and\n`payment`.',
      }),
      t.Null(),
    ]),
  ),
})

export const SalesInvoiceResponseSchema = t.Intersect([
  EntitySalesInvoiceResponseSchema,
  t.Object({
    status: t.Optional(SalesInvoiceStatusResponseSchema),
    paymentDetails: t.Optional(
      t.Array(SalesInvoicePaymentDetailsResponseSchema, {
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
  }),
])

export const BusinessAccountTransferTokenSchema = t.String({
  pattern: '^batrf_.+$',
  example: 'batrf_87GByBuj4UCcUTEbs6aGJ',
})

export const TransferPartySchema = t.Object(
  {
    fullName: t.String({
      example: 'Jan Jansen',
      description: 'The full name of the account holder.',
    }),
    account: t.Object(
      {
        iban: t.String({
          example: 'NL02ABNA0123456789',
          description: 'The IBAN (International Bank Account Number) of the account holder.',
        }),
      },
      { description: 'The bank account details of the party.' },
    ),
  },
  {
    description:
      "A party involved in the transfer, representing either the debtor (sender) or creditor (recipient).\nContains the party's name and account details.",
  },
)

export const BusinessAccountTransactionTokenSchema = t.String({
  pattern: '^batr_.+$',
  example: 'batr_87GByBuj4UCcUTEbs6aGJ',
})

export const TransferSchemeTypeSchema = t.UnionEnum(['sepa-credit-inst', 'sepa-credit'], {
  example: 'sepa-credit-inst',
  description:
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  default: undefined,
})

export const TransferSchemeSchema = t.Object(
  { type: TransferSchemeTypeSchema },
  { description: 'The scheme, as requested by the client.' },
)

export const CreditDebitIndicatorSchema = t.UnionEnum(['credit', 'debit'], {
  example: 'debit',
  description:
    'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
  readOnly: true,
  default: undefined,
})

export const TransferStatusSchema = t.UnionEnum(
  ['requested', 'initiated', 'pending-review', 'processed', 'failed', 'blocked', 'returned'],
  {
    example: 'initiated',
    description: 'The status of the transfer.',
    readOnly: true,
    default: undefined,
  },
)

export const StatusReasonCodeSchema = t.UnionEnum(['insufficient-funds', 'rejected', 'error'], {
  example: 'insufficient-funds',
  description: "A machine-readable code indicating the reason for the transfer's terminal status.",
  default: undefined,
})

export const StatusReasonCodeResponseSchema = t.UnionEnum(
  ['insufficient-funds', 'rejected', 'error'],
  {
    example: 'insufficient-funds',
    description:
      "A machine-readable code indicating the reason for the transfer's terminal status.",
    default: undefined,
  },
)

export const StatusReason2Schema = t.Union([
  t.Object(
    {
      code: t.Optional(StatusReasonCodeResponseSchema),
      message: t.Optional(
        t.String({
          example: 'The creditor account does not exist.',
          description:
            'Provides further details about failure indicated. This field is only populated if the`code` field is set to `error`.',
        }),
      ),
    },
    {
      description:
        'A human-readable reason explaining the current status of the transfer. Only populated when the transfer has\nreached a terminal status of `failed`, `rejected`, or `blocked`.\n\nThis field is `null` for transfers that have not reached one of these statuses.',
      readOnly: true,
    },
  ),
  t.Null(),
])

export const StatusHistoryEntrySchema = t.Object(
  {
    status: TransferStatusSchema,
    createdAt: CreatedAtSchema,
    statusReason: t.Optional(StatusReason2Schema),
  },
  {
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  },
)

export const EntityTransferSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account-transfer',
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(BusinessAccountTransferTokenSchema),
  mode: t.Optional(ModeSchema),
  debtorIban: t.Optional(
    t.String({
      example: 'NL55MLLE0123456789',
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      writeOnly: true,
    }),
  ),
  debtor: t.ReadonlyOptional(TransferPartySchema),
  creditor: t.Optional(TransferPartySchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.Union([
      t.String({
        pattern: "^(?![:\\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\\s]*[a-zA-Z0-9/\\-?:().,'+_ ]*)?$",
        maxLength: 140,
        example: 'Invoice 12345',
        description:
          "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      }),
      t.Null(),
    ]),
  ),
  businessAccountTransactionId: t.ReadonlyOptional(BusinessAccountTransactionTokenSchema),
  transferScheme: t.Optional(TransferSchemeSchema),
  creditDebitIndicator: t.Optional(CreditDebitIndicatorSchema),
  status: t.Optional(TransferStatusSchema),
  statusHistory: t.ReadonlyOptional(
    t.Array(StatusHistoryEntrySchema, {
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  statusReason: t.Optional(StatusReason2Schema),
  metadata: t.Optional(MetadataSchema),
  testmode: t.Optional(TestmodeCreateSchema),
})

export const TransferSchemeTypeResponseSchema = t.UnionEnum(['sepa-credit-inst', 'sepa-credit'], {
  example: 'sepa-credit-inst',
  description:
    'The transfer scheme to be used for the transfer. The transfer scheme determines the processing time and method of the transfer.',
  default: undefined,
})

export const TransferSchemeResponseSchema = t.Object(
  { type: TransferSchemeTypeResponseSchema },
  { description: 'The scheme, as requested by the client.' },
)

export const StatusHistoryEntryResponseSchema = t.Object(
  {
    status: TransferStatusSchema,
    createdAt: CreatedAtSchema,
    statusReason: t.Optional(StatusReason2Schema),
  },
  {
    description:
      "Represents an entry in the transfer's status history, recording a past status transition.",
  },
)

export const EntityTransferResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account-transfer',
      description:
        'Indicates the response contains a transfer object. Will always contain the string `business-account-transfer`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(BusinessAccountTransferTokenSchema),
  mode: t.Optional(ModeSchema),
  debtorIban: t.Optional(
    t.String({
      example: 'NL55MLLE0123456789',
      description:
        "The IBAN of the debtor's (sender) Mollie account from which to initiate the transfer.",
      writeOnly: true,
    }),
  ),
  debtor: t.ReadonlyOptional(TransferPartySchema),
  creditor: t.Optional(TransferPartySchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.Union([
      t.String({
        pattern: "^(?![:\\-]$)(?!.*(--|::))([a-zA-Z0-9]+[\\s]*[a-zA-Z0-9/\\-?:().,'+_ ]*)?$",
        maxLength: 140,
        example: 'Invoice 12345',
        description:
          "A short description of the transfer. This will appear on the bank statement of both the debtor and creditor.\n\nIt must begin with an alphanumeric character, followed by any combination of letters, numbers, spaces or special characters `/ - ? : ( ) . , ' + _`.\n\nConstraints:\n- Cannot be solely a hyphen (-) or colon (:)\n- Cannot contain consecutive hyphens (--)\n- Cannot contain consecutive colons (::)",
      }),
      t.Null(),
    ]),
  ),
  businessAccountTransactionId: t.ReadonlyOptional(BusinessAccountTransactionTokenSchema),
  transferScheme: t.Optional(TransferSchemeResponseSchema),
  creditDebitIndicator: t.Optional(CreditDebitIndicatorSchema),
  status: t.Optional(TransferStatusSchema),
  statusHistory: t.ReadonlyOptional(
    t.Array(StatusHistoryEntryResponseSchema, {
      description: 'A chronological list of status transitions the transfer has gone through.',
      readOnly: true,
    }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  statusReason: t.Optional(StatusReason2Schema),
  metadata: t.Optional(MetadataSchema),
  testmode: t.Optional(TestmodeCreateSchema),
})

export const TransferResponseSchema = EntityTransferResponseSchema

export const DraftTransferTokenSchema = t.String({
  pattern: '^badrt_.+$',
  example: 'badrt_87GByBuj4UCcUTEbs6aGJ',
})

export const DraftTransferPartySchema = t.Object(
  {
    fullName: t.String({
      maxLength: 70,
      example: 'Jan Jansen',
      description: 'The full name of the account holder.',
    }),
    account: t.Object(
      {
        iban: t.String({
          pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9]+$',
          example: 'NL02ABNA0123456789',
          description: 'The IBAN (International Bank Account Number) of the account holder.',
        }),
      },
      { description: 'The bank account details of the party.' },
    ),
  },
  {
    description:
      "A party involved in the draft transfer, representing either the debtor (sender) or creditor\n(recipient). Contains the party's name and account details.",
  },
)

export const DraftTransferStatusSchema = t.UnionEnum(['pending-review', 'approved', 'declined'], {
  example: 'pending-review',
  description: 'The status of the draft transfer.',
  default: undefined,
})

export const DraftTransferStatusReasonCodeSchema = t.UnionEnum(
  ['deleted-by-creator', 'declined-by-initiator', 'account-closed'],
  {
    example: 'deleted-by-creator',
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    default: undefined,
  },
)

export const DraftTransferStatusReasonCodeResponseSchema = t.UnionEnum(
  ['deleted-by-creator', 'declined-by-initiator', 'account-closed'],
  {
    example: 'deleted-by-creator',
    description:
      "A machine-readable code that indicates the reason for the draft transfer's current status.",
    default: undefined,
  },
)

export const DraftTransferStatusReasonSchema = t.Union([
  t.Object(
    {
      code: DraftTransferStatusReasonCodeResponseSchema,
      message: t.String({
        example: 'The draft transfer has been deleted by the user who created it',
        description:
          "A human-readable explanation of the status reason. For `declined-by-initiator`, this includes the\ninitiator's free-text reason when they provided one.",
      }),
    },
    {
      description:
        "The reason for the draft transfer's current status. `null` unless `status` is `declined`.",
      readOnly: true,
    },
  ),
  t.Null(),
])

export const EntityDraftTransferSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account-draft-transfer',
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(DraftTransferTokenSchema),
  mode: t.Optional(ModeSchema),
  debtorIban: t.Optional(
    t.String({
      pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$',
      example: 'NL55MLLE0123456789',
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      writeOnly: true,
    }),
  ),
  debtor: t.ReadonlyOptional(DraftTransferPartySchema),
  creditor: t.Optional(DraftTransferPartySchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 140,
        example: 'Invoice 12345',
        description:
          'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      }),
      t.Null(),
    ]),
  ),
  scheduledExecutionDate: t.Optional(
    t.Union([
      t.Date({
        example: '2025-03-01',
        description:
          'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(DraftTransferStatusSchema),
  statusReason: t.Optional(DraftTransferStatusReasonSchema),
  createdAt: t.Optional(CreatedAtSchema),
  approvedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  declinedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Object(
          {
            href: t.Optional(
              t.String({
                example:
                  'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
              }),
            ),
            type: t.Optional(t.String({ example: 'application/hal+json' })),
          },
          { description: 'The URL to this draft transfer.' },
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  ),
})

export const DraftTransferStatusResponseSchema = t.UnionEnum(
  ['pending-review', 'approved', 'declined'],
  {
    example: 'pending-review',
    description: 'The status of the draft transfer.',
    default: undefined,
  },
)

export const EntityDraftTransferResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account-draft-transfer',
      description:
        'Indicates the response contains a draft transfer object. Will always contain the string\n`business-account-draft-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(DraftTransferTokenSchema),
  mode: t.Optional(ModeSchema),
  debtorIban: t.Optional(
    t.String({
      pattern: '^[A-Z]{2}[0-9]{2}[A-Z0-9 ]+$',
      example: 'NL55MLLE0123456789',
      description: "The IBAN of the debtor's (sender) Mollie Business Account.",
      writeOnly: true,
    }),
  ),
  debtor: t.ReadonlyOptional(DraftTransferPartySchema),
  creditor: t.Optional(DraftTransferPartySchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 140,
        example: 'Invoice 12345',
        description:
          'A short description of the draft transfer. Once approved, this will appear on the bank statement of both\nthe debtor and creditor.',
      }),
      t.Null(),
    ]),
  ),
  scheduledExecutionDate: t.Optional(
    t.Union([
      t.Date({
        example: '2025-03-01',
        description:
          'The date on which the resulting transfer will be executed, once approved. Defaults to same-day if omitted,\nin [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) date format.',
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(DraftTransferStatusResponseSchema),
  statusReason: t.Optional(DraftTransferStatusReasonSchema),
  createdAt: t.Optional(CreatedAtSchema),
  approvedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was approved, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. `null` unless `status` is `approved`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  declinedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was declined by the initiator, in [ISO\n8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`declined-by-initiator`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  deletedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T12:05:00+00:00',
        description:
          'The date and time the draft transfer was deleted via the [Cancel draft transfer](cancel-draft-transfer)\nendpoint, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` unless `statusReason.code` is\n`deleted-by-creator`.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Object(
          {
            href: t.Optional(
              t.String({
                example:
                  'https://api.mollie.com/v2/business-accounts/draft-transfers/badrt_87GByBuj4UCcUTEbs6aGJ',
              }),
            ),
            type: t.Optional(t.String({ example: 'application/hal+json' })),
          },
          { description: 'The URL to this draft transfer.' },
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  ),
})

export const DraftTransferResponseSchema = EntityDraftTransferResponseSchema

export const BusinessAccountTokenSchema = t.String({
  pattern: '^ba_.+$',
  example: 'ba_nopqrstuvwxyz23456789A',
})

export const AccountDetailsSchema = t.Object(
  {
    accountHolderName: t.String({
      example: 'Mollie B.V.',
      description: 'The name of the account holder.',
    }),
    name: t.Optional(
      t.String({ example: 'Main Checking Account', description: 'A name of the account.' }),
    ),
    currency: t.String({
      example: 'EUR',
      description: 'The currency of the account in ISO 4217 format.',
    }),
    iban: t.String({
      example: 'NL95MLLE1234567890',
      description: 'The IBAN (International Bank Account Number) of the account.',
    }),
    bic: t.Optional(
      t.String({
        example: 'MLLENL2AXXX',
        description: 'The BIC (Bank Identifier Code) of the account.',
      }),
    ),
  },
  {
    description:
      'The account holder details and bank account information for the business account.',
  },
)

export const BalanceSchema = t.Object(
  { total: AmountSchema },
  { description: 'The balance of the business account.' },
)

export const AccountStatusSchema = t.UnionEnum(['active', 'blocked', 'closed'], {
  example: 'active',
  description: 'The status of the business account.',
  readOnly: true,
  default: undefined,
})

export const EntityBusinessAccountSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account',
      description:
        'Indicates the response contains a business account object. Will always contain the string `business-account`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(BusinessAccountTokenSchema),
  accountDetails: t.Optional(AccountDetailsSchema),
  balance: t.Optional(BalanceSchema),
  status: t.Optional(AccountStatusSchema),
  mode: t.Optional(ModeSchema),
  createdAt: t.Optional(CreatedAtSchema),
})

export const BusinessAccountResponseSchema = t.Intersect([
  EntityBusinessAccountSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Object(
        { self: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  }),
])

export const DisputeTokenSchema = t.String({ example: 'dsp_5B8cwPMGnU' })

export const DisputeStatusSchema = t.UnionEnum(
  ['open', 'response-required', 'under-review', 'lost', 'won'],
  {
    example: 'response-required',
    description: 'The current status of the dispute.',
    default: undefined,
  },
)

export const EntityDisputeSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'dispute',
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(DisputeTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: t.Readonly(
    t.Date({
      example: '2026-01-15T10:30:00Z',
      description: 'The timestamp of the latest accepted update to the dispute.',
      readOnly: true,
    }),
  ),
  responseDueBefore: t.Readonly(
    t.Date({
      example: '2024-02-12T12:13:35.0Z',
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  reason: t.Readonly(
    t.Object(
      {
        code: t.ReadonlyOptional(
          t.String({
            example: '4855',
            description: 'The reason code received from the payment method provider.',
            readOnly: true,
          }),
        ),
        description: t.ReadonlyOptional(
          t.String({
            example: 'Goods or services not provided or not as described',
            description: 'A human-readable description of the dispute reason.',
            readOnly: true,
          }),
        ),
      },
      { description: 'Details about the dispute reason.', readOnly: true },
    ),
  ),
  status: t.Readonly(DisputeStatusSchema),
  amount: AmountSchema,
  paymentId: t.Readonly(PaymentTokenSchema),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        payment: t.Optional(UrlSchema),
        defenses: t.Optional(UrlSchema),
        documentation: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const FileTokenSchema = t.String({ example: 'file_1A2B3C4D5E' })

export const FilePurposeSchema = t.Literal('dispute-evidence', {
  example: 'dispute-evidence',
  description: 'The purpose of the file.',
})

export const FileStatusSchema = t.UnionEnum(['pending', 'accepted', 'rejected', 'failed'], {
  example: 'accepted',
  description: 'The current status of the file.',
  default: undefined,
})

export const FilePurposeResponseSchema = t.Literal('dispute-evidence', {
  example: 'dispute-evidence',
  description: 'The purpose of the file.',
})

export const EntityFileSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'file',
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(FileTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: t.Readonly(
    t.String({
      example: '2024-02-12T12:13:35.0Z',
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      readOnly: true,
    }),
  ),
  filename: t.Readonly(
    t.String({
      example: 'shipping-receipt.pdf',
      description: 'The original filename.',
      readOnly: true,
    }),
  ),
  sizeInBytes: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      example: 8429,
      description: 'File size in bytes.',
      readOnly: true,
    }),
  ),
  purpose: t.Readonly(FilePurposeResponseSchema),
  profileId: t.ReadonlyOptional(
    t.String({
      example: 'pfl_5B8cwPMGnU',
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(FileStatusSchema),
  statusReason: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'The file has been accepted as valid evidence.',
        description:
          "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const EntityPayoutResponseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'payout',
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'payout_j8NvRAM2WNZtsykpLEX8J',
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      readOnly: true,
    }),
  ),
  balanceId: t.String({
    example: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  }),
  amount: t.Optional(AmountNullableSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'My payout description',
        description: 'The description that will appear on the bank statement for this payout.',
      }),
      t.Null(),
    ]),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:13:40+00:00',
        description:
          'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  completedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T14:00:00+00:00',
        description:
          'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: null,
        description:
          'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  mode: ModeSchema,
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const EntityWebhookEventSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'event',
      description:
        'Indicates the response contains a webhook event object. Will always contain the string `event` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'event_GvJ8WHrp5isUdRub9CJyH',
      description: 'The identifier uniquely referring to this event.',
      readOnly: true,
    }),
  ),
  type: t.Readonly(WebhookEventTypesResponseSchema),
  entityId: t.Readonly(
    t.String({
      example: 'pl_qng5gbbv8NAZ5gpM5ZYgx',
      description: 'The entity token that triggered the event',
      readOnly: true,
    }),
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2024-06-10T14:23:45+00:00',
      description: "The event's date time of creation.",
      readOnly: true,
    }),
  ),
  _embedded: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          entity: t.Optional(
            t.Union([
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
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema, entity: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ConnectBalanceTransferTokenSchema = t.String({
  pattern: '^cbtr_.+$',
  example: 'cbtr_j8NvRAM2WNZtsykpLEX8J',
})

export const BalanceTransferPartyTypeSchema = t.Literal('organization', {
  example: 'organization',
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
})

export const EntityBalanceTransferPartySchema = t.Object(
  {
    type: BalanceTransferPartyTypeSchema,
    id: OrganizationTokenSchema,
    description: t.String({
      maxLength: 255,
      example: 'Invoice fee',
      description:
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    }),
  },
  { description: 'A party involved in the balance transfer, either the sender or the receiver.' },
)

export const BalanceTransferStatusSchema = t.UnionEnum(['created', 'failed', 'succeeded'], {
  example: 'created',
  description: 'The status of the transfer.',
  readOnly: true,
  default: undefined,
})

export const BalanceTransferStatusReasonSchema = t.UnionEnum(
  [
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ],
  {
    example: 'insufficient_funds',
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    default: undefined,
  },
)

export const BalanceTransferCategorySchema = t.UnionEnum(
  [
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ],
  {
    example: 'invoice_collection',
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    default: undefined,
  },
)

export const EntityBalanceTransferSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'connect-balance-transfer',
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(ConnectBalanceTransferTokenSchema),
  amount: AmountSchema,
  source: EntityBalanceTransferPartySchema,
  destination: EntityBalanceTransferPartySchema,
  description: t.String({
    maxLength: 255,
    example: 'Invoice fee',
    description: 'The transfer description for initiating party.',
  }),
  status: BalanceTransferStatusSchema,
  statusReason: t.Readonly(
    t.Object(
      {
        code: BalanceTransferStatusReasonSchema,
        message: t.String({
          example: 'Insufficient funds in the source balance.',
          description: 'A description of the status reason, localized according to the transfer.',
        }),
      },
      {
        description: 'The reason for the current status of the transfer, if applicable.',
        readOnly: true,
      },
    ),
  ),
  category: t.Optional(BalanceTransferCategorySchema),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { order_id: 12345, customer_id: 9876 },
        description:
          'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      },
    ),
  ),
  createdAt: CreatedAtSchema,
  executedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  testmode: t.Optional(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})

export const ExtraParameterParametersSchema = t.Object({
  applePayPaymentToken: t.Optional(
    t.String({
      example: '{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}',
      description:
        'The [Apple Pay Payment](https://developer.apple.com/documentation/apple_pay_on_the_web/applepaypayment) token\nobject (encoded as JSON) that is part of the result of authorizing a payment request. The token contains the\npayment information needed to authorize the payment.\n\nThe object should be passed encoded in a JSON string. For example:\n`{"paymentData": {"version": "EC_v1", "data": "vK3BbrCbI/...."}}`',
      writeOnly: true,
    }),
  ),
  dueDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-12-08',
        description:
          'The date the bank transfer payment should expire, in `YYYY-MM-DD` format. The minimum date is tomorrow, and the\nmaximum date is 100 days after tomorrow. Sending `null` has the same effect as omitting the field.\n\nAfter you created the payment, you can still update the `dueDate` via [Update payment](update-payment).\n\n<Callout icon="📘" theme="info">\n  If `dueDate` falls out of business days, it will be set to the **next business day** and the payment will\n  expire at 00:00 (on the following business day).\n  Example: `dueDate` is `2025-12-06` (Saturday) -> `dueDate` will be set for `2025-12-08`, `expiresAt`\n  `2025-12-09 00:00`\n</Callout>',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  company: t.Optional(
    t.Object(
      {
        registrationNumber: t.Optional(
          t.String({ example: '12345678', description: "The organization's registration number." }),
        ),
        vatNumber: t.Optional(
          t.String({ example: 'NL123456789B01', description: "The organization's VAT number." }),
        ),
        entityType: t.Optional(
          t.String({ example: 'LLC', description: "The organization's entity type." }),
        ),
      },
      {
        description:
          "Billie is a business-to-business (B2B) payment method. It requires extra information to identify the\norganization that is completing the payment. It is recommended to include these parameters up front for a\nseamless flow. Otherwise, Billie will ask the customer to complete the missing fields during checkout.\n\n* `billingAddress.organizationName`: The organization's name.\n* `registrationNumber` _string_: The organization's registration number.\n* `vatNumber` _string_: The organization's VAT number.\n* `entityType` _string_: The organization's entity type.",
        writeOnly: true,
      },
    ),
  ),
  cardToken: t.Optional(
    t.String({
      example: 'tkn_12345',
      description:
        "When creating credit card payments using Mollie Components, you need to provide the card token you received\nfrom the card component in this field. The token represents the customer's card information needed to complete\nthe payment. **Note:** field only valid for `oneoff` and `first` payments. For recurring payments, the\n`customerId` alone is enough.",
      writeOnly: true,
    }),
  ),
  googlePayPaymentToken: t.Optional(
    t.String({
      example:
        '{"signature": "MEYCIQCv...", "protocolVersion": "ECv2", "signedMessage": "{\\"encryptedMessage\\":\\"...\\",\\"ephemeralPublicKey\\":\\"...\\",\\"tag\\":\\"...\\"}"}',
      description:
        'The Google Pay payment token object (encoded as JSON) returned by the Google Pay SDK after the customer\nauthorizes the payment. The token contains the payment information needed to complete the payment.\n\nThe object should be passed encoded in a JSON string.',
      writeOnly: true,
    }),
  ),
  voucherNumber: t.Optional(
    t.String({ example: '1234567890', description: 'Number of the voucher.', writeOnly: true }),
  ),
  voucherPin: t.Optional(
    t.String({
      example: '1234',
      description:
        'The PIN on the gift card. You can supply this to prefill the PIN, if the card has any.',
      writeOnly: true,
    }),
  ),
  consumerDateOfBirth: t.Optional(
    t.Date({
      example: '2000-01-01',
      description:
        "The customer's date of birth. If not provided via the API, iDeal in3 will ask the customer to provide it\nduring the payment process.",
      writeOnly: true,
    }),
  ),
  extraMerchantData: t.Optional(
    t.Object(
      {},
      {
        description:
          'For some industries, additional purchase information can be sent to Klarna to increase the authorization rate.\nYou can submit your extra data in this field if you have agreed upon this with Klarna. This field should be an\nobject containing any of the allowed keys and sub-objects described at the\n<Anchor label="Klarna Developer Documentation" target="_blank" href="https://docs.klarna.com/acquirer/mollie/api/extra-merchant-data/">Klarna Developer Documentation</Anchor>.\n\nReach out to your account manager at Mollie to enable this feature with Klarna, and to agree on which fields\nyou can send.',
        writeOnly: true,
      },
    ),
  ),
  sessionId: t.Optional(
    t.String({
      example: '...',
      description:
        'The unique ID you have used for the PayPal fraud library. You should include this if you use PayPal for an\non-demand payment.',
      writeOnly: true,
    }),
  ),
  digitalGoods: t.Optional(
    t.Boolean({
      example: true,
      description:
        "Indicate if you are about to deliver digital goods, such as for example a software license. Setting this\nparameter can have consequences for your PayPal Seller Protection. Refer to\n[PayPal's documentation](https://www.paypal.com/us/webapps/mpp/ua/seller-protection) for more information.",
      writeOnly: true,
    }),
  ),
  customerReference: t.Optional(
    t.String({
      example: '1234567890',
      description:
        "Used by paysafecard for customer identification across payments. When you generate a customer reference\nyourself, make sure not to put personal identifiable information or IP addresses in the customer reference\ndirectly.\n\nIf not provided, Mollie will use a hashed version of the customer's IP address.",
      writeOnly: true,
    }),
  ),
  terminalId: t.Optional(
    t.String({
      example: 'term_1234567890',
      description:
        'The ID of the terminal device where you want to initiate the payment on. See also the\n[Terminals API](ref:terminals-api).',
      writeOnly: true,
    }),
  ),
})

export const PaymentRequestSchema = t.Intersect([
  EntityPaymentSchema,
  t.Object({}),
  t.Object({
    method: t.Optional(
      t.Union([MethodSchema, t.Array(MethodSchema)], {
        description:
          "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific\npayment method and your customer will skip the selection screen and is sent directly to the chosen payment\nmethod. The parameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection\nscreen but will only show the methods specified in the array. For example, you can use this functionality\nto only show payment methods from a specific country to your customer `['bancontact', 'belfius']`.",
      }),
    ),
  }),
  ExtraParameterParametersSchema,
])

export const DescriptionSchema = t.String({
  maxLength: 255,
  example: 'Chess Board',
  description:
    'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
})

export const RedirectUrlSchema = t.Union([
  t.String({
    example: 'https://example.org/redirect',
    description:
      'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
  }),
  t.Null(),
])

export const CancelUrlSchema = t.Union([
  t.String({
    example: 'https://example.org/cancel',
    description:
      'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
  }),
  t.Null(),
])

export const WebhookUrlSchema = t.Union([
  t.String({
    example: 'https://example.org/webhooks',
    description:
      "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
  }),
  t.Null(),
])

export const MethodRequestSchema = t.Union([MethodSchema, t.Array(MethodSchema)], {
  description:
    "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
})

export const Locale2Schema = LocaleSchema

export const DueDateSchema = t.Union([
  t.String({
    example: '2025-01-01',
    description:
      'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
    writeOnly: true,
  }),
  t.Null(),
])

export const RestrictPaymentMethodsToCountrySchema = t.Union([
  t.String({
    example: 'NL',
    description:
      "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
  }),
  t.Null(),
])

export const IssuerSchema = t.Union([
  t.String({
    example: 'ideal_INGBNL2A',
    description:
      '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
    writeOnly: true,
  }),
  t.Null(),
])

export const BillingAddressSchema = t.Intersect(
  [PaymentAddressSchema, t.Object({ organizationName: t.Optional(t.Unknown()) })],
  {
    description:
      "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
  },
)

export const ShippingAddressSchema = PaymentAddressSchema

export const ProfileIdSchema = ProfileTokenSchema

export const UnmatchedCreditTransferTokenSchema = t.String({
  pattern: '^uct_.+$',
  example: 'uct_abcDEFghij123456789',
})

export const UnmatchedCreditTransferStatusSchema = t.UnionEnum(
  ['received', 'matched', 'returned', 'expired'],
  { example: 'received', default: undefined },
)

export const EntityUnmatchedCreditTransferSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'unmatched-credit-transfer',
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(UnmatchedCreditTransferTokenSchema),
  profileId: t.Readonly(ProfileTokenSchema),
  amount: AmountSchema,
  source: t.Readonly(
    t.Object(
      {
        format: t.String({
          example: 'iban',
          description: 'The format of the source account. Currently always `iban`.',
        }),
        accountHolderName: t.String({
          example: 'Jan Jansen',
          description: 'The name of the account holder who sent the unmatched credit transfer.',
        }),
        iban: t.String({
          example: 'NL91ABNA0417164300',
          description: "The IBAN of the sender's bank account.",
        }),
        bic: t.String({ example: 'ABNANL2A', description: "The BIC of the sender's bank." }),
      },
      { description: 'Details about the sender of the credit transfer.', readOnly: true },
    ),
  ),
  remittanceInformation: t.Readonly(
    t.Object(
      {
        unstructured: t.Optional(
          t.String({
            example: '',
            description:
              'Unstructured remittance information, such as a free-text payment description.',
          }),
        ),
        references: t.Optional(
          t.Object(
            {
              creditorReference: t.Optional(
                t.Union([
                  t.String({ example: 'RF33678094651239', description: 'The creditor reference.' }),
                  t.Null(),
                ]),
              ),
              endToEndId: t.Optional(
                t.String({ example: 'NOTPROVIDED', description: 'The end-to-end identifier.' }),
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
  ),
  status: UnmatchedCreditTransferStatusSchema,
  createdAt: CreatedAtSchema,
  expiresAt: t.Readonly(
    t.String({
      example: '2024-03-22T09:13:37+00:00',
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  paymentIds: t.ReadonlyOptional(
    t.Array(PaymentTokenSchema, {
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(
          t.Object(
            {
              href: t.Optional(
                t.String({
                  example:
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                }),
              ),
              type: t.Optional(t.String({ example: 'application/hal+json' })),
            },
            { description: 'The URL to this unmatched credit transfer.' },
          ),
        ),
        documentation: t.Optional(
          t.Object(
            {
              href: t.Optional(
                t.String({
                  example: 'https://docs.mollie.com/reference/get-unmatched-credit-transfer',
                }),
              ),
              type: t.Optional(t.String({ example: 'text/html' })),
            },
            { description: 'The URL to the documentation of this endpoint.' },
          ),
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  ),
})

export const UnmatchedCreditTransferMatchRequestSchema = t.Object({
  paymentIds: t.Array(PaymentTokenSchema, {
    description: 'The IDs of the payments to match against the unmatched credit transfer.',
  }),
})

export const UnmatchedCreditTransferActionTokenSchema = t.String({
  pattern: '^uct-act_.+$',
  example: 'uct-act_xyz789',
})

export const UnmatchedCreditTransferActionTypeSchema = t.UnionEnum(['match', 'return'], {
  default: undefined,
})

export const UnmatchedCreditTransferActionStatusSchema = t.Literal('pending')

export const EntityUnmatchedCreditTransferActionSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'unmatched-credit-transfer-action',
      description: 'The resource type of the object.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(UnmatchedCreditTransferActionTokenSchema),
  unmatchedCreditTransferId: t.ReadonlyOptional(UnmatchedCreditTransferTokenSchema),
  action: t.ReadonlyOptional(UnmatchedCreditTransferActionTypeSchema),
  status: t.ReadonlyOptional(UnmatchedCreditTransferActionStatusSchema),
  createdAt: t.Optional(CreatedAtSchema),
  details: t.ReadonlyOptional(
    t.Object(
      {
        paymentIds: t.Optional(
          t.Array(PaymentTokenSchema, {
            description: 'The IDs of the payments matched to the unmatched credit transfer.',
          }),
        ),
      },
      { description: 'Additional details about the action.', readOnly: true },
    ),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(
          t.Object(
            {
              href: t.Optional(
                t.String({
                  example:
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789/match',
                }),
              ),
              type: t.Optional(t.String({ example: 'application/hal+json' })),
            },
            { description: 'The URL to this action.' },
          ),
        ),
        documentation: t.Optional(
          t.Object(
            {
              href: t.Optional(
                t.String({
                  example: 'https://docs.mollie.com/reference/match-unmatched-credit-transfer',
                }),
              ),
              type: t.Optional(t.String({ example: 'text/html' })),
            },
            { description: 'The URL to the documentation of this endpoint.' },
          ),
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  ),
})

export const UnmatchedCreditTransferActionResponseSchema = t.Intersect([
  EntityUnmatchedCreditTransferActionSchema,
  t.Object({}),
])

export const SessionTokenSchema = t.String({
  pattern: '^sess_.+$',
  example: 'sess_82jFYDTrLcCQV68NLDvMJ',
})

export const SessionStatusSchema = t.UnionEnum(['open', 'completed', 'expired'], {
  example: 'open',
  description: "The Checkout Session's status.",
  readOnly: true,
  default: undefined,
})

export const SessionLineItemSchema = t.Object({
  type: t.Optional(PaymentLineTypeResponseSchema),
  description: t.String({
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  quantityUnit: t.Optional(
    t.String({
      example: 'pcs',
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
    }),
  ),
  unitPrice: AmountSchema,
  discountAmount: t.Optional(AmountSchema),
  totalAmount: AmountSchema,
  vatRate: t.Optional(
    t.String({
      example: '21.00',
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
    }),
  ),
  vatAmount: t.Optional(AmountSchema),
  sku: t.Optional(
    t.String({
      maxLength: 64,
      example: '9780241661628',
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
    }),
  ),
  imageUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to an image of the product sold.',
    }),
  ),
  productUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to the product page in your web shop of the product sold.',
    }),
  ),
})

export const SessionRequiredCustomerDetailsSchema = t.UnionEnum(
  ['email', 'billing-address', 'shipping-address'],
  {
    example: 'billing-address',
    description: 'Customer details that should be collected during checkout.',
    default: undefined,
  },
)

export const SessionSequenceTypeSchema = t.UnionEnum(['oneoff', 'first'], {
  example: 'oneoff',
  default: undefined,
})

export const EntitySessionSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'session',
      description: 'The resource type of the object.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(SessionTokenSchema),
  mode: t.Optional(ModeSchema),
  clientAccessToken: t.ReadonlyOptional(
    t.String({
      example: 'ewogICJzZXNzaW9uVG9rZW4i...',
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(SessionStatusSchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      example: 'Order #12345',
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
    }),
  ),
  lines: t.Optional(
    t.Array(SessionLineItemSchema, {
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    }),
  ),
  redirectUrl: t.Optional(
    t.String({
      example: 'https://example.org/redirect',
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
    }),
  ),
  requiredCustomerDetails: t.Optional(
    t.Array(SessionRequiredCustomerDetailsSchema, {
      uniqueItems: true,
      description:
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    }),
  ),
  billingAddress: t.Optional(PaymentAddressSchema),
  shippingAddress: t.Optional(PaymentAddressSchema),
  shipping: t.Optional(
    t.Union([t.Unknown(), t.Unknown()], {
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    }),
  ),
  customerId: t.Optional(CustomerTokenSchema),
  sequenceType: t.Optional(SessionSequenceTypeSchema),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      },
    ),
  ),
  payment: t.Optional(
    t.Object({
      webhookUrl: t.Optional(
        t.String({
          example: 'https://example.org/webhook',
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
        }),
      ),
    }),
  ),
  profileId: t.Optional(ProfileTokenSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  createdAt: t.Optional(CreatedAtSchema),
  expiredAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T10:13:37+00:00',
        description:
          'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  completedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T11:13:37+00:00',
        description:
          'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SessionRequestSchema = t.Intersect([EntitySessionSchema, t.Object({})])

export const SessionLineItemResponseSchema = t.Object({
  type: t.Optional(PaymentLineTypeResponseSchema),
  description: t.String({
    example: 'LEGO 4440 Forest Police Station',
    description: 'A description of the line item. For example *LEGO 4440 Forest Police Station*.',
  }),
  quantity: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    example: 1,
    description: 'The number of items.',
  }),
  quantityUnit: t.Optional(
    t.String({
      example: 'pcs',
      description: 'The unit for the quantity. For example *pcs*, *kg*, or *cm*.',
    }),
  ),
  unitPrice: AmountSchema,
  discountAmount: t.Optional(AmountSchema),
  totalAmount: AmountSchema,
  vatRate: t.Optional(
    t.String({
      example: '21.00',
      description:
        'The VAT rate applied to the line, for example `21.00` for 21%. The vatRate should be passed as a string and\nnot as a float, to ensure the correct number of decimals are passed.',
    }),
  ),
  vatAmount: t.Optional(AmountSchema),
  sku: t.Optional(
    t.String({
      maxLength: 64,
      example: '9780241661628',
      description: 'The SKU, EAN, ISBN or UPC of the product sold.',
    }),
  ),
  imageUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to an image of the product sold.',
    }),
  ),
  productUrl: t.Optional(
    t.String({
      example: 'https://...',
      description: 'A link pointing to the product page in your web shop of the product sold.',
    }),
  ),
})

export const SessionRequiredCustomerDetailsResponseSchema = t.UnionEnum(
  ['email', 'billing-address', 'shipping-address'],
  {
    example: 'billing-address',
    description: 'Customer details that should be collected during checkout.',
    default: undefined,
  },
)

export const SessionSequenceTypeResponseSchema = t.UnionEnum(['oneoff', 'first'], {
  example: 'oneoff',
  default: undefined,
})

export const EntitySessionResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'session',
      description: 'The resource type of the object.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(SessionTokenSchema),
  mode: t.Optional(ModeSchema),
  clientAccessToken: t.ReadonlyOptional(
    t.String({
      example: 'ewogICJzZXNzaW9uVG9rZW4i...',
      description:
        'The client access token for the Checkout Session. Use the client access token to initialize Mollie Components.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(SessionStatusSchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      example: 'Order #12345',
      description:
        'A user-friendly description of the Checkout Session that may be shown to the customer during the checkout process.\n\nAny payment created for the Checkout Session will use the same description.',
    }),
  ),
  lines: t.Optional(
    t.Array(SessionLineItemResponseSchema, {
      description:
        "List of items the customer will pay for in this Checkout Session. The sum of all line items must equal the\nCheckout Session's amount.\n\nAll lines must have the same currency as the Checkout Session.",
    }),
  ),
  redirectUrl: t.Optional(
    t.String({
      example: 'https://example.org/redirect',
      description:
        'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.',
    }),
  ),
  requiredCustomerDetails: t.Optional(
    t.Array(SessionRequiredCustomerDetailsResponseSchema, {
      uniqueItems: true,
      description:
        "> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nDeclare which customer details should be collected during checkout. Mollie can collect these details for you\nwith the Express Component and returns them on the Checkout Session's and payment's `billingAddress` and\n`shippingAddress`.",
    }),
  ),
  billingAddress: t.Optional(PaymentAddressSchema),
  shippingAddress: t.Optional(PaymentAddressSchema),
  shipping: t.Optional(
    t.Union([t.Unknown(), t.Unknown()], {
      description:
        '> 🚧 Private beta\n>\n> This property is currently in private beta, and the final specification may still change.\n\nShipping information for the Checkout Session. Provide either `options` or `callbackUrl`, not both.\n\nThe `lines` of the Checkout Session must not contain a line with type `shipping_fee`. When `shipping` is set,\n`requiredCustomerDetails` must contain `shipping-address`.',
    }),
  ),
  customerId: t.Optional(CustomerTokenSchema),
  sequenceType: t.Optional(SessionSequenceTypeResponseSchema),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'Provide any data you like in a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.\n\nAny payment created for the Checkout Session will use the same metadata.',
      },
    ),
  ),
  payment: t.Optional(
    t.Object({
      webhookUrl: t.Optional(
        t.String({
          example: 'https://example.org/webhook',
          description:
            'The webhook URL where we will send payment status updates to.\n\nThis URL will be automatically set as the webhook URL for all payments created for this Checkout Session.',
        }),
      ),
    }),
  ),
  profileId: t.Optional(ProfileTokenSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  createdAt: t.Optional(CreatedAtSchema),
  expiredAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T10:13:37+00:00',
        description:
          'The date and time the Checkout Session expired, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nOmitted if the Checkout Session has not expired.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  completedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T11:13:37+00:00',
        description:
          'The date and time the Checkout Session was completed, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat. Omitted if the Checkout Session has not been completed.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SessionResponseSchema = t.Intersect([EntitySessionResponseSchema, t.Object({})])

export const MethodResourceParameterSchema = t.UnionEnum(['payments', 'orders'], {
  example: 'payments',
  default: undefined,
})

export const MethodIncludeWalletsParameterSchema = t.UnionEnum(['applepay', 'googlepay'], {
  example: 'applepay',
  default: undefined,
})

export const MethodIdSchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'ideal',
      description:
        "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
      default: undefined,
    },
  ),
  t.Null(),
])

export const MethodStatusSchema = t.Union([
  t.Union(
    [
      t.Literal('activated'),
      t.Literal('pending-boarding'),
      t.Literal('pending-review'),
      t.Literal('pending-external'),
      t.Literal('rejected'),
      t.Null(),
    ],
    {
      example: 'activated',
      description: "The payment method's activation status for this profile.",
    },
  ),
  t.Null(),
])

export const EntityMethodSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'method',
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(MethodIdSchema),
  description: t.Readonly(
    t.String({
      example: 'iDeal',
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      readOnly: true,
    }),
  ),
  minimumAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  maximumAmount: t.Readonly(AmountNullableSchema),
  image: t.Readonly(
    t.Object(
      {
        size1x: t.String({
          example: 'https://...',
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
        }),
        size2x: t.String({
          example: 'https://...',
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
        }),
        svg: t.String({
          example: 'https://...',
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        }),
      },
      { description: 'URLs of images representing the payment method.', readOnly: true },
    ),
  ),
  status: MethodStatusSchema,
  issuers: t.Optional(
    t.Array(
      t.Object(
        {
          resource: t.String({ example: 'issuer' }),
          id: t.String({ example: 'ideal_ABNANL2A' }),
          name: t.String({ example: 'ING Bank', description: 'The full name of the issuer.' }),
          image: t.Object(
            {
              size1x: t.Optional(
                t.String({
                  example: 'https://...',
                  description: 'The URL pointing to an icon of 32 by 24 pixels.',
                }),
              ),
              size2x: t.Optional(
                t.String({
                  example: 'https://...',
                  description: 'The URL pointing to an icon of 64 by 48 pixels.',
                }),
              ),
              svg: t.Optional(
                t.String({
                  example: 'https://...',
                  description:
                    'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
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
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const EntityMethodAllSchema = t.Intersect([
  EntityMethodSchema,
  t.Object({
    pricing: t.ReadonlyOptional(
      t.Array(
        t.Object({
          description: t.String({
            example: 'The Netherlands',
            description:
              'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
          }),
          fixed: AmountSchema,
          variable: t.String({
            example: 0,
            description: 'The variable price charged per payment, as a percentage string.',
          }),
          feeRegion: t.Optional(
            t.Union([
              t.String({
                example: 'other',
                description:
                  'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              }),
              t.Null(),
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
])

export const EntityMethodGetSchema = t.Intersect([
  EntityMethodSchema,
  t.Object({ id: t.ReadonlyOptional(MethodIdSchema) }),
])

export const MethodIdWithIssuerSchema = t.UnionEnum(['voucher', 'giftcard'], {
  example: 'voucher',
  default: undefined,
})

export const MethodIssuerStatusSchema = t.UnionEnum(['activated', 'pending-issuer'], {
  example: 'activated',
  description:
    'The status of the issuer.\nIf the status is `pending-issuer`, an additional action from your side may be required with the issuer.',
  default: undefined,
})

export const GiftcardSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'issuer',
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'festivalcadeau',
      description: 'The unique identifier of the payment method issuer.',
      readOnly: true,
    }),
  ),
  description: t.Readonly(
    t.String({
      example: 'FestivalCadeau Giftcard',
      description: 'The full name of the payment method issuer.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(MethodIssuerStatusSchema),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const VoucherSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'issuer',
      description:
        'Indicates the response contains a payment method issuer object. Will always contain the string `issuer` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'edenred-belgium-eco',
      description: 'The unique identifier of the payment method issuer.',
      readOnly: true,
    }),
  ),
  name: t.Readonly(
    t.String({
      example: 'Edenred Eco',
      description: 'The full name of the payment method issuer.',
      readOnly: true,
    }),
  ),
  image: t.Readonly(
    t.Object(
      {
        size1x: t.Optional(
          t.String({
            example: 'https://...',
            description: 'The URL pointing to an icon of 32 by 24 pixels.',
          }),
        ),
        size2x: t.Optional(
          t.String({
            example: 'https://...',
            description: 'The URL pointing to an icon of 64 by 48 pixels.',
          }),
        ),
        svg: t.Optional(
          t.String({
            example: 'https://...',
            description:
              'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
          }),
        ),
      },
      { description: 'URLs of images representing the payment method issuer.', readOnly: true },
    ),
  ),
  status: t.Readonly(MethodIssuerStatusSchema),
  contractor: t.Readonly(
    t.Object(
      {
        id: t.Optional(t.String({ example: 'Apetiz' })),
        name: t.Optional(t.String({ example: 'Apetiz' })),
        contractId: t.Optional(t.String({ example: 'someContractId' })),
      },
      {
        description: 'Information regarding the *contractor*. Only relevant for `voucher` issuers.',
        readOnly: true,
      },
    ),
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const RefundRequestSchema = t.Intersect([EntityRefundSchema, t.Object({})])

export const EntitySession2Schema = t.Object({})

export const TestmodeSchema = t.Union([
  t.Boolean({
    example: false,
    description:
      'Most API credentials are specifically created for either live mode or test mode, in which case this parameter must\nnot be sent. For organization-level credentials such as OAuth access tokens, you can enable test mode by setting\n`testmode` to `true`.\n\nTest entities cannot be retrieved when the endpoint is set to live mode, and vice versa.',
    writeOnly: true,
  }),
  t.Null(),
])

export const TerminalTokenSchema = t.String({
  pattern: '^term_.+$',
  example: 'term_vytxeTZskVKR7C7WgdSP3d',
})

export const TerminalStatusSchema = t.UnionEnum(['pending', 'active', 'inactive'], {
  example: 'active',
  description: 'The status of the terminal.',
  default: undefined,
})

export const TerminalBrandSchema = t.Union([
  t.Union([t.Literal('PAX'), t.Literal('Tap'), t.Null()], {
    example: 'PAX',
    description: 'The brand of the terminal.',
  }),
  t.Null(),
])

export const TerminalModelSchema = t.Union([
  t.Union(
    [
      t.Literal('A35'),
      t.Literal('A77'),
      t.Literal('A920'),
      t.Literal('A920Pro'),
      t.Literal('IM30'),
      t.Literal('Tap'),
      t.Null(),
    ],
    {
      example: 'A920',
      description:
        "The model of the terminal. For example for a PAX A920, this field's value will be `A920`.",
    },
  ),
  t.Null(),
])

export const EntityTerminalSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'terminal',
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(TerminalTokenSchema),
  mode: ModeSchema,
  description: t.String({
    maxLength: 255,
    example: 'Main Terminal',
    description:
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
  }),
  status: t.Readonly(TerminalStatusSchema),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: t.Union([
    t.String({
      example: '1234567890',
      description:
        'The serial number of the terminal. The serial number is provided at terminal creation time.',
    }),
    t.Null(),
  ]),
  currency: t.String({
    example: 'EUR',
    description:
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
  }),
  profileId: ProfileTokenSchema,
  createdAt: CreatedAtSchema,
  updatedAt: t.String({
    example: '2025-03-20T09:13:37+00:00',
    description:
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  }),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const TerminalPairingCodeTokenSchema = t.String({ example: 'termpc_R7gX5Ea9bC4DkFj3G' })

export const PairingCodeStatusSchema = t.UnionEnum(['active', 'expired', 'revoked'], {
  example: 'active',
  description: 'The status of the pairing code.',
  default: undefined,
})

export const EntityPairingCodeSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'terminal-pairing-code',
      description:
        'Indicates the response contains a terminal pairing code object. Will always contain the string\n`terminal-pairing-code` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(TerminalPairingCodeTokenSchema),
  mode: ModeSchema,
  code: t.Readonly(
    t.String({
      example: '20eb5ca1f78b48ae9e2b',
      description:
        'The human-readable pairing code to be entered on the terminal. This code is multi-use and will expire after the\ntime indicated in `expiresAt`.',
      readOnly: true,
    }),
  ),
  profileId: t.String({
    example: 'pfl_jA9bC4DkFj3G',
    description: 'The ID of the profile the terminal is being paired with.',
  }),
  status: t.Readonly(PairingCodeStatusSchema),
  details: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          qrCode: t.ReadonlyOptional(
            t.Union([
              t.Object(
                {
                  height: t.Optional(t.Number({ example: 256 })),
                  width: t.Optional(t.Number({ example: 256 })),
                  src: t.Optional(
                    t.String({ example: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4w...' }),
                  ),
                },
                { description: 'The QR code representation of the pairing code.', readOnly: true },
              ),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'Additional pairing code data, present only when requested via the `include` parameter.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  expiresAt: t.Readonly(
    t.String({
      example: '2025-12-10T10:15:00+00:00',
      description:
        'The date and time the pairing code expires, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Pairing\ncodes expire 90 days after creation. After this time, the code can no longer be used to pair a terminal.',
      readOnly: true,
    }),
  ),
  revokedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-12-10T10:03:23+00:00',
        description:
          'The date and time the pairing code was revoked, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the code has not been revoked.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: CreatedAtSchema,
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, profile: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ResourceSchema = t.String({
  example: 'dispute',
  description:
    'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
  readOnly: true,
})

export const IdSchema = DisputeTokenSchema

export const UpdatedAtSchema = t.Date({
  example: '2026-01-15T10:30:00Z',
  description: 'The timestamp of the latest accepted update to the dispute.',
  readOnly: true,
})

export const ResponseDueBeforeSchema = t.Date({
  example: '2024-02-12T12:13:35.0Z',
  description:
    'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
  readOnly: true,
})

export const ReasonSchema = t.Object(
  {
    code: t.ReadonlyOptional(
      t.String({
        example: '4855',
        description: 'The reason code received from the payment method provider.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({
        example: 'Goods or services not provided or not as described',
        description: 'A human-readable description of the dispute reason.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details about the dispute reason.', readOnly: true },
)

export const StatusSchema = DisputeStatusSchema

export const PaymentIdSchema = PaymentTokenSchema

export const DisputeResolutionTokenSchema = t.String({ example: 'dspr_5B8cwPMGnU6qLbRvo7qEZo' })

export const ResolutionTypeSchema = t.Literal('loss-accepted', {
  example: 'loss-accepted',
  description: 'The type of resolution applied to the dispute.',
})

export const ResolutionOutcomeSchema = t.UnionEnum(['WON', 'LOST'], {
  example: 'LOST',
  description: 'The canonical outcome of the resolution.',
  default: undefined,
})

export const ResolutionTypeResponseSchema = t.Literal('loss-accepted', {
  example: 'loss-accepted',
  description: 'The type of resolution applied to the dispute.',
})

export const EntityDisputeResolutionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'dispute-resolution',
      description:
        'Indicates the response contains a dispute resolution object. Will always contain the string `dispute-resolution`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(DisputeResolutionTokenSchema),
  type: t.Readonly(ResolutionTypeResponseSchema),
  outcome: t.ReadonlyOptional(ResolutionOutcomeSchema),
  outcomeDetails: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'The dispute was resolved in favor of the merchant.',
        description: 'Additional outcome details from the payment provider or card scheme.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: CreatedAtSchema,
})

export const LinksSchema = t.Object(
  {
    self: t.Optional(UrlSchema),
    payment: t.Optional(UrlSchema),
    defenses: t.Optional(UrlSchema),
    documentation: t.Optional(UrlSchema),
  },
  {
    description:
      'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
    readOnly: true,
  },
)

export const EntityDisputeEmbeddedSchema = t.Object({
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
  _embedded: t.ReadonlyOptional(
    t.Object(
      {
        evidence: t.Optional(
          t.Array(
            t.Object({
              resource: t.Readonly(
                t.String({
                  example: 'evidence',
                  description:
                    'Indicates the item is an evidence object. Will always contain the string `evidence`.',
                  readOnly: true,
                }),
              ),
              type: t.String({ example: 'file', description: 'Evidence item type.' }),
              id: t.Readonly(
                t.String({
                  example: 'dspe_abc123',
                  description: 'The identifier uniquely referring to this evidence item.',
                  readOnly: true,
                }),
              ),
              fileId: t.Readonly(FileTokenSchema),
              description: t.ReadonlyOptional(
                t.Union([
                  t.String({
                    example: 'Screenshot of the delivery confirmation',
                    description: 'A description supplied by the customer or payment provider.',
                    readOnly: true,
                  }),
                  t.Null(),
                ]),
              ),
              _links: t.Object({
                download: t.Object({
                  href: t.Readonly(
                    t.String({
                      example:
                        'https://api.mollie.com/v2/disputes/dsp_5B8cwPMGnU6qLbRvo7qEZo/evidence-downloads/abcde12345',
                      readOnly: true,
                    }),
                  ),
                  type: t.Readonly(t.String({ example: 'application/pdf', readOnly: true })),
                  expiresAt: t.Readonly(
                    t.Date({ example: '2026-01-15T10:40:00Z', readOnly: true }),
                  ),
                }),
              }),
            }),
            {
              description:
                'Evidence files submitted by the customer or supplied by the payment method provider.\n\nEvery file download link is single-use and expires 10 minutes after this response was generated. Fetch the\ndispute again with `embed=evidence` to get fresh links.',
            },
          ),
        ),
        resolution: t.Optional(t.Intersect([EntityDisputeResolutionSchema, t.Unknown()])),
      },
      {
        description:
          'An object with the embedded resources you requested via the `embed` query string parameter. Only present\nwhen the `embed` parameter was used.',
        readOnly: true,
      },
    ),
  ),
  _links: LinksSchema,
})

export const DisputeSortResponseDueBeforeSchema = t.Union([
  t.Union([t.Literal('desc'), t.Null()], {
    example: 'desc',
    description: 'Sort direction for disputes ordered by response deadline.',
  }),
  t.Null(),
])

export const DisputeSortUpdatedAtSchema = t.Union([
  t.Union([t.Literal('asc'), t.Null()], {
    example: 'asc',
    description: 'Sort direction for disputes ordered by their latest update.',
  }),
  t.Null(),
])

export const DisputeEmbedSchema = t.Union([
  t.Union([t.Literal('evidence'), t.Literal('resolution'), t.Null()], {
    example: 'evidence',
    description: 'Related resources to include in the dispute response.',
  }),
  t.Null(),
])

export const DisputeDefenseTokenSchema = t.String({ example: 'dspd_5B8cwPMGnU6qLbRvo7qEZo' })

export const DefenseSubmitterSchema = t.UnionEnum(['customer', 'payment-method', 'me'], {
  example: 'me',
  description: 'Indicates who submitted the dispute defense.',
  default: undefined,
})

export const DefenseStatusSchema = t.UnionEnum(['pending', 'submitted', 'completed'], {
  example: 'pending',
  description: 'The processing state of the defense submission.',
  default: undefined,
})

export const EvidenceTypeSchema = t.UnionEnum(
  [
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ],
  {
    example: 'shipping-proof',
    description: 'The type of evidence attached to a dispute defense.',
    default: undefined,
  },
)

export const EvidenceTypeResponseSchema = t.UnionEnum(
  [
    'shipping-proof',
    'customer-communication',
    'refund-proof',
    'cancellation-policy',
    'terms-of-service',
    'receipt',
    'other',
  ],
  {
    example: 'shipping-proof',
    description: 'The type of evidence attached to a dispute defense.',
    default: undefined,
  },
)

export const EntityDisputeDefenseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'dispute-defense',
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(DisputeDefenseTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: t.Readonly(DefenseSubmitterSchema),
  status: t.Readonly(DefenseStatusSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 2000,
        example: 'Customer received the product and used it for several weeks',
        description: 'Additional information provided with the defense.',
      }),
      t.Null(),
    ]),
  ),
  evidence: t.Array(
    t.Object({
      fileId: t.Intersect([FileTokenSchema, t.Unknown()]),
      description: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: 'Shipping confirmation',
            description: 'Description of the evidence.',
          }),
          t.Null(),
        ]),
      ),
      type: EvidenceTypeResponseSchema,
    }),
    {
      maxItems: 50,
      example: [
        { fileId: 'file_1A2B3C4D5E', description: 'Shipping confirmation', type: 'shipping-proof' },
      ],
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
    },
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), documentation: t.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const CreateDefenseRequestSchema = t.Object({
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 2000,
        example: 'Customer received the product and used it before disputing.',
        description: 'Additional information about the defense.',
      }),
      t.Null(),
    ]),
  ),
  evidence: t.Array(
    t.Object({
      fileId: t.String({
        minLength: 1,
        maxLength: 255,
        example: 'file_1A2B3C4D5E',
        description: 'The ID of an uploaded evidence file.',
      }),
      description: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: 'Shipping confirmation',
            description: 'A short description of the evidence.',
          }),
          t.Null(),
        ]),
      ),
      type: EvidenceTypeSchema,
    }),
    {
      maxItems: 50,
      example: [
        { fileId: 'file_1A2B3C4D5E', description: 'Shipping confirmation', type: 'shipping-proof' },
      ],
    },
  ),
})

export const ConnectRouteTokenSchema = t.String({
  pattern: '^crt_.+$',
  example: 'crt_dyARQ3JzCgtPDhU2Pbq3J',
})

export const EntityRouteSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'route',
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(ConnectRouteTokenSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Payment for Order #12345',
      description: 'The description of the route. This description is shown in the reports.',
    }),
  ),
  destination: t.Optional(
    t.Object(
      { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of the route.' },
    ),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  createdAt: t.Optional(CreatedAtSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, documentation: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const RouteGetResponseSchema = t.Intersect([EntityRouteSchema, t.Object({})])

export const RouteCreateRequestSchema = t.Object(
  {
    amount: AmountSchema,
    destination: t.Object(
      { type: RouteDestinationTypeSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of the route.' },
    ),
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Payment for Order #12345',
        description: 'Description shown in reports.',
      }),
    ),
  },
  { description: 'Payload to create a new delayed route for a payment.' },
)

export const RouteCreateResponseSchema = t.Intersect([EntityRouteSchema, t.Object({})])

export const EntityCustomerSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'customer',
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CustomerTokenSchema),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.Union([
      t.String({ example: 'John Doe', description: 'The full name of the customer.' }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description:
          'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      }),
      t.Null(),
    ]),
  ),
  locale: t.Optional(LocaleResponseSchema),
  metadata: t.Optional(MetadataSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
        mandates: t.Optional(UrlNullableSchema),
        subscriptions: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const EntityCustomerResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'customer',
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CustomerTokenSchema),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.Union([
      t.String({ example: 'John Doe', description: 'The full name of the customer.' }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description:
          'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      }),
      t.Null(),
    ]),
  ),
  locale: t.Optional(LocaleResponseSchema),
  metadata: t.Optional(MetadataSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
        mandates: t.Optional(UrlNullableSchema),
        subscriptions: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const CustomerResponseSchema = t.Intersect([EntityCustomerResponseSchema, t.Object({})])

export const MandateScopesSchema = t.UnionEnum(['customer-present', 'customer-not-present'], {
  example: 'customer-present',
  description:
    'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
  default: undefined,
})

export const MandateMethodSchema = t.UnionEnum(['creditcard', 'directdebit', 'paypal'], {
  example: 'directdebit',
  description:
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  default: undefined,
})

export const MandateDetailsCardLabelSchema = t.Union([
  t.Union(
    [
      t.Literal('American Express'),
      t.Literal('Carta Si'),
      t.Literal('Carte Bleue'),
      t.Literal('Cartes Bancaires'),
      t.Literal('Dankort'),
      t.Literal('Diners Club'),
      t.Literal('Discover'),
      t.Literal('JCB'),
      t.Literal('Laser'),
      t.Literal('Maestro'),
      t.Literal('Mastercard'),
      t.Literal('Unionpay'),
      t.Literal('Visa'),
      t.Null(),
    ],
    {
      example: 'Visa',
      description:
        "The card's label. Available for card mandates, if the card label could be detected.",
    },
  ),
  t.Null(),
])

export const MandateStatusSchema = t.UnionEnum(['valid', 'pending', 'invalid'], {
  example: 'valid',
  description:
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  default: undefined,
})

export const EntityMandateSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'mandate',
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Optional(MandateTokenSchema),
  mode: t.Optional(ModeSchema),
  method: t.Optional(MandateMethodSchema),
  consumerName: t.Optional(
    t.String({ example: 'John Doe', description: "The customer's name.", writeOnly: true }),
  ),
  consumerAccount: t.Optional(
    t.Union([
      t.String({
        example: 'NL55INGB0000000000',
        description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerBic: t.Optional(
    t.Union([
      t.String({
        example: 'BANKBIC',
        description: "The BIC of the customer's bank.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerEmail: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description: "The customer's email address. Required for PayPal mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.ReadonlyOptional(
    t.Object(
      {
        consumerName: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description:
                "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerAccount: t.Optional(
          t.Union([
            t.String({
              example: 'NL55INGB0000000000',
              description:
                "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerBic: t.Optional(
          t.Union([
            t.String({
              example: 'BANKBIC',
              description:
                "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardHolder: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description: "The card holder's name. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardNumber: t.Optional(
          t.Union([
            t.String({
              example: 3240,
              description: 'The last four digits of the card number. Available for card mandates.',
            }),
            t.Null(),
          ]),
        ),
        cardExpiryDate: t.Optional(
          t.Union([
            t.String({
              example: '2025-01-01',
              description:
                "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardLabel: t.Optional(MandateDetailsCardLabelSchema),
        cardFingerprint: t.Optional(
          t.Union([
            t.String({
              example: 'd3290e932k02f',
              description:
                'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            }),
            t.Null(),
          ]),
        ),
      },
      { readOnly: true },
    ),
  ),
  signatureDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      }),
      t.Null(),
    ]),
  ),
  mandateReference: t.Optional(
    t.Union([
      t.String({
        example: 'ID-1023892',
        description:
          'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      }),
      t.Null(),
    ]),
  ),
  paypalBillingAgreementId: t.Optional(
    t.Union([
      t.String({
        example: 'B-12A34567B8901234CD',
        description:
          'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  payPalVaultId: t.Optional(
    t.Union([
      t.String({
        example: '8kk8451t',
        description:
          'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  scopes: t.ReadonlyOptional(
    t.Union([
      t.Array(MandateScopesSchema, {
        description:
          'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(MandateStatusSchema),
  customerId: t.ReadonlyOptional(CustomerTokenSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, customer: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const MandateMethodResponseSchema = t.UnionEnum(['creditcard', 'directdebit', 'paypal'], {
  example: 'directdebit',
  description:
    'Payment method of the mandate.\n\nSEPA Direct Debit and PayPal mandates can be created directly.',
  default: undefined,
})

export const MandateDetailsCardLabelResponseSchema = t.Union([
  t.Union(
    [
      t.Literal('American Express'),
      t.Literal('Carta Si'),
      t.Literal('Carte Bleue'),
      t.Literal('Cartes Bancaires'),
      t.Literal('Dankort'),
      t.Literal('Diners Club'),
      t.Literal('Discover'),
      t.Literal('JCB'),
      t.Literal('Laser'),
      t.Literal('Maestro'),
      t.Literal('Mastercard'),
      t.Literal('Unionpay'),
      t.Literal('Visa'),
      t.Null(),
    ],
    {
      example: 'Visa',
      description:
        "The card's label. Available for card mandates, if the card label could be detected.",
    },
  ),
  t.Null(),
])

export const MandateScopesResponseSchema = t.UnionEnum(
  ['customer-present', 'customer-not-present'],
  {
    example: 'customer-present',
    description:
      'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
    default: undefined,
  },
)

export const MandateStatusResponseSchema = t.UnionEnum(['valid', 'pending', 'invalid'], {
  example: 'valid',
  description:
    'The status of the mandate. A status can be `pending` for mandates when the first payment is not yet finalized, or\nwhen we did not received the IBAN yet from the first payment.',
  default: undefined,
})

export const EntityMandateResponseSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'mandate',
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Optional(MandateTokenSchema),
  mode: t.Optional(ModeSchema),
  method: t.Optional(MandateMethodResponseSchema),
  consumerName: t.Optional(
    t.String({ example: 'John Doe', description: "The customer's name.", writeOnly: true }),
  ),
  consumerAccount: t.Optional(
    t.Union([
      t.String({
        example: 'NL55INGB0000000000',
        description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerBic: t.Optional(
    t.Union([
      t.String({
        example: 'BANKBIC',
        description: "The BIC of the customer's bank.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerEmail: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description: "The customer's email address. Required for PayPal mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.ReadonlyOptional(
    t.Object(
      {
        consumerName: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description:
                "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerAccount: t.Optional(
          t.Union([
            t.String({
              example: 'NL55INGB0000000000',
              description:
                "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerBic: t.Optional(
          t.Union([
            t.String({
              example: 'BANKBIC',
              description:
                "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardHolder: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description: "The card holder's name. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardNumber: t.Optional(
          t.Union([
            t.String({
              example: 3240,
              description: 'The last four digits of the card number. Available for card mandates.',
            }),
            t.Null(),
          ]),
        ),
        cardExpiryDate: t.Optional(
          t.Union([
            t.String({
              example: '2025-01-01',
              description:
                "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardLabel: t.Optional(MandateDetailsCardLabelResponseSchema),
        cardFingerprint: t.Optional(
          t.Union([
            t.String({
              example: 'd3290e932k02f',
              description:
                'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            }),
            t.Null(),
          ]),
        ),
      },
      { readOnly: true },
    ),
  ),
  signatureDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      }),
      t.Null(),
    ]),
  ),
  mandateReference: t.Optional(
    t.Union([
      t.String({
        example: 'ID-1023892',
        description:
          'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      }),
      t.Null(),
    ]),
  ),
  paypalBillingAgreementId: t.Optional(
    t.Union([
      t.String({
        example: 'B-12A34567B8901234CD',
        description:
          'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  payPalVaultId: t.Optional(
    t.Union([
      t.String({
        example: '8kk8451t',
        description:
          'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  scopes: t.ReadonlyOptional(
    t.Union([
      t.Array(MandateScopesResponseSchema, {
        description:
          'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(MandateStatusResponseSchema),
  customerId: t.ReadonlyOptional(CustomerTokenSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, customer: UrlSchema, documentation: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const MandateResponseSchema = t.Intersect([EntityMandateResponseSchema, t.Object({})])

export const MandateRequestSchema = t.Intersect([EntityMandateSchema, t.Object({})])

export const SubscriptionStatusSchema = t.UnionEnum(
  ['pending', 'active', 'canceled', 'suspended', 'completed'],
  {
    example: 'active',
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    default: undefined,
  },
)

export const SubscriptionMethodSchema = t.Union([
  t.Union([t.Literal('creditcard'), t.Literal('directdebit'), t.Literal('paypal'), t.Null()], {
    example: 'paypal',
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  }),
  t.Null(),
])

export const SubscriptionStatusResponseSchema = t.UnionEnum(
  ['pending', 'active', 'canceled', 'suspended', 'completed'],
  {
    example: 'active',
    description:
      "The subscription's current status is directly related to the status of the underlying customer or mandate that is\nenabling the subscription.",
    default: undefined,
  },
)

export const SubscriptionMethodResponseSchema = t.Union([
  t.Union([t.Literal('creditcard'), t.Literal('directdebit'), t.Literal('paypal'), t.Null()], {
    example: 'paypal',
    description:
      "The payment method used for this subscription. If omitted, any of the customer's valid mandates may be used.",
  }),
  t.Null(),
])

export const EntitySubscriptionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'subscription',
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(SubscriptionTokenSchema),
  mode: ModeSchema,
  status: t.Readonly(SubscriptionStatusResponseSchema),
  amount: AmountSchema,
  times: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      }),
      t.Null(),
    ]),
  ),
  timesRemaining: t.ReadonlyOptional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Number of payments left for the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  interval: t.String({
    pattern: '^\\d+ (days?|weeks?|months?)$',
    example: '2 days',
    description:
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
  }),
  startDate: t.String({
    example: '2025-01-01',
    description: 'The start date of the subscription in `YYYY-MM-DD` format.',
  }),
  nextPaymentDate: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.String({
      example: 'Subscription of streaming channel',
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
    }),
  ),
  method: t.Optional(SubscriptionMethodResponseSchema),
  applicationFee: t.Optional(
    t.Object(
      { amount: AmountSchema, description: t.String({ example: 'Platform fee' }) },
      {
        description:
          'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      },
    ),
  ),
  metadata: t.Optional(MetadataSchema),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.com/webhook',
        description:
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      }),
      t.Null(),
    ]),
  ),
  customerId: t.Readonly(CustomerTokenSchema),
  mandateId: t.Optional(MandateTokenSchema),
  createdAt: CreatedAtSchema,
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T13:10:19+00:00',
        description:
          "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(ProfileTokenSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.Readonly(
    t.Object(
      {
        self: UrlSchema,
        customer: UrlSchema,
        mandate: t.Optional(UrlNullableSchema),
        profile: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SubscriptionResponseSchema = t.Intersect([EntitySubscriptionSchema, t.Object({})])

export const SubscriptionRequestSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'subscription',
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(SubscriptionTokenSchema),
  mode: t.Optional(ModeSchema),
  status: t.ReadonlyOptional(SubscriptionStatusSchema),
  amount: t.Optional(AmountSchema),
  times: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      }),
      t.Null(),
    ]),
  ),
  timesRemaining: t.ReadonlyOptional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Number of payments left for the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  interval: t.Optional(
    t.String({
      pattern: '^\\d+ (days?|weeks?|months?)$',
      example: '2 days',
      description:
        'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
    }),
  ),
  startDate: t.Optional(
    t.String({
      example: '2025-01-01',
      description: 'The start date of the subscription in `YYYY-MM-DD` format.',
    }),
  ),
  nextPaymentDate: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.String({
      example: 'Subscription of streaming channel',
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
    }),
  ),
  method: t.Optional(SubscriptionMethodSchema),
  applicationFee: t.Optional(
    t.Object(
      { amount: AmountSchema, description: t.String({ example: 'Platform fee' }) },
      {
        description:
          'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      },
    ),
  ),
  metadata: t.Optional(MetadataSchema),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.com/webhook',
        description:
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      }),
      t.Null(),
    ]),
  ),
  customerId: t.ReadonlyOptional(CustomerTokenSchema),
  mandateId: t.Optional(MandateTokenSchema),
  createdAt: t.Optional(CreatedAtSchema),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T13:10:19+00:00',
        description:
          "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(ProfileTokenSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        customer: UrlSchema,
        mandate: t.Optional(UrlNullableSchema),
        profile: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
        documentation: UrlSchema,
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const SalesInvoiceStatusSchema = t.UnionEnum(['draft', 'issued', 'paid'], {
  example: 'draft',
  description:
    'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
  default: undefined,
})

export const SalesInvoiceRequestSchema = t.Intersect([
  EntitySalesInvoiceSchema,
  t.Object({}),
  t.Object({
    status: t.Optional(SalesInvoiceStatusSchema),
    paymentDetails: t.Optional(SalesInvoicePaymentDetailsSchema),
  }),
])

export const DeleteValuesSalesInvoiceSchema = t.Object({ testmode: t.Optional(TestmodeSchema) })

export const SalesInvoiceStatusUpdateSchema = t.UnionEnum(
  ['draft', 'issued', 'paid', 'cancelled', 'payment-reversed'],
  {
    example: 'draft',
    description:
      'The status for the invoice to end up in.\n\nA `draft` invoice is not paid or not sent and can be updated after creation. Setting it to `issued` sends it to\nthe recipient so they may then pay through our payment system. To skip our payment process, set this to `paid` to\nmark it as paid. It can then subsequently be sent as well, same as with `issued`.\n\nDependent parameters:\n  - `paymentDetails` is required if invoice should be set directly to `paid`\n  - `customerId` and `mandateId` are required if a recurring payment should be used to set the invoice to `paid`\n  - `emailDetails` optional for `issued` and `paid` to send the invoice by email',
    default: undefined,
  },
)

export const UpdateValuesSalesInvoiceSchema = t.Object({
  testmode: t.Optional(TestmodeSchema),
  status: t.Optional(SalesInvoiceStatusUpdateSchema),
  memo: t.Optional(
    t.Union([
      t.String({
        example: 'An updated memo!',
        description:
          'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      }),
      t.Null(),
    ]),
  ),
  paymentTerm: t.Optional(SalesInvoicePaymentTermSchema),
  paymentDetails: t.Optional(SalesInvoicePaymentDetailsSchema),
  emailDetails: t.Optional(SalesInvoiceEmailDetailsSchema),
  recipientIdentifier: t.Optional(
    t.String({
      example: 'customer-xyz-0123',
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
    }),
  ),
  recipient: t.Optional(SalesInvoiceRecipientSchema),
  lines: t.Optional(
    t.Union([
      t.Array(SalesInvoiceLineItemSchema, {
        description:
          'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      }),
      t.Null(),
    ]),
  ),
  discount: t.Optional(SalesInvoiceDiscountSchema),
  isEInvoice: t.Optional(
    t.Boolean({
      example: false,
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the `organizationNumber`\nor `vatNumber` provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the `vatNumber` is the required identifier\nfor Peppol registration.",
    }),
  ),
})

export const AccountCurrencySchema = t.Literal('EUR', {
  example: 'EUR',
  description:
    "The currency of the business account, as an [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) currency code.\n\nOnly `EUR` is supported for now. We're working on more currencies, and they'll be available soon.",
})

export const TransactionTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'bank-transfer',
    description:
      'Indicates what kind of transaction this is.\n\nWe may introduce new transaction types as we expand the product. We recommend building your integration\nto handle unexpected values gracefully, so nothing breaks when that happens. ',
    readOnly: true,
    default: undefined,
  },
)

export const CounterpartySchema = t.Object(
  {
    identifier: t.Optional(
      t.String({
        example: 'NL02ABNA0123456789',
        description: 'The account identifier (e.g. IBAN) of the counterparty.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Beneficiary Name', description: 'The name of the counterparty.' }),
    ),
  },
  {
    description:
      'The counterparty involved in the transaction, including their name and account identifier.',
  },
)

export const AfterBalanceSchema = t.Object(
  { total: AmountSchema },
  { description: 'The balance of the business account after this transaction was processed.' },
)

export const EntityTransactionSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'business-account-transaction',
      description:
        'Indicates the response contains a business account transaction object. Will always contain the string\n`business-account-transaction` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(BusinessAccountTransactionTokenSchema),
  businessAccountId: t.ReadonlyOptional(BusinessAccountTokenSchema),
  creditDebitIndicator: t.Optional(CreditDebitIndicatorSchema),
  type: t.Optional(TransactionTypeSchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Payment for services',
        description: 'A short description of the transaction.',
      }),
      t.Null(),
    ]),
  ),
  counterparty: t.Optional(CounterpartySchema),
  afterBalance: t.Optional(AfterBalanceSchema),
  processedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-02-26T08:00:00+00:00',
        description: 'The date and time when the transaction was processed, in ISO 8601 format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  mode: t.Optional(ModeSchema),
  createdAt: t.Optional(CreatedAtSchema),
})

export const TransactionResponseSchema = t.Intersect([EntityTransactionSchema, t.Object({})])

export const TransferRequestSchema = t.Intersect([EntityTransferSchema, t.Object({})])

export const AccountNumberFormatSchema = t.Literal('iban', {
  example: 'iban',
  description: 'The format of the account number.',
})

export const CreditorBankAccountSchema = t.Object(
  {
    accountHolderName: t.String({
      example: 'Jan Jansen',
      description: 'The full name of the creditor account holder to verify against bank records.',
    }),
    format: AccountNumberFormatSchema,
    accountNumber: t.String({
      example: 'NL02ABNA0123456789',
      description: 'The bank account details of the creditor.',
    }),
  },
  {
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  },
)

export const VerificationOfPayeeRequestSchema = t.Object(
  { creditorBankAccount: CreditorBankAccountSchema, testmode: t.Optional(TestmodeCreateSchema) },
  {
    description:
      'The request body for performing a Verification of Payee (VoP) check. VoP allows you to verify the\naccount holder name against the records held by the receiving bank before initiating a transfer.',
  },
)

export const VerificationResultSchema = t.UnionEnum(
  ['match', 'no-match', 'close-match', 'not-available'],
  {
    example: 'matched',
    description: 'The result of the Verification of Payee check.',
    readOnly: true,
    default: undefined,
  },
)

export const AccountNumberFormatResponseSchema = t.Literal('iban', {
  example: 'iban',
  description: 'The format of the account number.',
})

export const CreditorBankAccountResponseSchema = t.Object(
  {
    accountHolderName: t.String({
      example: 'Jan Jansen',
      description: 'The full name of the creditor account holder to verify against bank records.',
    }),
    format: AccountNumberFormatResponseSchema,
    accountNumber: t.String({
      example: 'NL02ABNA0123456789',
      description: 'The bank account details of the creditor.',
    }),
  },
  {
    description: 'The bank account details of the creditor (recipient) for Verification of Payee.',
  },
)

export const VerificationOfPayeeResponseSchema = t.Object(
  {
    resource: t.Readonly(
      t.String({
        example: 'business-account-payee-verification',
        description:
          'Indicates the response contains a payee verification object. Will always contain the string\n`business-account-payee-verification` for this endpoint.',
        readOnly: true,
      }),
    ),
    mode: ModeSchema,
    creditorBankAccount: CreditorBankAccountResponseSchema,
    verificationResult: t.Object({
      outcome: VerificationResultSchema,
      accountHolderName: t.ReadonlyOptional(
        t.String({
          example: 'Jan Jansen',
          description: 'The corrected name if the verification result is `close_match`.',
          readOnly: true,
        }),
      ),
    }),
    createdAt: CreatedAtSchema,
  },
  {
    description:
      "The Verification of Payee response object. Contains the result of verifying the creditor's\naccount holder name against the records held by the receiving bank.",
  },
)

export const CreateDraftTransferRequestSchema = t.Intersect([
  EntityDraftTransferSchema,
  t.Object({}),
])

export const PayoutRequestSchema = t.Intersect([EntityPayoutSchema, t.Object({})])

export const ListEntityBalanceSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'balance',
      description:
        'Indicates the response contains a balance object. Will always contain the string `balance` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(BalanceTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  currency: t.Readonly(CurrenciesSchema),
  description: t.Readonly(
    t.String({
      example: 'Balance description',
      description:
        'The description or name of the balance. Can be used to denote the purpose of the balance.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(BalanceStatusSchema),
  transferFrequency: t.ReadonlyOptional(BalanceTransferFrequencySchema),
  transferThreshold: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  transferReference: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'RF12-3456-7890-1234',
        description:
          'The transfer reference set to be included in all the transfers for this balance.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  transferDestination: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          type: t.Optional(BalanceTransferDestinationTypeSchema),
          bankAccount: t.Optional(
            t.String({
              example: 123456,
              description:
                'The configured bank account number of the beneficiary the balance amount is to be transferred to.',
            }),
          ),
          beneficiaryName: t.Optional(
            t.String({
              example: 'John Doe',
              description:
                'The full name of the beneficiary the balance amount is to be transferred to.',
            }),
          ),
        },
        {
          description:
            'The destination where the available amount will be automatically transferred to according to the configured\ntransfer frequency.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  availableAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  pendingAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityPaymentSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'payment',
      description:
        'Indicates the response contains a payment object. Will always contain the string `payment` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(PaymentTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Chess Board',
      description:
        'The description of the payment will be shown to your customer on their card or bank statement when possible.\nWe truncate the description automatically according to the limits of the used payment method. The description is\nalso visible in any exports you generate.\n\nWe recommend you use a unique identifier so that you can always link the payment to the order in your back office.\nThis is particularly useful for bookkeeping.\n\nThe maximum length of the description field differs per payment method, with the absolute maximum being 255\ncharacters. The API will not reject strings longer than the maximum length but it will truncate them to fit.',
    }),
  ),
  amount: t.Optional(AmountSchema),
  amountRefunded: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountRemaining: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountCaptured: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  amountChargedBack: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  redirectUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/redirect',
        description:
          'The URL your customer will be redirected to after the payment process.\n\nIt could make sense for the redirectUrl to contain a unique identifier – like your order ID – so you can show the\nright page referencing the order when your customer returns.\n\nThe parameter is normally required, but can be omitted for recurring payments (`sequenceType: recurring`) and for\nApple Pay payments with an `applePayPaymentToken`.',
      }),
      t.Null(),
    ]),
  ),
  cancelUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/cancel',
        description:
          'The URL your customer will be redirected to when the customer explicitly cancels the payment. If this URL is not\nprovided, the customer will be redirected to the `redirectUrl` instead — see above.\n\nMollie will always give you status updates via webhooks, including for the canceled status. This parameter is\ntherefore entirely optional, but can be useful when implementing a dedicated customer-facing flow to handle\npayment cancellations.',
      }),
      t.Null(),
    ]),
  ),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.org/webhooks',
        description:
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to your payment.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
      }),
      t.Null(),
    ]),
  ),
  lines: t.Optional(
    t.Union([
      t.Array(
        t.Intersect([
          PaymentLineItemResponseSchema,
          t.Object({ recurring: t.Optional(RecurringLineItemSchema) }),
        ]),
        {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `billink`, `in3`, `klarna`, `riverty` and `voucher`.',
        },
      ),
      t.Null(),
    ]),
  ),
  billingAddress: t.Optional(
    t.Intersect([PaymentAddressSchema, t.Object({ organizationName: t.Optional(t.Unknown()) })], {
      description:
        "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `alma`, `in3`, `klarna`, `billie`, `billink` and `riverty`.",
    }),
  ),
  shippingAddress: t.Optional(PaymentAddressSchema),
  locale: t.Optional(LocaleResponseSchema),
  countryCode: t.ReadonlyOptional(
    t.Union([
      t.String({
        minLength: 2,
        maxLength: 2,
        example: 'BE',
        description:
          "This optional field contains your customer's ISO 3166-1 alpha-2 country code, detected by us during checkout. This\nfield is omitted if the country code was not detected.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  method: t.Optional(t.Unknown()),
  issuer: t.Optional(
    t.Union([
      t.String({
        example: 'ideal_INGBNL2A',
        description:
          '**Only relevant for iDEAL, KBC/CBC, gift card, and voucher payments.**\n\n**⚠️ With the introduction of iDEAL 2 in 2025, this field will be ignored for iDEAL payments. For more information\non the migration, refer to our [help center](https://help.mollie.com/hc/articles/19100313768338-iDEAL-2-0).**\n\nSome payment methods are a network of connected banks or card issuers. In these cases, after selecting the payment\nmethod, the customer may still need to select the appropriate issuer before the payment can proceed.\n\nWe provide hosted issuer selection screens, but these screens can be skipped by providing the `issuer` via the API\nup front.\n\nThe full list of issuers for a specific method can be retrieved via the Methods API by using the optional\n`issuers` include.\n\nA valid issuer for iDEAL is for example `ideal_INGBNL2A` (for ING Bank).',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  restrictPaymentMethodsToCountry: t.Optional(
    t.Union([
      t.String({
        example: 'NL',
        description:
          "For digital goods in most jurisdictions, you must apply the VAT rate from your customer's country. Choose the VAT\nrates you have used for the order to ensure your customer's country matches the VAT country.\n\nUse this parameter to restrict the payment methods available to your customer to those from a single country.\n\nIf available, the credit card method will still be offered, but only cards from the allowed country are accepted.\n\nThe field expects a country code in ISO 3166-1 alpha-2 format, for example `NL`.",
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(MetadataSchema),
  captureMode: t.Optional(CaptureModeResponseSchema),
  captureDelay: t.Optional(
    t.Union([
      t.String({
        pattern: '^\\d+ (hours?|days?)$',
        example: '8 hours',
        description:
          "**Only relevant if you wish to manage authorization and capturing separately.**\n\nSome payment methods allow placing a hold on the card or bank account. This hold or 'authorization' can then at a\nlater point either be 'captured' or canceled.\n\nBy default, we charge the customer's card or bank account immediately when they complete the payment. If you set a\ncapture delay however, we will delay the automatic capturing of the payment for the specified amount of time. For\nexample `8 hours` or `2 days`.\n\nTo schedule an automatic capture, the `captureMode` must be set to `automatic`.\n\nThe maximum delay is 7 days (168 hours).\n\nPossible values: `... hours` `... days`",
      }),
      t.Null(),
    ]),
  ),
  captureBefore: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'Indicates the date before which the payment needs to be captured, in ISO 8601 format. From this date onwards we\ncan no longer guarantee a successful capture. The parameter is omitted if the payment is not authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  applicationFee: t.Optional(
    t.Union([
      t.Object(
        {
          amount: AmountSchema,
          description: t.String({
            maxLength: 255,
            example: 'Platform fee',
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          }),
        },
        {
          description:
            "With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payments on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If the payment succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.\n\nIf instead you want to split a payment on your own account between yourself and a connected merchant, refer to the\n`routing` parameter.",
        },
      ),
      t.Null(),
    ]),
  ),
  routing: t.Optional(
    t.Union([
      t.Array(EntityPaymentRouteResponseSchema, {
        description:
          "*This functionality is not enabled by default. Reach out to our partner management team if you wish to use it.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you create payments on your own account that you want to split between yourself and one or more connected\nmerchants, you can use this `routing` parameter to route the payment accordingly.\n\nThe `routing` parameter should contain an array of objects, with each object describing the destination for a\nspecific portion of the payment.\n\nIt is not necessary to indicate in the array which portion goes to yourself. After all portions of the total\npayment amount have been routed, the amount left will be routed to the current organization automatically.\n\nIf instead you use OAuth to create payments on a connected merchant's account, refer to the `applicationFee`\nparameter.",
      }),
      t.Null(),
    ]),
  ),
  sequenceType: t.Optional(SequenceTypeResponseSchema),
  subscriptionId: t.ReadonlyOptional(t.Union([SubscriptionTokenSchema, t.Null()])),
  mandateId: t.Optional(t.Union([MandateTokenSchema, t.Null()])),
  customerId: t.Optional(CustomerTokenSchema),
  profileId: t.Optional(ProfileTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  orderId: t.ReadonlyOptional(t.Union([OrderTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(PaymentStatusSchema),
  statusReason: t.Optional(StatusReasonSchema),
  isCancelable: t.ReadonlyOptional(
    t.Union([
      t.Boolean({
        example: true,
        description:
          'Whether the payment can be canceled. This parameter is omitted if the payment reaches a final state.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.Optional(PaymentDetailsSchema),
  createdAt: t.Optional(CreatedAtSchema),
  authorizedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became authorized, in ISO 8601 format. This parameter is omitted if the payment is\nnot authorized (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment became paid, in ISO 8601 format. This parameter is omitted if the payment is not\ncompleted (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was canceled, in ISO 8601 format. This parameter is omitted if the payment is not\ncanceled (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiresAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment will expire, in ISO 8601 format. This parameter is omitted if the payment can no\nlonger expire.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  expiredAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment was expired, in ISO 8601 format. This parameter is omitted if the payment did not\nexpire (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  failedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time the payment failed, in ISO 8601 format. This parameter is omitted if the payment did not fail\n(yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date by which the payment should be completed in `YYYY-MM-DD` format. Sending `null` has the same effect\nas omitting the field.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  storeCredentials: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the card details should be stored for the customer after a successful payment. This will create a mandate for the customer, \nallowing for future customer present saved-card CIT payments. Requires customerId, cardToken, and the creditcard method to be specified. ',
      writeOnly: true,
    }),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        checkout: t.Optional(UrlSchema),
        mobileAppCheckout: t.Optional(UrlSchema),
        changePaymentState: t.Optional(UrlNullableSchema),
        dashboard: UrlSchema,
        refunds: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        captures: t.Optional(UrlSchema),
        settlement: t.Optional(UrlSchema),
        customer: t.Optional(UrlSchema),
        mandate: t.Optional(UrlSchema),
        subscription: t.Optional(UrlSchema),
        order: t.Optional(UrlSchema),
        terminal: t.Optional(UrlSchema),
        status: t.Optional(UrlSchema),
        payOnline: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListPaymentResponseSchema = t.Intersect([
  ListEntityPaymentSchema,
  t.Object({ method: t.Optional(MethodResponseSchema) }),
])

export const ListSettlementPaymentResponseSchema = t.Intersect([
  ListPaymentResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementPaymentStatusSchema),
    settlementAmount: t.ReadonlyOptional(
      t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
    ),
  }),
])

export const ListEntityCaptureSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'capture',
      description:
        'Indicates the response contains a capture object. Will always contain the string `capture` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CaptureTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Capture for cart #12345',
      description: 'The description of the capture.',
    }),
  ),
  amount: t.Optional(AmountNullableSchema),
  status: t.ReadonlyOptional(CaptureStatusResponseSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  shipmentId: t.ReadonlyOptional(t.Union([ShipmentTokenSchema, t.Null()])),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        payment: UrlSchema,
        settlement: t.Optional(UrlNullableSchema),
        shipment: t.Optional(UrlNullableSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListCaptureResponseSchema = ListEntityCaptureSchema

export const ListSettlementCaptureResponseSchema = t.Intersect([
  ListCaptureResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementCaptureStatusSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const ListEntityRefundSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'refund',
      description:
        'Indicates the response contains a refund object. Will always contain the string `refund` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(RefundTokenSchema),
  mode: t.Optional(ModeSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'Refunding a Chess Board',
        description:
          'The description of the refund that may be shown to your customer, depending on the payment method used.',
      }),
      t.Null(),
    ]),
  ),
  amount: t.Optional(AmountSchema),
  metadata: t.Optional(MetadataSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  status: t.ReadonlyOptional(RefundStatusResponseSchema),
  createdAt: t.Optional(CreatedAtSchema),
  externalReference: t.ReadonlyOptional(
    t.Object(
      {
        type: t.Optional(RefundExternalReferenceTypeResponseSchema),
        id: t.Optional(
          t.String({
            example: 123456789012345,
            description: 'Unique reference from the payment provider',
          }),
        ),
      },
      { readOnly: true },
    ),
  ),
  reverseRouting: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description:
          '*This feature is only available to marketplace operators.*\n\nWith Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants, by providing the `routing` object during [payment creation](create-payment).\n\nWhen creating refunds for these *routed* payments, by default the full amount is deducted from your balance.\n\nIf you want to pull back the funds that were routed to the connected merchant(s), you can set this parameter to\n`true` when issuing a full refund.\n\nFor more fine-grained control and for partial refunds, use the `routingReversals` parameter instead.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  routingReversals: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          amount: t.Optional(AmountSchema),
          source: t.Optional(
            t.Object(
              {
                type: t.Optional(RefundRoutingReversalsSourceTypeResponseSchema),
                organizationId: t.Optional(OrganizationTokenSchema),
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
      t.Null(),
    ]),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, payment: UrlSchema, settlement: t.Optional(UrlNullableSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListRefundResponseSchema = ListEntityRefundSchema

export const ListSettlementRefundResponseSchema = t.Intersect([
  ListRefundResponseSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    status: t.Optional(SettlementRefundStatusSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const ListEntityChargebackSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'chargeback',
      description:
        'Indicates the response contains a chargeback object. Will always contain the string `chargeback` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(ChargebackTokenSchema),
  amount: AmountSchema,
  reason: t.ReadonlyOptional(
    t.Union([
      t.Object(
        {
          code: t.String({ example: 'AC01', description: 'Technical code provided by the bank.' }),
          description: t.String({
            example: 'Account identifier incorrect (i.e. invalid IBAN)',
            description: 'A more detailed human-friendly description.',
          }),
        },
        {
          description:
            'Reason for the chargeback as given by the bank. Only available for chargebacks of SEPA Direct Debit payments.',
          readOnly: true,
        },
      ),
      t.Null(),
    ]),
  ),
  paymentId: t.Readonly(PaymentTokenSchema),
  settlementId: t.ReadonlyOptional(t.Union([SettlementTokenSchema, t.Null()])),
  createdAt: CreatedAtSchema,
  reversedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-21T09:13:37+00:00',
        description:
          'The date and time the chargeback was reversed if applicable, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, payment: UrlSchema, settlement: t.Optional(UrlNullableSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListSettlementChargebackResponseSchema = t.Intersect([
  ListEntityChargebackSchema,
  t.Object({
    mode: t.Optional(SettlementModeSchema),
    settlementAmount: t.ReadonlyOptional(AmountNullableSchema),
  }),
])

export const ListEntityInvoiceSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'invoice',
      description:
        'Indicates that the response contains an invoice object.\nWill always contain the string `invoice` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(InvoiceTokenSchema),
  reference: t.Readonly(
    t.String({
      example: '2024.10000',
      description: 'The reference number of the invoice. An example value would be: `2024.10000`.',
      readOnly: true,
    }),
  ),
  vatNumber: t.Readonly(
    t.Union([
      t.String({
        example: 'NL123456789B01',
        description: 'The VAT number to which the invoice was issued to, if applicable.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.Readonly(InvoiceStatusSchema),
  netAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  vatAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  grossAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  lines: t.Readonly(
    t.Array(
      t.Object({
        period: t.String({
          example: '2024-01',
          description: 'The administrative period in `YYYY-MM` on which the line should be booked.',
        }),
        description: t.String({
          example: 'Product #1',
          description: 'Description of the product.',
        }),
        count: t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of products invoiced. For example, the number of payments.',
        }),
        vatPercentage: t.Integer({
          maximum: 9007199254740991,
          example: 21,
          description: 'VAT percentage rate that applies to this product.',
        }),
        amount: AmountSchema,
      }),
      { description: 'The collection of products which make up the invoice.', readOnly: true },
    ),
  ),
  issuedAt: t.Readonly(
    t.String({
      example: '2024-01-15',
      description: 'The invoice date in `YYYY-MM-DD` format.',
      readOnly: true,
    }),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-01-20',
        description:
          'The date on which the invoice was paid, if applicable, in `YYYY-MM-DD` format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-01-30',
        description: 'The date on which the invoice is due, if applicable, in `YYYY-MM-DD` format.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema), pdf: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityPermissionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'permission',
      description:
        'Indicates the response contains a permission object. Will always contain the string `permission` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(PermissionTokenSchema),
  description: t.Readonly(
    t.String({
      example: 'View your payments',
      description: 'A short description of what kind of access the permission enables.',
      readOnly: true,
    }),
  ),
  granted: t.Readonly(
    t.Boolean({
      example: true,
      description: 'Whether this permission is granted to the app by the organization.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityProfileSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'profile',
      description:
        'Indicates the response contains a profile object. Will always contain the string `profile` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.String({
      example: 'pfl_QkEhN94Ba',
      description: 'The identifier uniquely referring to this profile. Example: `pfl_v9hTwCvYqw`.',
      readOnly: true,
    }),
  ),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.String({
      example: 'My website name',
      description:
        "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
    }),
  ),
  website: t.Optional(
    t.String({
      maxLength: 255,
      example: 'https://example.com',
      description:
        "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs are\nallowed.",
    }),
  ),
  email: t.Optional(
    t.String({
      example: 'test@mollie.com',
      description:
        "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
    }),
  ),
  phone: t.Optional(
    t.String({
      example: '+31208202070',
      description: "The phone number associated with the profile's trade name or brand.",
    }),
  ),
  description: t.Optional(
    t.String({
      maxLength: 500,
      example: 'My website description',
      description: "The products or services offered by the profile's website or application.",
    }),
  ),
  countriesOfActivity: t.Optional(
    t.Array(t.String(), {
      example: ['NL', 'GB'],
      description:
        "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
    }),
  ),
  businessCategory: t.Optional(
    t.Union([
      t.String({
        example: 'OTHER_MERCHANDISE',
        description:
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types#business-category) for all possible options.",
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(ProfileStatusResponseSchema),
  review: t.ReadonlyOptional(
    t.Object(
      { status: t.Optional(ProfileReviewStatusResponseSchema) },
      {
        example: { status: 'pending' },
        description:
          'Present if changes have been made that have not yet been approved by Mollie. Changes to test profiles are approved\nautomatically, unless a switch to a live profile has been requested. The review object will therefore usually be\n`null` in test mode.',
        readOnly: true,
      },
    ),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        dashboard: t.Optional(UrlSchema),
        chargebacks: t.Optional(UrlSchema),
        methods: t.Optional(UrlSchema),
        payments: t.Optional(UrlSchema),
        refunds: t.Optional(UrlSchema),
        checkoutPreviewUrl: t.Optional(UrlSchema),
      },
      {
        example: {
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
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListProfileResponseSchema = t.Intersect([
  ListEntityProfileSchema,
  t.Object({ businessCategory: BusinessCategorySchema }),
])

export const ListEntityClientSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'client',
      description:
        'Indicates the response contains a client object. Will always contain the string `client` for this resource type.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(OrganizationTokenSchema),
  commission: t.Optional(
    t.Union([
      t.Object(
        {
          count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The commission count.',
            }),
          ),
        },
        { description: 'The commission object.' },
      ),
      t.Null(),
    ]),
  ),
  organizationCreatedAt: t.ReadonlyOptional(
    t.String({
      example: '2023-01-15T13:45:30+00:00',
      description:
        'The date and time the client organization was created, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema, organization: t.Optional(UrlSchema), onboarding: t.Optional(UrlSchema) },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityWebhookSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'webhook',
      description:
        'Indicates the response contains a webhook subscription object.\nWill always contain the string `webhook` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'hook_tNP6fpF9fLJpFWziRcgiH',
      description: 'The identifier uniquely referring to this subscription.',
      readOnly: true,
    }),
  ),
  url: t.String({
    example: 'https://example.com/webhook-endpoint',
    description: "The subscription's events destination.",
  }),
  profileId: t.Readonly(
    t.Union([
      t.String({
        example: 'pfl_YyoaNFjtHc',
        description:
          'The identifier uniquely referring to the profile that created the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  createdAt: t.Readonly(
    t.String({
      example: '2023-03-15T10:00:00+00:00',
      description: "The subscription's date time of creation.",
      readOnly: true,
    }),
  ),
  name: t.String({ example: 'Profile Updates Webhook', description: "The subscription's name." }),
  eventTypes: t.Array(WebhookEventTypesResponseSchema, {
    example: ['profile.create', 'profile.blocked'],
    description: 'The events types that are subscribed.',
  }),
  status: WebhookStatusSchema,
  mode: ModeSchema,
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityUnmatchedCreditTransferSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'unmatched-credit-transfer',
      description:
        'Indicates the response contains an unmatched credit transfer object. Will always contain the string\n`unmatched-credit-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(UnmatchedCreditTransferTokenSchema),
  profileId: t.Readonly(ProfileTokenSchema),
  amount: AmountSchema,
  source: t.Readonly(
    t.Object(
      {
        format: t.String({
          example: 'iban',
          description: 'The format of the source account. Currently always `iban`.',
        }),
        accountHolderName: t.String({
          example: 'Jan Jansen',
          description: 'The name of the account holder who sent the unmatched credit transfer.',
        }),
        iban: t.String({
          example: 'NL91ABNA0417164300',
          description: "The IBAN of the sender's bank account.",
        }),
        bic: t.String({ example: 'ABNANL2A', description: "The BIC of the sender's bank." }),
      },
      { description: 'Details about the sender of the credit transfer.', readOnly: true },
    ),
  ),
  remittanceInformation: t.Readonly(
    t.Object(
      {
        unstructured: t.Optional(
          t.String({
            example: '',
            description:
              'Unstructured remittance information, such as a free-text payment description.',
          }),
        ),
        references: t.Optional(
          t.Object(
            {
              creditorReference: t.Optional(
                t.Union([
                  t.String({ example: 'RF33678094651239', description: 'The creditor reference.' }),
                  t.Null(),
                ]),
              ),
              endToEndId: t.Optional(
                t.String({ example: 'NOTPROVIDED', description: 'The end-to-end identifier.' }),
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
  ),
  status: UnmatchedCreditTransferStatusSchema,
  createdAt: CreatedAtSchema,
  expiresAt: t.Readonly(
    t.String({
      example: '2024-03-22T09:13:37+00:00',
      description:
        'The date and time at which the unmatched credit transfer expires, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  paymentIds: t.ReadonlyOptional(
    t.Array(PaymentTokenSchema, {
      description:
        'The IDs of the payments this credit transfer was matched to. Only present when the status is `matched`.',
      readOnly: true,
    }),
  ),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(
          t.Object(
            {
              href: t.Optional(
                t.String({
                  example:
                    'https://api.mollie.com/v2/unmatched-credit-transfers/uct_abcDEFghij123456789',
                }),
              ),
              type: t.Optional(t.String({ example: 'application/hal+json' })),
            },
            { description: 'The URL to this unmatched credit transfer.' },
          ),
        ),
      },
      { description: 'Links to related resources.', readOnly: true },
    ),
  ),
})

export const ListEntityMethodSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'method',
      description:
        'Indicates the response contains a payment method object. Will always contain the string `method` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(MethodIdSchema),
  description: t.Readonly(
    t.String({
      example: 'iDeal',
      description:
        'The full name of the payment method.\n\nIf a `locale` parameter is provided, the name is translated to the given locale if possible.',
      readOnly: true,
    }),
  ),
  minimumAmount: t.Readonly(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  maximumAmount: t.Readonly(AmountNullableSchema),
  image: t.Readonly(
    t.Object(
      {
        size1x: t.String({
          example: 'https://...',
          description: 'The URL pointing to an icon of 32 by 24 pixels.',
        }),
        size2x: t.String({
          example: 'https://...',
          description: 'The URL pointing to an icon of 64 by 48 pixels.',
        }),
        svg: t.String({
          example: 'https://...',
          description:
            'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
        }),
      },
      { description: 'URLs of images representing the payment method.', readOnly: true },
    ),
  ),
  status: MethodStatusSchema,
  issuers: t.Optional(
    t.Array(
      t.Object(
        {
          resource: t.String({ example: 'issuer' }),
          id: t.String({ example: 'ideal_ABNANL2A' }),
          name: t.String({ example: 'ING Bank', description: 'The full name of the issuer.' }),
          image: t.Object(
            {
              size1x: t.Optional(
                t.String({
                  example: 'https://...',
                  description: 'The URL pointing to an icon of 32 by 24 pixels.',
                }),
              ),
              size2x: t.Optional(
                t.String({
                  example: 'https://...',
                  description: 'The URL pointing to an icon of 64 by 48 pixels.',
                }),
              ),
              svg: t.Optional(
                t.String({
                  example: 'https://...',
                  description:
                    'The URL pointing to a vector version of the icon. Usage of this format is preferred, since the icon can\nscale to any desired size without compromising visual quality.',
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
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityMethodAllSchema = t.Intersect([
  ListEntityMethodSchema,
  t.Object({
    pricing: t.ReadonlyOptional(
      t.Array(
        t.Object({
          description: t.String({
            example: 'The Netherlands',
            description:
              'A description of what the pricing applies to. For example, a specific country (`The Netherlands`) or a\ncategory of cards (`American Express`). If a `locale` is provided, the description may be translated.',
          }),
          fixed: AmountSchema,
          variable: t.String({
            example: 0,
            description: 'The variable price charged per payment, as a percentage string.',
          }),
          feeRegion: t.Optional(
            t.Union([
              t.String({
                example: 'other',
                description:
                  'Only present for credit card pricing. It will correspond with the `feeRegion` of credit card payments as\nreturned in the [Payments API](get-payment).',
              }),
              t.Null(),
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
])

export const ListEntityTerminalSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'terminal',
      description:
        'Indicates the response contains a terminal object. Will always contain the string `terminal` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(TerminalTokenSchema),
  mode: ModeSchema,
  description: t.String({
    maxLength: 255,
    example: 'Main Terminal',
    description:
      'A short description of the terminal. The description can be used as an identifier for the terminal. Currently, the\ndescription is set when the terminal is initially configured. It will be visible in the Mollie Dashboard, and it\nmay be visible on the device itself depending on the device.',
  }),
  status: t.Readonly(TerminalStatusSchema),
  brand: TerminalBrandSchema,
  model: TerminalModelSchema,
  serialNumber: t.Union([
    t.String({
      example: '1234567890',
      description:
        'The serial number of the terminal. The serial number is provided at terminal creation time.',
    }),
    t.Null(),
  ]),
  currency: t.String({
    example: 'EUR',
    description:
      'The currency configured on the terminal, in ISO 4217 format. Currently most of our terminals are bound to a\nspecific currency, chosen during setup.',
  }),
  profileId: ProfileTokenSchema,
  createdAt: CreatedAtSchema,
  updatedAt: t.String({
    example: '2025-03-20T09:13:37+00:00',
    description:
      "The entity's date and time of creation, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
  }),
  _links: t.Readonly(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityDisputeSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'dispute',
      description:
        'Indicates the response contains a dispute object. Will always contain the string `dispute` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(DisputeTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  updatedAt: t.Readonly(
    t.Date({
      example: '2026-01-15T10:30:00Z',
      description: 'The timestamp of the latest accepted update to the dispute.',
      readOnly: true,
    }),
  ),
  responseDueBefore: t.Readonly(
    t.Date({
      example: '2024-02-12T12:13:35.0Z',
      description:
        'The deadline by which a response to the dispute is expected, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.',
      readOnly: true,
    }),
  ),
  reason: t.Readonly(
    t.Object(
      {
        code: t.ReadonlyOptional(
          t.String({
            example: '4855',
            description: 'The reason code received from the payment method provider.',
            readOnly: true,
          }),
        ),
        description: t.ReadonlyOptional(
          t.String({
            example: 'Goods or services not provided or not as described',
            description: 'A human-readable description of the dispute reason.',
            readOnly: true,
          }),
        ),
      },
      { description: 'Details about the dispute reason.', readOnly: true },
    ),
  ),
  status: t.Readonly(DisputeStatusSchema),
  amount: AmountSchema,
  paymentId: t.Readonly(PaymentTokenSchema),
  _links: t.Readonly(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        payment: t.Optional(UrlSchema),
        defenses: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several URL objects relevant to the dispute. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityDisputeDefenseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'dispute-defense',
      description:
        'Indicates the response contains a dispute defense object. Will always contain the string `dispute-defense`\nfor this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(DisputeDefenseTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  submitter: t.Readonly(DefenseSubmitterSchema),
  status: t.Readonly(DefenseStatusSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 2000,
        example: 'Customer received the product and used it for several weeks',
        description: 'Additional information provided with the defense.',
      }),
      t.Null(),
    ]),
  ),
  evidence: t.Array(
    t.Object({
      fileId: t.Intersect([FileTokenSchema, t.Unknown()]),
      description: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            example: 'Shipping confirmation',
            description: 'Description of the evidence.',
          }),
          t.Null(),
        ]),
      ),
      type: EvidenceTypeResponseSchema,
    }),
    {
      maxItems: 50,
      example: [
        { fileId: 'file_1A2B3C4D5E', description: 'Shipping confirmation', type: 'shipping-proof' },
      ],
      description: 'Evidence files attached to the defense. A defense can contain up to 50 items.',
    },
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the dispute defense. Every URL object will contain an `href`\nand a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityFileSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'file',
      description:
        'Indicates the response contains a file object. Will always contain the string `file` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(FileTokenSchema),
  mode: ModeSchema,
  createdAt: CreatedAtSchema,
  expiresAt: t.Readonly(
    t.String({
      example: '2024-02-12T12:13:35.0Z',
      description:
        "The file's date and time of expiration, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.",
      readOnly: true,
    }),
  ),
  filename: t.Readonly(
    t.String({
      example: 'shipping-receipt.pdf',
      description: 'The original filename.',
      readOnly: true,
    }),
  ),
  sizeInBytes: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      example: 8429,
      description: 'File size in bytes.',
      readOnly: true,
    }),
  ),
  purpose: t.Readonly(FilePurposeResponseSchema),
  profileId: t.ReadonlyOptional(
    t.String({
      example: 'pfl_5B8cwPMGnU',
      description: 'The identifier referring to the [profile](get-profile) this entity belongs to.',
      readOnly: true,
    }),
  ),
  status: t.Readonly(FileStatusSchema),
  statusReason: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'The file has been accepted as valid evidence.',
        description:
          "A more detailed explanation of the file's status.\n\nIt will be `null` when the status is `pending` or `accepted`.",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.Readonly(
    t.Object(
      { self: t.Optional(UrlSchema) },
      {
        description:
          'An object with several URL objects relevant to the file. Every URL object will contain an `href` and a\n`type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListEntityRouteSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'route',
      description:
        'Indicates the response contains a route object. Will always contain the string `route` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(ConnectRouteTokenSchema),
  paymentId: t.ReadonlyOptional(PaymentTokenSchema),
  amount: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      maxLength: 255,
      example: 'Payment for Order #12345',
      description: 'The description of the route. This description is shown in the reports.',
    }),
  ),
  destination: t.Optional(
    t.Object(
      { type: RouteDestinationTypeResponseSchema, organizationId: OrganizationTokenSchema },
      { description: 'The destination of the route.' },
    ),
  ),
  testmode: t.Optional(TestmodeCreateSchema),
  createdAt: t.Optional(CreatedAtSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, payment: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListRouteGetResponseSchema = t.Intersect([ListEntityRouteSchema, t.Object({})])

export const ListEntityCustomerSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'customer',
      description:
        'Indicates the response contains a customer object. Will always contain the string `customer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(CustomerTokenSchema),
  mode: t.Optional(ModeSchema),
  name: t.Optional(
    t.Union([
      t.String({ example: 'John Doe', description: 'The full name of the customer.' }),
      t.Null(),
    ]),
  ),
  email: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description:
          'The email address of the customer.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).',
      }),
      t.Null(),
    ]),
  ),
  locale: t.Optional(LocaleResponseSchema),
  metadata: t.Optional(MetadataSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: UrlSchema,
        dashboard: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
        mandates: t.Optional(UrlNullableSchema),
        subscriptions: t.Optional(UrlNullableSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListCustomerResponseSchema = t.Intersect([ListEntityCustomerSchema, t.Object({})])

export const ListEntityMandateSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'mandate',
      description:
        'Indicates the response contains a mandate object. Will always contain the string `mandate` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Optional(MandateTokenSchema),
  mode: t.Optional(ModeSchema),
  method: t.Optional(MandateMethodResponseSchema),
  consumerName: t.Optional(
    t.String({ example: 'John Doe', description: "The customer's name.", writeOnly: true }),
  ),
  consumerAccount: t.Optional(
    t.Union([
      t.String({
        example: 'NL55INGB0000000000',
        description: "The customer's IBAN. Required for SEPA Direct Debit mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerBic: t.Optional(
    t.Union([
      t.String({
        example: 'BANKBIC',
        description: "The BIC of the customer's bank.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  consumerEmail: t.Optional(
    t.Union([
      t.String({
        example: 'example@email.com',
        description: "The customer's email address. Required for PayPal mandates.",
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  details: t.ReadonlyOptional(
    t.Object(
      {
        consumerName: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description:
                "The customer's name. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerAccount: t.Optional(
          t.Union([
            t.String({
              example: 'NL55INGB0000000000',
              description:
                "The customer's IBAN or email address. Available for SEPA Direct Debit and PayPal mandates.",
            }),
            t.Null(),
          ]),
        ),
        consumerBic: t.Optional(
          t.Union([
            t.String({
              example: 'BANKBIC',
              description:
                "The BIC of the customer's bank. Available for SEPA Direct Debit mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardHolder: t.Optional(
          t.Union([
            t.String({
              example: 'John Doe',
              description: "The card holder's name. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardNumber: t.Optional(
          t.Union([
            t.String({
              example: 3240,
              description: 'The last four digits of the card number. Available for card mandates.',
            }),
            t.Null(),
          ]),
        ),
        cardExpiryDate: t.Optional(
          t.Union([
            t.String({
              example: '2025-01-01',
              description:
                "The card's expiry date in `YYYY-MM-DD` format. Available for card mandates.",
            }),
            t.Null(),
          ]),
        ),
        cardLabel: t.Optional(MandateDetailsCardLabelResponseSchema),
        cardFingerprint: t.Optional(
          t.Union([
            t.String({
              example: 'd3290e932k02f',
              description:
                'Unique alphanumeric representation of this specific card. Available for card mandates. Can be used to identify\nreturning customers.',
            }),
            t.Null(),
          ]),
        ),
      },
      { readOnly: true },
    ),
  ),
  signatureDate: t.Optional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description: 'The date when the mandate was signed in `YYYY-MM-DD` format.',
      }),
      t.Null(),
    ]),
  ),
  mandateReference: t.Optional(
    t.Union([
      t.String({
        example: 'ID-1023892',
        description:
          'A custom mandate reference. For SEPA Direct Debit, it is vital to provide a unique reference. Some banks will\ndecline Direct Debit payments if the mandate reference is not unique.',
      }),
      t.Null(),
    ]),
  ),
  paypalBillingAgreementId: t.Optional(
    t.Union([
      t.String({
        example: 'B-12A34567B8901234CD',
        description:
          'The billing agreement ID given by PayPal. For example: `B-12A34567B8901234CD`. Required for PayPal mandates.\nMust provide either this field or `payPalVaultId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  payPalVaultId: t.Optional(
    t.Union([
      t.String({
        example: '8kk8451t',
        description:
          'The Vault ID given by PayPal. For example: `8kk8451t`. Required for PayPal mandates.\nMust provide either this field or `paypalBillingAgreementId`, but not both.',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  scopes: t.ReadonlyOptional(
    t.Union([
      t.Array(MandateScopesResponseSchema, {
        description:
          'An array defining the eligible use cases for the mandate. This field will always be \npresent and can contain one or both of the following values:',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  status: t.ReadonlyOptional(MandateStatusResponseSchema),
  customerId: t.ReadonlyOptional(CustomerTokenSchema),
  createdAt: t.Optional(CreatedAtSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema, customer: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListMandateResponseSchema = t.Intersect([ListEntityMandateSchema, t.Object({})])

export const ListEntitySubscriptionSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'subscription',
      description:
        'Indicates the response contains a subscription object. Will always contain the string `subscription` for this\nendpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(SubscriptionTokenSchema),
  mode: ModeSchema,
  status: t.Readonly(SubscriptionStatusResponseSchema),
  amount: AmountSchema,
  times: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      }),
      t.Null(),
    ]),
  ),
  timesRemaining: t.ReadonlyOptional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'Number of payments left for the subscription.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  interval: t.String({
    pattern: '^\\d+ (days?|weeks?|months?)$',
    example: '2 days',
    description:
      'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
  }),
  startDate: t.String({
    example: '2025-01-01',
    description: 'The start date of the subscription in `YYYY-MM-DD` format.',
  }),
  nextPaymentDate: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01',
        description:
          'The date of the next scheduled payment in `YYYY-MM-DD` format. If the subscription has been completed or canceled,\nthis parameter will not be returned.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.String({
      example: 'Subscription of streaming channel',
      description:
        "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
    }),
  ),
  method: t.Optional(SubscriptionMethodResponseSchema),
  applicationFee: t.Optional(
    t.Object(
      { amount: AmountSchema, description: t.String({ example: 'Platform fee' }) },
      {
        description:
          'With Mollie Connect you can charge fees on payments that your app is processing on behalf of other Mollie\nmerchants.\n\nSetting an application fee on the subscription will ensure this fee is charged on each individual payment.\n\nRefer to the `applicationFee` parameter on the [Get payment endpoint](get-payment) documentation for more\ninformation.',
      },
    ),
  ),
  metadata: t.Optional(MetadataSchema),
  webhookUrl: t.Optional(
    t.Union([
      t.String({
        example: 'https://example.com/webhook',
        description:
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment failures as\nwell. Be sure to verify the payment's subscription ID and its status.",
      }),
      t.Null(),
    ]),
  ),
  customerId: t.Readonly(CustomerTokenSchema),
  mandateId: t.Optional(MandateTokenSchema),
  createdAt: CreatedAtSchema,
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2025-01-01T13:10:19+00:00',
        description:
          "The subscription's date and time of cancellation, in ISO 8601 format. This parameter is omitted if the\nsubscription is not canceled (yet).",
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(ProfileTokenSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.Readonly(
    t.Object(
      {
        self: UrlSchema,
        customer: UrlSchema,
        mandate: t.Optional(UrlNullableSchema),
        profile: UrlSchema,
        payments: t.Optional(UrlNullableSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const ListSubscriptionResponseSchema = t.Intersect([
  ListEntitySubscriptionSchema,
  t.Object({}),
])

export const ListEntitySalesInvoiceSchema = t.Object({
  resource: t.ReadonlyOptional(
    t.String({
      example: 'sales-invoice',
      description:
        'Indicates the response contains a sales invoice object. Will always contain the string `sales-invoice` for this\nendpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(SalesInvoiceTokenSchema),
  mode: t.Optional(ModeSchema),
  testmode: t.Optional(TestmodeCreateSchema),
  invoiceNumber: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'INV-0000001',
        description: 'When issued, an invoice number will be set for the sales invoice.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  profileId: t.Optional(
    t.Union([
      t.String({
        example: 'pfl_QkEhN94Ba',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
      t.Null(),
    ]),
  ),
  status: t.Optional(t.String({ example: 'draft' })),
  eInvoiceStatus: t.Optional(SalesInvoiceEInvoiceStatusSchema),
  vatScheme: t.Optional(SalesInvoiceVatSchemeResponseSchema),
  vatMode: t.Optional(SalesInvoiceVatModeResponseSchema),
  memo: t.Optional(
    t.Union([
      t.String({
        example: 'This is a memo!',
        description:
          'A free-form memo you can set on the invoice, and will be shown on the invoice PDF.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Provide any data you like as a JSON object. We will save the data alongside the entity. Whenever\nyou fetch the entity with our API, we will also include the metadata. You can use up to approximately 1kB.',
        },
      ),
      t.Null(),
    ]),
  ),
  paymentTerm: t.Optional(SalesInvoicePaymentTermResponseSchema),
  paymentDetails: t.Optional(t.Unknown()),
  emailDetails: t.Optional(SalesInvoiceEmailDetailsSchema),
  customerId: t.Optional(
    t.String({
      example: 'cst_8wmqcHMN4U',
      description:
        'The identifier referring to the [customer](get-customer) you want to attempt an automated payment for. If\nprovided, `mandateId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  mandateId: t.Optional(
    t.String({
      example: 'mdt_pWUnw6pkBN',
      description:
        'The identifier referring to the [mandate](get-mandate) you want to use for the automated payment. If provided,\n`customerId` becomes required as well. Only allowed for invoices with status `paid`.',
    }),
  ),
  recipientIdentifier: t.Optional(
    t.String({
      example: 'customer-xyz-0123',
      description:
        "An identifier tied to the recipient data. This should be a unique value based on data your system contains,\nso that both you and us know who we're referring to. It is a value you provide to us so that recipient management\nis not required to send a first invoice to a recipient.",
    }),
  ),
  recipient: t.Optional(SalesInvoiceRecipientResponseSchema),
  lines: t.Optional(
    t.Union([
      t.Array(SalesInvoiceLineItemResponseSchema, {
        description:
          'Provide the line items for the invoice. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the invoice.',
      }),
      t.Null(),
    ]),
  ),
  discount: t.Optional(SalesInvoiceDiscountResponseSchema),
  isEInvoice: t.Optional(
    t.Boolean({
      example: false,
      description:
        "This indicates whether the invoice is an e-invoice. The default value is `false` and can't be changed\nafter the invoice has been issued. When `emailDetails` is provided, an additional email is sent to the\nrecipient.\n\nE-invoicing is only available for merchants based in Belgium, Germany, and the Netherlands, and only when\nthe recipient is also located in one of these countries.\n\nWhen set to true, the invoice will be delivered via the Peppol network. In this case, the organizationNumber\nor vatNumber provided must match the identifier the recipient is actually registered with on Peppol,\notherwise delivery will fail. Note: for recipients in Germany, the vatNumber is the required identifier\nfor Peppol registration.",
    }),
  ),
  amountDue: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  subtotalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  totalVatAmount: t.ReadonlyOptional(t.Intersect([AmountSchema, t.Unknown()], { readOnly: true })),
  discountedSubtotalAmount: t.ReadonlyOptional(
    t.Intersect([AmountSchema, t.Unknown()], { readOnly: true }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
  issuedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-03T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice was issued, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  paidAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-10-04T10:47:38+00:00',
        description:
          'If paid, the date when the sales invoice was paid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  dueAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-11-01T10:47:38+00:00',
        description:
          'If issued, the date when the sales invoice payment is due, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601)\nformat.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  _links: t.ReadonlyOptional(
    t.Object(
      {
        self: t.Optional(UrlSchema),
        invoicePayment: t.Optional(UrlSchema),
        pdfLink: t.Optional(UrlSchema),
        next: t.Optional(UrlSchema),
        previous: t.Optional(UrlSchema),
      },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
        writeOnly: false,
      },
    ),
  ),
})

export const ListSalesInvoiceResponseSchema = t.Intersect([
  ListEntitySalesInvoiceSchema,
  t.Object({
    status: t.Optional(SalesInvoiceStatusResponseSchema),
    paymentDetails: t.Optional(
      t.Array(SalesInvoicePaymentDetailsResponseSchema, {
        description:
          'Used when setting an invoice to status of `paid`, and will store a payment that fully pays the invoice with the\nprovided details. Required for `paid` status.',
      }),
    ),
  }),
])

export const ListBusinessAccountResponseSchema = t.Intersect([
  EntityBusinessAccountSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Object(
        { self: UrlSchema, documentation: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  }),
])

export const ListEntityPayoutSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'payout',
      description:
        'Indicates the response contains a payout object. Will always contain the string `payout` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(
    t.String({
      example: 'payout_j8NvRAM2WNZtsykpLEX8J',
      description:
        'The identifier uniquely referring to this payout. Mollie assigns this identifier at payout creation time.\nMollie will always refer to the payout by this ID. Example: `payout_j8NvRAM2WNZtsykpLEX8J`.',
      readOnly: true,
    }),
  ),
  balanceId: t.String({
    example: 'bal_gVMhHKqSSRYJyPsuoPNFH',
    description:
      'The identifier of the balance that will be paid out. Example: `bal_gVMhHKqSSRYJyPsuoPNFH`.',
  }),
  amount: t.Optional(AmountNullableSchema),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'My payout description',
        description: 'The description that will appear on the bank statement for this payout.',
      }),
      t.Null(),
    ]),
  ),
  status: PayoutStatusSchema,
  statusReason: PayoutStatusReasonSchema,
  createdAt: CreatedAtSchema,
  initiatedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:13:40+00:00',
        description:
          'The date and time the payout was initiated, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\nThis is the moment Mollie attempted to reserve the funds on the balance.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  completedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T14:00:00+00:00',
        description:
          'The date and time the payout was sent to the destination bank account, in\n[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. `null` if the payout has not completed yet.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  canceledAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: null,
        description:
          'The date and time the payout was canceled, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n`null` if the payout was not canceled.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  mode: ModeSchema,
  testmode: t.Optional(TestmodeCreateSchema),
  _links: t.ReadonlyOptional(
    t.Object(
      { self: UrlSchema },
      {
        description:
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        readOnly: true,
      },
    ),
  ),
})

export const BalanceTransferPartyTypeResponseSchema = t.Literal('organization', {
  example: 'organization',
  description: 'Defines the type of the party. At the moment, only `organization` is supported.',
})

export const EntityBalanceTransferPartyResponseSchema = t.Object(
  {
    type: BalanceTransferPartyTypeResponseSchema,
    id: OrganizationTokenSchema,
    description: t.String({
      maxLength: 255,
      example: 'Invoice fee',
      description:
        'The transfer description for the transfer party. This is the description that will appear in the financial reports of the party.',
    }),
  },
  { description: 'A party involved in the balance transfer, either the sender or the receiver.' },
)

export const BalanceTransferStatusReasonResponseSchema = t.UnionEnum(
  [
    'request_created',
    'success',
    'source_not_allowed',
    'destination_not_allowed',
    'insufficient_funds',
    'invalid_source_balance',
    'invalid_destination_balance',
    'transfer_request_expired',
    'transfer_limit_reached',
  ],
  {
    example: 'insufficient_funds',
    description: "A machine-readable code that indicates the reason for the transfer's status.",
    default: undefined,
  },
)

export const BalanceTransferCategoryResponseSchema = t.UnionEnum(
  [
    'invoice_collection',
    'purchase',
    'chargeback',
    'refund',
    'service_penalty',
    'discount_compensation',
    'manual_correction',
    'other_fee',
  ],
  {
    example: 'invoice_collection',
    description:
      'The type of the transfer. Different fees may apply to different types of transfers.',
    default: undefined,
  },
)

export const EntityBalanceTransferResponseSchema = t.Object({
  resource: t.Readonly(
    t.String({
      example: 'connect-balance-transfer',
      description:
        'Indicates the response contains a balance transfer object. Will always contain the string `connect-balance-transfer` for this endpoint.',
      readOnly: true,
    }),
  ),
  id: t.Readonly(ConnectBalanceTransferTokenSchema),
  amount: AmountSchema,
  source: EntityBalanceTransferPartyResponseSchema,
  destination: EntityBalanceTransferPartyResponseSchema,
  description: t.String({
    maxLength: 255,
    example: 'Invoice fee',
    description: 'The transfer description for initiating party.',
  }),
  status: BalanceTransferStatusSchema,
  statusReason: t.Readonly(
    t.Object(
      {
        code: BalanceTransferStatusReasonResponseSchema,
        message: t.String({
          example: 'Insufficient funds in the source balance.',
          description: 'A description of the status reason, localized according to the transfer.',
        }),
      },
      {
        description: 'The reason for the current status of the transfer, if applicable.',
        readOnly: true,
      },
    ),
  ),
  category: t.Optional(BalanceTransferCategoryResponseSchema),
  metadata: t.Optional(
    t.Object(
      {},
      {
        example: { order_id: 12345, customer_id: 9876 },
        description:
          'A JSON object that you can attach to a balance transfer.\nThis can be useful for storing additional information about the transfer in a structured format. Maximum size is approximately 1KB.',
      },
    ),
  ),
  createdAt: CreatedAtSchema,
  executedAt: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '2024-03-20T09:28:37+00:00',
        description:
          'The date and time when the transfer was completed, in ISO 8601 format. This parameter is omitted if the transfer is\nnot executed (yet).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  testmode: t.Optional(OauthTestmodeCreateSchema),
  mode: ModeSchema,
})
